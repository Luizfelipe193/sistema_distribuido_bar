$ErrorActionPreference = "Stop"

$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path
$arquivoPids = Join-Path $raiz "servicos-distribuidos.pids"
$pastaLogs = Join-Path $raiz "logs-servicos"
$node = (Get-Command node).Source

if (Test-Path $arquivoPids) {
    Remove-Item $arquivoPids
}

if (!(Test-Path $pastaLogs)) {
    New-Item -ItemType Directory -Path $pastaLogs | Out-Null
}

$servicos = @(
    @{ Nome = "produtos"; Porta = 3001; Pasta = "microservico-produtos" },
    @{ Nome = "pedidos"; Porta = 3002; Pasta = "microservico-pedidos" },
    @{ Nome = "pagamentos"; Porta = 3003; Pasta = "microservico-pagamentos" },
    @{ Nome = "notificacoes"; Porta = 3004; Pasta = "microservico-notificacoes" },
    @{ Nome = "temperatura"; Porta = 3005; Pasta = "microservico-temperatura" },
    @{ Nome = "api-gateway"; Porta = 3000; Pasta = "api-gateway" }
)

foreach ($servico in $servicos) {
    $pastaServico = Join-Path $raiz $servico.Pasta
    $env:PORT = [string]$servico.Porta
    $logSaida = Join-Path $pastaLogs "$($servico.Nome)-saida.log"
    $logErro = Join-Path $pastaLogs "$($servico.Nome)-erro.log"

    $comando = "`"$node`" server.js > `"$logSaida`" 2> `"$logErro`""

    $processo = Start-Process `
        -FilePath "cmd.exe" `
        -ArgumentList "/c", $comando `
        -WorkingDirectory $pastaServico `
        -WindowStyle Hidden `
        -PassThru

    "$($servico.Nome);$($servico.Porta);$($processo.Id)" | Add-Content $arquivoPids
    Write-Host "$($servico.Nome) iniciado na porta $($servico.Porta) - PID $($processo.Id)"
}

Write-Host ""
Write-Host "Sistema distribuido iniciado."
Write-Host "Frontend: abra frontend/index.html"
Write-Host "Admin: abra frontend/admin.html"
Write-Host "API Gateway: http://localhost:3000"
