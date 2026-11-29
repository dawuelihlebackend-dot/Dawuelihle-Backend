-- D1 SQLite Migration Schema for WhatsApp Relay
-- Table: incoming_messages

CREATE TABLE IF NOT EXISTS incoming_messages (
    id TEXT PRIMARY KEY,
    phone_number_id TEXT NOT NULL,
    from_number TEXT NOT NULL,
    sender_name TEXT,
    message_type TEXT NOT NULL,
    body TEXT,
    media_id TEXT,
    timestamp INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Optimize indexing for polling by phone_number_id and ordering by timestamp
CREATE INDEX IF NOT EXISTS idx_incoming_messages_phone ON incoming_messages(phone_number_id, timestamp ASC);
CREATE INDEX IF NOT EXISTS idx_incoming_messages_from ON incoming_messages(from_number);
