$p = Get-Process -Name dawuelihle-crm | Select-Object -First 1
if ($p) {
    Write-Output "PID: $($p.Id)"
    Write-Output "Title: $($p.MainWindowTitle)"
    Write-Output "Handle: $($p.MainWindowHandle)"
    Write-Output "State: $($p.MainWindowState)"
    Write-Output "Responding: $($p.Responding)"
} else {
    Write-Output "Process not found"
}