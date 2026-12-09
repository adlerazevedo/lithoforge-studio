# LithoForge Studio 2.2 — Creality K1

[Abrir K1 Studio](k1.html) · [Laboratórios](studio.html) · [Clássico](index.html).

## Perfis propostos

| Perfil | Passo horizontal | Passo vertical | Camada | Bico | Velocidade inicial |
|---|---:|---:|---:|---:|---:|
| Qualidade | 0,12 | 0,12 | 0,12 | 0,4 | 40 mm/s |
| Alta definição | 0,10 | 0,08 | 0,08 | 0,4 | 30 mm/s |
| Experimental | 0,08 | 0,04 | 0,04 | 0,2 | 20 mm/s |
| Malha 0,04 | 0,04 | 0,04 | 0,04 | 0,2 | 20 mm/s |

Comprimentos em mm. Camadas 0,08 e 0,04 mm informadas pelo usuário; testar no equipamento, firmware, extrusor e fatiador. Não são especificações de fábrica verificadas nesta atualização. Perfis são sugestões, não G-code nem configuração automática da impressora. A resolução na superfície e a altura de camada são independentes. Vertical: a altura da fotografia corresponde a Z; deitada: a espessura corresponde a Z. Volume de referência 220 × 220 × 250 mm; o brim é descontado em X/Y.

## Motor retangular 2.2

- Passos X e Y independentes, de 0,04 a 2 mm. Reamostragem bilinear com enquadramento em coordenadas físicas, sem distorcer a imagem por causa de pixels anisotrópicos.
- Uniforme: grade completa e fundo plano triangulado apenas no contorno. Para 100 × 100 mm, 0,04 × 0,04 mm: 6.255.001 amostras, 12.530.000 triângulos, 626.500.084 bytes. Para 200 × 100 mm: 1.252.250.084 bytes.
- Adaptativo: subdivisão espacial retangular conforme variação de espessura na grade de referência, com passo grosso máximo e tolerância em mm. A subdivisão para quando a variação de espessura amostrada é menor ou igual à tolerância, ou quando chega a uma célula fina. As arestas são costuradas por todos os pontos de junção; sem T-junctions nas amostras testadas. Não há reconhecimento de rostos, nem limite contínuo de erro dentro da célula fina. Região de baixo contraste pode ser simplificada; ajuste a tolerância conforme o material.
- Limites: 16 milhões de amostras e 1,6 GB de STL uniforme; modo adaptativo limitado a 6,5 milhões de amostras e 1,2 milhão de células. Se excedidos, recusa explícita, nunca redução silenciosa.
- Web Worker com blocos de até 819.200 bytes e confirmação pelo consumidor. STL por Blob até 450 MB; acima disso, use gravação direta em disco pela File System Access API (navegador compatível, HTTPS/localhost e autorização do usuário). Sem suporte à API, a exportação maior é recusada. O suporte e a memória real dependem do dispositivo. Não se afirma que 1,6 GB foi gravado em disco neste ambiente.
- 3MF básico monocromático com vértices indexados, compactação ZIP/DEFLATE via CompressionStream('deflate-raw') e unidades mm. Limite de 2 milhões de faces. Não incorpora perfis de fatiamento nem é exportador CMYK. A compatibilidade com fatiadores reais ainda precisa ser testada.
- Estimativa de massa por integração do campo amostrado; a versão adaptativa pode divergir ligeiramente do volume integrado. A prévia usa grade reduzida. A altura em Z determina a quantidade aproximada de camadas. Não estima tempo de impressão.
- Cupons: três arquivos STL com geometria equivalente (40 × 30 mm), espessuras 0,8–3,2 mm, padrões de contraste e detalhes, com sugestão de camada no nome e relatório. Ajuste a camada no fatiador. Os arquivos não contêm parâmetros G-code.
- Projetos: exportação JSON dos parâmetros, sem fotografia. Imagens permanecem no dispositivo. PWA existente inclui o módulo K1; offline após cache inicial.

## Validação

Testes executados no ambiente JavaScript: grade 0,04 × 0,04 mm integral de 100 × 100 mm (campo de espessura), planejamento superior a 1 GB, contagem/serialização de STL em amostras menores, topologia orientada de malhas uniformes e adaptativas e estrutura XML do pacote 3MF. Exemplo sintético de 20 × 15 mm: 77.528 faces uniformes e 23.582 adaptativas, com arestas consistentes. Redução varia com foto, tolerância e passo. A validação do arquivo integral 0,04, DEFLATE real, transferência por Worker e interface Chromium está configurada em CI. Não há teste físico na Creality K1, teste de gravação real acima de 1 GB ou importação real em fatiador confirmados.

Executar `node tests/k1.test.cjs` e, opcionalmente, `LITHO_FULL_HD=1 node tests/k1.test.cjs` para serialização integral. Teste de navegador: `node tests/k1-browser.test.cjs` com Playwright e Chromium instalados. Não publicar fotografias particulares no GitHub.
