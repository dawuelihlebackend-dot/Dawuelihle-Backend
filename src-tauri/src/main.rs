// Dawuelihle CRM - Tauri Desktop App
// Features: System tray, auto-updater, notifications, global shortcuts, deep links,
// and background WhatsApp Cloud API Relay polling with local SQLite persistence.

use tauri::{
    menu::{Menu, MenuItem},
    tray::{TrayIconBuilder, TrayIconEvent},
    Manager, AppHandle, Emitter,
};
use tauri_plugin_updater::UpdaterExt;
use tauri_plugin_notification::NotificationExt;
use tauri_plugin_global_shortcut::{GlobalShortcutExt, ShortcutState};
use tauri_plugin_deep_link::DeepLinkExt;
use tauri_plugin_fs::FsExt;
use tauri_plugin_clipboard_manager::ClipboardExt;
use tauri_plugin_opener::OpenerExt;
use std::sync::{Arc, Mutex};
use std::path::{Path, PathBuf};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WhatsAppSettings {
    #[serde(default)]
    pub enabled: bool,
    #[serde(default)]
    pub relay_url: String,
    #[serde(default)]
    pub relay_key: String,
    #[serde(default)]
    pub phone_number_id: String,
    #[serde(default)]
    pub token: String,
}

impl Default for WhatsAppSettings {
    fn default() -> Self {
        Self {
            enabled: false,
            relay_url: String::new(),
            relay_key: String::new(),
            phone_number_id: String::new(),
            token: String::new(),
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct IncomingMessage {
    pub id: String,
    pub phone_number_id: String,
    pub from_number: String,
    pub sender_name: Option<String>,
    pub message_type: String,
    pub body: Option<String>,
    pub media_id: Option<String>,
    pub timestamp: i64,
    pub created_at: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PullResponse {
    pub success: bool,
    pub count: usize,
    pub messages: Vec<IncomingMessage>,
    pub auto_acked: Option<bool>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct WhatsAppMessageRecord {
    pub id: String,
    pub client_id: String,
    pub from_number: String,
    pub sender_name: Option<String>,
    pub text: Option<String>,
    pub channel: String,
    pub message_type: String,
    pub media_id: Option<String>,
    pub timestamp: i64,
    pub created_at: Option<String>,
}

struct AppState {
    #[allow(dead_code)]
    update_check_interval: Mutex<Option<tokio::task::JoinHandle<()>>>,
    whatsapp_settings: Arc<tokio::sync::RwLock<WhatsAppSettings>>,
    db_path: PathBuf,
}

// ──────────────────────────────────────────────────────────
// LOCAL SQLITE DATABASE INITIALIZATION & MIGRATIONS
// ──────────────────────────────────────────────────────────
fn init_local_database(db_path: &Path) -> Result<WhatsAppSettings, rusqlite::Error> {
    if let Some(parent) = db_path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }

    let conn = rusqlite::Connection::open(db_path)?;

    // 1. Clients table
    conn.execute(
        "CREATE TABLE IF NOT EXISTS clients (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            phone TEXT,
            email TEXT,
            company TEXT,
            status TEXT DEFAULT 'Lead',
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )",
        [],
    )?;

    // 2. Messages table with channel = 'whatsapp' support
    conn.execute(
        "CREATE TABLE IF NOT EXISTS messages (
            id TEXT PRIMARY KEY,
            client_id TEXT NOT NULL,
            from_number TEXT NOT NULL,
            sender_name TEXT,
            text TEXT,
            channel TEXT DEFAULT 'whatsapp',
            message_type TEXT DEFAULT 'text',
            media_id TEXT,
            timestamp INTEGER,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )",
        [],
    )?;

    // 3. Settings table for WhatsApp Business API
    conn.execute(
        "CREATE TABLE IF NOT EXISTS whatsapp_settings (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            enabled INTEGER NOT NULL DEFAULT 0,
            relay_url TEXT NOT NULL DEFAULT '',
            relay_key TEXT NOT NULL DEFAULT '',
            phone_number_id TEXT NOT NULL DEFAULT '',
            token TEXT NOT NULL DEFAULT '',
            updated_at TEXT DEFAULT CURRENT_TIMESTAMP
        )",
        [],
    )?;

    // Read existing settings
    let mut stmt = conn.prepare(
        "SELECT enabled, relay_url, relay_key, phone_number_id, token FROM whatsapp_settings WHERE id = 1"
    )?;

    let mut rows = stmt.query([])?;
    if let Some(row) = rows.next()? {
        let enabled_int: i32 = row.get(0)?;
        Ok(WhatsAppSettings {
            enabled: enabled_int == 1,
            relay_url: row.get(1)?,
            relay_key: row.get(2)?,
            phone_number_id: row.get(3)?,
            token: row.get(4)?,
        })
    } else {
        // Insert defaults
        let def = WhatsAppSettings::default();
        conn.execute(
            "INSERT INTO whatsapp_settings (id, enabled, relay_url, relay_key, phone_number_id, token) VALUES (1, 0, '', '', '', '')",
            [],
        )?;
        Ok(def)
    }
}

// ──────────────────────────────────────────────────────────
// PROCESS PULLED WHATSAPP MESSAGE INTO LOCAL SQLITE
// ──────────────────────────────────────────────────────────
fn process_incoming_message(db_path: &Path, msg: &IncomingMessage) -> Result<(String, String), rusqlite::Error> {
    let conn = rusqlite::Connection::open(db_path)?;

    // Match from_number to existing client
    let clean_phone: String = msg.from_number.chars().filter(|c| c.is_ascii_digit()).collect();
    let mut stmt = conn.prepare("SELECT id, name, phone FROM clients")?;
    let mut rows = stmt.query([])?;

    let mut matched_client: Option<(String, String)> = None;

    while let Some(row) = rows.next()? {
        let cid: String = row.get(0)?;
        let cname: String = row.get(1)?;
        let cphone: Option<String> = row.get(2)?;

        if let Some(cp) = cphone {
            let clean_cp: String = cp.chars().filter(|c| c.is_ascii_digit()).collect();
            if !clean_phone.is_empty() && !clean_cp.is_empty() {
                if clean_phone == clean_cp 
                    || clean_phone.ends_with(&clean_cp) 
                    || clean_cp.ends_with(&clean_phone) 
                    || (clean_phone.len() >= 9 && clean_cp.len() >= 9 && clean_phone[clean_phone.len() - 9..] == clean_cp[clean_cp.len() - 9..]) 
                {
                    matched_client = Some((cid, cname));
                    break;
                }
            }
        }
    }

    let (client_id, client_name) = match matched_client {
        Some((id, name)) => (id, name),
        None => {
            // Unknown number — create new lead thread
            let new_id = format!("c_wa_{}", &clean_phone);
            let display_name = match &msg.sender_name {
                Some(name) if !name.trim().is_empty() => name.trim().to_string(),
                _ => format!("WhatsApp Contact (+{})", msg.from_number),
            };

            conn.execute(
                "INSERT OR IGNORE INTO clients (id, name, phone, status) VALUES (?1, ?2, ?3, 'Lead')",
                rusqlite::params![new_id, display_name, msg.from_number],
            )?;

            (new_id, display_name)
        }
    };

    // Insert message into messages table
    conn.execute(
        "INSERT OR IGNORE INTO messages (
            id, client_id, from_number, sender_name, text, channel, message_type, media_id, timestamp
        ) VALUES (?1, ?2, ?3, ?4, ?5, 'whatsapp', ?6, ?7, ?8)",
        rusqlite::params![
            msg.id,
            client_id,
            msg.from_number,
            msg.sender_name,
            msg.body,
            msg.message_type,
            msg.media_id,
            msg.timestamp,
        ],
    )?;

    Ok((client_id, client_name))
}

// ──────────────────────────────────────────────────────────
// BACKGROUND TOKIO POLLING TASK (EVERY 15 SECONDS)
// ──────────────────────────────────────────────────────────
fn start_whatsapp_poller(
    app: AppHandle,
    settings_lock: Arc<tokio::sync::RwLock<WhatsAppSettings>>,
    db_path: PathBuf,
) {
    tauri::async_runtime::spawn(async move {
        let mut interval = tokio::time::interval(tokio::time::Duration::from_secs(15));
        let http_client = match reqwest::Client::builder()
            .timeout(std::time::Duration::from_secs(10))
            .build() {
                Ok(c) => c,
                Err(_) => reqwest::Client::new(),
            };

        loop {
            interval.tick().await;

            let settings = {
                let s = settings_lock.read().await;
                s.clone()
            };

            if !settings.enabled 
                || settings.relay_url.trim().is_empty() 
                || settings.relay_key.trim().is_empty() 
                || settings.phone_number_id.trim().is_empty() 
            {
                continue;
            }

            let base_url = settings.relay_url.trim().trim_end_matches('/');
            let pull_url = format!("{}/pull?phone_number_id={}", base_url, settings.phone_number_id.trim());

            let res = match http_client
                .get(&pull_url)
                .header("Authorization", format!("Bearer {}", settings.relay_key.trim()))
                .send()
                .await
            {
                Ok(r) => r,
                Err(err) => {
                    eprintln!("[WhatsApp Relay Poller] GET /pull network error: {}", err);
                    continue;
                }
            };

            if !res.status().is_success() {
                eprintln!("[WhatsApp Relay Poller] GET /pull returned HTTP {}", res.status());
                continue;
            }

            let pull_data: PullResponse = match res.json().await {
                Ok(d) => d,
                Err(err) => {
                    eprintln!("[WhatsApp Relay Poller] JSON decode error: {}", err);
                    continue;
                }
            };

            if pull_data.messages.is_empty() {
                continue;
            }

            println!("[WhatsApp Relay Poller] Received {} message(s)", pull_data.messages.len());

            let mut ack_ids: Vec<String> = Vec::new();

            for msg in &pull_data.messages {
                match process_incoming_message(&db_path, msg) {
                    Ok((client_id, client_name)) => {
                        ack_ids.push(msg.id.clone());

                        // Build notification title and body
                        let notif_title = match &msg.sender_name {
                            Some(name) if !name.trim().is_empty() => format!("WhatsApp: {} ({})", name, msg.from_number),
                            _ => format!("WhatsApp: +{}", msg.from_number),
                        };
                        let notif_body = msg.body.as_deref().unwrap_or("[Media / Attachment]");

                        // Trigger native Tauri notification
                        let _ = show_notification(app.clone(), notif_title, notif_body.to_string()).await;

                        // Emit event to frontend webview for real-time reactivity
                        let _ = app.emit("whatsapp-message-received", serde_json::json!({
                            "id": msg.id,
                            "client_id": client_id,
                            "client_name": client_name,
                            "from_number": msg.from_number,
                            "body": msg.body,
                            "message_type": msg.message_type,
                            "timestamp": msg.timestamp,
                        }));
                    }
                    Err(err) => {
                        eprintln!("[WhatsApp Relay Poller] SQLite insert error for {}: {}", msg.id, err);
                    }
                }
            }

            // Send POST /ack to clear Cloudflare queue
            if !ack_ids.is_empty() {
                let ack_url = format!("{}/ack", base_url);
                let ack_payload = serde_json::json!({ "message_ids": ack_ids });
                let ack_res = http_client
                    .post(&ack_url)
                    .header("Authorization", format!("Bearer {}", settings.relay_key.trim()))
                    .json(&ack_payload)
                    .send()
                    .await;

                match ack_res {
                    Ok(r) if r.status().is_success() => {
                        println!("[WhatsApp Relay Poller] Successfully acknowledged {} message(s)", ack_ids.len());
                    }
                    Ok(r) => {
                        eprintln!("[WhatsApp Relay Poller] /ack returned HTTP {}", r.status());
                    }
                    Err(e) => {
                        eprintln!("[WhatsApp Relay Poller] Failed to send /ack: {}", e);
                    }
                }
            }
        }
    });
}

// ──────────────────────────────────────────────────────────
// TAURI COMMANDS
// ──────────────────────────────────────────────────────────
#[tauri::command]
async fn test_whatsapp_relay(relay_url: String, relay_key: String, phone_number_id: String) -> Result<String, String> {
    let client = reqwest::Client::builder()
        .timeout(std::time::Duration::from_secs(8))
        .build()
        .map_err(|e| format!("Client error: {}", e))?;

    let base_url = relay_url.trim().trim_end_matches('/');
    let health_url = format!("{}/health", base_url);

    let res = client
        .get(&health_url)
        .header("Authorization", format!("Bearer {}", relay_key.trim()))
        .send()
        .await
        .map_err(|e| format!("Could not reach relay at {}: {}", health_url, e))?;

    if !res.status().is_success() {
        let err_body = res.text().await.unwrap_or_default();
        return Err(format!("Relay error HTTP {}: {}", res.status(), err_body));
    }

    if !phone_number_id.trim().is_empty() {
        let pull_url = format!("{}/pull?phone_number_id={}&limit=1", base_url, phone_number_id.trim());
        let pull_res = client
            .get(&pull_url)
            .header("Authorization", format!("Bearer {}", relay_key.trim()))
            .send()
            .await
            .map_err(|e| format!("GET /pull test error: {}", e))?;

        if !pull_res.status().is_success() {
            let pull_err = pull_res.text().await.unwrap_or_default();
            return Err(format!("Pull endpoint returned HTTP {}: {}", pull_res.status(), pull_err));
        }

        Ok("Relay connection verified! Cloudflare Worker + D1 queue are online and authenticated.".to_string())
    } else {
        Ok("Relay connection verified! Cloudflare Worker is online and reachable.".to_string())
    }
}

#[tauri::command]
async fn save_whatsapp_settings(
    state: tauri::State<'_, AppState>,
    settings: WhatsAppSettings,
) -> Result<(), String> {
    // Update in-memory state
    {
        let mut s = state.whatsapp_settings.write().await;
        *s = settings.clone();
    }

    // Persist to SQLite
    let conn = rusqlite::Connection::open(&state.db_path).map_err(|e| format!("SQLite error: {}", e))?;
    conn.execute(
        "INSERT INTO whatsapp_settings (id, enabled, relay_url, relay_key, phone_number_id, token, updated_at)
         VALUES (1, ?1, ?2, ?3, ?4, ?5, CURRENT_TIMESTAMP)
         ON CONFLICT(id) DO UPDATE SET
            enabled = excluded.enabled,
            relay_url = excluded.relay_url,
            relay_key = excluded.relay_key,
            phone_number_id = excluded.phone_number_id,
            token = excluded.token,
            updated_at = CURRENT_TIMESTAMP",
        rusqlite::params![
            if settings.enabled { 1 } else { 0 },
            settings.relay_url,
            settings.relay_key,
            settings.phone_number_id,
            settings.token
        ],
    ).map_err(|e| format!("Failed to save settings: {}", e))?;

    Ok(())
}

#[tauri::command]
async fn get_whatsapp_settings(
    state: tauri::State<'_, AppState>,
) -> Result<WhatsAppSettings, String> {
    let s = state.whatsapp_settings.read().await;
    Ok(s.clone())
}

#[tauri::command]
async fn get_whatsapp_messages(
    state: tauri::State<'_, AppState>,
    client_id: Option<String>,
) -> Result<Vec<WhatsAppMessageRecord>, String> {
    let conn = rusqlite::Connection::open(&state.db_path).map_err(|e| format!("SQLite error: {}", e))?;
    let mut messages = Vec::new();

    if let Some(cid) = client_id {
        let mut stmt = conn.prepare(
            "SELECT id, client_id, from_number, sender_name, text, channel, message_type, media_id, timestamp, created_at 
             FROM messages WHERE client_id = ?1 ORDER BY timestamp ASC"
        ).map_err(|e| e.to_string())?;

        let rows = stmt.query_map(rusqlite::params![cid], |row| {
            Ok(WhatsAppMessageRecord {
                id: row.get(0)?,
                client_id: row.get(1)?,
                from_number: row.get(2)?,
                sender_name: row.get(3)?,
                text: row.get(4)?,
                channel: row.get(5)?,
                message_type: row.get(6)?,
                media_id: row.get(7)?,
                timestamp: row.get(8)?,
                created_at: row.get(9)?,
            })
        }).map_err(|e| e.to_string())?;

        for r in rows {
            if let Ok(m) = r { messages.push(m); }
        }
    } else {
        let mut stmt = conn.prepare(
            "SELECT id, client_id, from_number, sender_name, text, channel, message_type, media_id, timestamp, created_at 
             FROM messages ORDER BY timestamp DESC LIMIT 200"
        ).map_err(|e| e.to_string())?;

        let rows = stmt.query_map([], |row| {
            Ok(WhatsAppMessageRecord {
                id: row.get(0)?,
                client_id: row.get(1)?,
                from_number: row.get(2)?,
                sender_name: row.get(3)?,
                text: row.get(4)?,
                channel: row.get(5)?,
                message_type: row.get(6)?,
                media_id: row.get(7)?,
                timestamp: row.get(8)?,
                created_at: row.get(9)?,
            })
        }).map_err(|e| e.to_string())?;

        for r in rows {
            if let Ok(m) = r { messages.push(m); }
        }
    }

    Ok(messages)
}

#[tauri::command]
async fn check_for_updates(app: AppHandle) -> Result<String, String> {
    let updater = app.updater().map_err(|e| format!("Updater error: {}", e))?;
    match updater.check().await {
        Ok(update) => {
            if let Some(update) = update {
                if update.version != app.package_info().version.to_string() {
                    let version = update.version.clone();
                    let body = update.body.clone().unwrap_or_default();
                    Ok(format!("Update available: {} - {}", version, body))
                } else {
                    Ok("No updates available".to_string())
                }
            } else {
                Ok("No updates available".to_string())
            }
        }
        Err(e) => Err(format!("Update check failed: {}", e)),
    }
}

#[tauri::command]
async fn install_update(app: AppHandle) -> Result<(), String> {
    let updater = app.updater().map_err(|e| format!("Updater error: {}", e))?;
    match updater.check().await {
        Ok(Some(update)) => {
            if update.version != app.package_info().version.to_string() {
                update.download_and_install(|_chunk_length, _content_length| {}, || {}).await
                    .map_err(|e| format!("Install failed: {}", e))
            } else {
                Err("No update available".to_string())
            }
        }
        Ok(None) => Err("No update available".to_string()),
        Err(e) => Err(format!("Update check failed: {}", e)),
    }
}

#[tauri::command]
async fn show_notification(app: AppHandle, title: String, body: String) -> Result<(), String> {
    app.notification()
        .builder()
        .title(title)
        .body(body)
        .show()
        .map_err(|e| format!("Notification failed: {}", e))
}

#[tauri::command]
async fn open_external_url(app: AppHandle, url: String) -> Result<(), String> {
    app.opener().open_url(&url, None::<&str>).map_err(|e| format!("Open URL failed: {}", e))
}

#[tauri::command]
async fn read_file(app: AppHandle, path: String) -> Result<String, String> {
    let path_buf: PathBuf = path.into();
    app.fs().read_to_string(path_buf).map_err(|e| format!("Read file failed: {}", e))
}

#[tauri::command]
async fn get_clipboard(app: AppHandle) -> Result<String, String> {
    app.clipboard().read_text().map_err(|e| format!("Clipboard read failed: {}", e))
}

#[tauri::command]
async fn set_clipboard(app: AppHandle, text: String) -> Result<(), String> {
    app.clipboard().write_text(text).map_err(|e| format!("Clipboard write failed: {}", e))
}

fn setup_tray(app: &AppHandle) -> Result<(), Box<dyn std::error::Error>> {
    let show = MenuItem::new(app, "Show Dawuelihle CRM", true, None::<&str>)?;
    let check_updates = MenuItem::new(app, "Check for Updates", true, None::<&str>)?;
    let separator = tauri::menu::PredefinedMenuItem::separator(app)?;
    let quit = MenuItem::new(app, "Quit", true, None::<&str>)?;
    
    let menu = Menu::with_items(app, &[&show, &check_updates, &separator, &quit])?;
    
    let _tray = TrayIconBuilder::new()
        .icon(app.default_window_icon().unwrap().clone())
        .menu(&menu)
        .tooltip("Dawuelihle CRM")
        .on_menu_event(move |app, event| match event.id.as_ref() {
            "Show Dawuelihle CRM" => {
                if let Some(window) = app.get_webview_window("main") {
                    let _ = window.show();
                    let _ = window.set_focus();
                    let _ = window.unminimize();
                }
            }
            "Check for Updates" => {
                let app_clone = app.clone();
                tauri::async_runtime::spawn(async move {
                    if let Ok(result) = check_for_updates(app_clone.clone()).await {
                        let _ = show_notification(app_clone, "Dawuelihle CRM".to_string(), result).await;
                    }
                });
            }
            "Quit" => {
                app.exit(0);
            }
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click { .. } = event {
                if let Some(window) = tray.app_handle().get_webview_window("main") {
                    let visible = window.is_visible().unwrap_or(false);
                    if visible {
                        let _ = window.hide();
                    } else {
                        let _ = window.show();
                        let _ = window.set_focus();
                    }
                }
            }
        })
        .build(app)?;
    
    Ok(())
}

fn setup_global_shortcuts(app: &AppHandle) -> Result<(), Box<dyn std::error::Error>> {
    app.global_shortcut().on_shortcut("Ctrl+Shift+D", |app, _shortcut, event| {
        if event.state == ShortcutState::Pressed {
            if let Some(window) = app.get_webview_window("main") {
                let visible = window.is_visible().unwrap_or(false);
                if visible {
                    let _ = window.hide();
                } else {
                    let _ = window.show();
                    let _ = window.set_focus();
                }
            }
        }
    })?;
    
    Ok(())
}

fn setup_deep_links(app: &AppHandle) -> Result<(), Box<dyn std::error::Error>> {
    let app_handle = app.clone();
    app.deep_link().on_open_url(move |event| {
        let urls: Vec<String> = event.urls().iter().map(|u| u.to_string()).collect();
        println!("Deep link opened: {}", urls.join(", "));
        if let Some(window) = app_handle.get_webview_window("main") {
            let _ = window.show();
            let _ = window.set_focus();
        }
    });
    
    Ok(())
}

fn start_periodic_update_check(app: AppHandle) {
    let handle = app.clone();
    let _join_handle = tauri::async_runtime::spawn(async move {
        let mut interval = tokio::time::interval(tokio::time::Duration::from_secs(60 * 60 * 4)); // Every 4 hours
        loop {
            interval.tick().await;
            if let Ok(result) = check_for_updates(handle.clone()).await {
                if result != "No updates available" {
                    let _ = show_notification(handle.clone(), "Dawuelihle CRM".to_string(), result).await;
                }
            }
        }
    });
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_global_shortcut::Builder::new().build())
        .plugin(tauri_plugin_deep_link::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            let window = app.get_webview_window("main").unwrap();
            let _ = window.show();
            let _ = window.set_focus();

            // Determine local SQLite database path
            let app_data_dir = app.path().app_data_dir().unwrap_or_else(|_| PathBuf::from("."));
            let db_path = app_data_dir.join("dawuelihle.db");

            // Initialize local SQLite tables and read settings
            let wa_settings = match init_local_database(&db_path) {
                Ok(s) => s,
                Err(e) => {
                    eprintln!("[SQLite Init Error] Failed to initialize database: {}", e);
                    WhatsAppSettings::default()
                }
            };

            let wa_settings_lock = Arc::new(tokio::sync::RwLock::new(wa_settings));

            // Register AppState with shared WhatsApp settings and DB path
            app.manage(AppState {
                update_check_interval: Mutex::new(None),
                whatsapp_settings: wa_settings_lock.clone(),
                db_path: db_path.clone(),
            });

            // Start background Tokio WhatsApp Poller (every 15 seconds)
            start_whatsapp_poller(app.handle().clone(), wa_settings_lock, db_path);

            // Setup system tray
            setup_tray(app.handle())?;

            // Setup global shortcuts
            setup_global_shortcuts(app.handle())?;

            // Setup deep links
            setup_deep_links(app.handle())?;

            // Start periodic update checks
            start_periodic_update_check(app.handle().clone());

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            check_for_updates,
            install_update,
            show_notification,
            open_external_url,
            read_file,
            get_clipboard,
            set_clipboard,
            test_whatsapp_relay,
            save_whatsapp_settings,
            get_whatsapp_settings,
            get_whatsapp_messages,
        ])
        .on_window_event(|window, event| {
            if let tauri::WindowEvent::CloseRequested { api, .. } = event {
                let _ = window.hide();
                api.prevent_close();
            }
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
