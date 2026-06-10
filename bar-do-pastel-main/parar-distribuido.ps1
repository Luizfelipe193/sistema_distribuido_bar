$ErrorActionPreference = "SilentlyContinue"

$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$arquivoPids = Join-Path $raiz "servicos-distribuidos.pids"

if (!(Test-Path $arquivoPids)) {
    Write-Host "Nenhum arquivo de servicos encontrado."
    exit
}

Get-Content $arquivoPids | ForEach-Object {
    $partes = $_.Split(";")
    $nome = $partes[0]
    $pidServico = [int]$partes[2]

    Stop-Process -Id $pidServico -Force
    Write-Host "$nome parado - PID $pidServico"
}

Remove-Item $arquivoPids
Write-Host "Sistema distribuido parado."
