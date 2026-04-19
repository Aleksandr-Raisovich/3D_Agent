$ErrorActionPreference = "Stop"
Set-Location "D:\Projects\3D_Agent\example-particle-cloud"

$proc = Start-Process -FilePath "npx" -ArgumentList "vite","--port","3000" -PassThru -NoNewWindow
Write-Host "PID:" $proc.Id
Start-Sleep -Seconds 5
Write-Host "Server started"