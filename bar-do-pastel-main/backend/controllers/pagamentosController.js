const gerarPix = (req, res) => {
    const { pedido_id, valor_total } = req.body;

    if (!pedido_id || !valor_total) {
        return res.status(400).json({
            mensagem: 'pedido_id e valor_total sao obrigatorios'
        });
    }

    const valor = Number(valor_total).toFixed(2);
    const chavePix = 'bardopastel@exemplo.com';
    const codigoPix = `PIX|BAR DO PASTEL|PEDIDO:${pedido_id}|VALOR:${valor}|CHAVE:${chavePix}`;

    res.json({
        pedido_id,
        valor_total: valor,
        chave_pix: chavePix,
        codigo_pix: codigoPix,
        qr_code: gerarQrCodeDemonstrativo(codigoPix)
    });
};

const gerarQrCodeDemonstrativo = (texto) => {
    const tamanho = 29;
    const celula = 8;
    const margem = 16;
    const largura = (tamanho * celula) + (margem * 2);

    const bits = criarBits(texto, tamanho);
    const partes = [
        `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${largura}" viewBox="0 0 ${largura} ${largura}">`,
        '<rect width="100%" height="100%" fill="#fff"/>'
    ];

    desenharMarcador(partes, margem, margem, celula);
    desenharMarcador(partes, margem + (22 * celula), margem, celula);
    desenharMarcador(partes, margem, margem + (22 * celula), celula);

    bits.forEach((linha, y) => {
        linha.forEach((ativo, x) => {
            if (!ativo || areaMarcador(x, y)) return;
            partes.push(`<rect x="${margem + (x * celula)}" y="${margem + (y * celula)}" width="${celula}" height="${celula}" fill="#111"/>`);
        });
    });

    partes.push('</svg>');

    return `data:image/svg+xml;utf8,${encodeURIComponent(partes.join(''))}`;
};

const criarBits = (texto, tamanho) => {
    let seed = 0;

    for (let i = 0; i < texto.length; i++) {
        seed = ((seed << 5) - seed) + texto.charCodeAt(i);
        seed |= 0;
    }

    return Array.from({ length: tamanho }, (_, y) =>
        Array.from({ length: tamanho }, (_, x) => {
            const valor = Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233 + seed) * 43758.5453;
            return (valor - Math.floor(valor)) > 0.55;
        })
    );
};

const desenharMarcador = (partes, x, y, celula) => {
    partes.push(`<rect x="${x}" y="${y}" width="${celula * 7}" height="${celula * 7}" fill="#111"/>`);
    partes.push(`<rect x="${x + celula}" y="${y + celula}" width="${celula * 5}" height="${celula * 5}" fill="#fff"/>`);
    partes.push(`<rect x="${x + (celula * 2)}" y="${y + (celula * 2)}" width="${celula * 3}" height="${celula * 3}" fill="#111"/>`);
};

const areaMarcador = (x, y) => (
    (x <= 6 && y <= 6) ||
    (x >= 22 && y <= 6) ||
    (x <= 6 && y >= 22)
);

module.exports = {
    gerarPix
};
