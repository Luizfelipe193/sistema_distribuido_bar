$ErrorActionPreference = "Stop"

$raiz = Split-Path -Parent $MyInvocation.MyCommand.Path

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
    $titulo = "Bar do Pastel - $($servico.Nome) :$($servico.Porta)"
    $comando = "title $titulo && set PORT=$($servico.Porta) && cd /d `"$pastaServico`" && node server.js"

    Start-Process -FilePath "cmd.exe" -ArgumentList "/k", $comando
    Write-Host "$($servico.Nome) abrindo na porta $($servico.Porta)"
}

Write-Host ""
Write-Host "Feche as janelas do CMD para parar os servicos."
