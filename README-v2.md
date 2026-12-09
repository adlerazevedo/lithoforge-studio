# LithoForge Studio 2.0 — laboratórios avançados (experimental)

Acesso: [Estúdio clássico](index.html) · [Laboratórios](studio.html). Aplicação estática sem dependências remotas. O processamento de fotos ocorre em memória no navegador; somente o código é público. Abra studio.html a partir de um servidor HTTP local ou GitHub Pages. A aplicação clássica permanece independente. O service worker permite cache offline após primeiro acesso HTTPS bem-sucedido; instalação depende do navegador.

## Motor HD 2.1 — 9 dez 2026

- Em Geometry Lab, o STL usa malha independente da prévia, com 0,1 mm como padrão e opção de 0,05 mm. Formas: retângulo, elipse, coração, hexágono, octógono e esfera. O modo clássico plano também usa o motor HD. Em Lamp Builder, selecione uma face e exporte “Painel STL HD”.
- O plano de 100 × 100 mm a 0,1 mm contém 1.002.001 pontos na superfície frontal, 2.012.000 triângulos e 100.600.084 bytes. A 0,05 mm, o plano previsto é de 4.004.001 pontos e 401.200.084 bytes; a exportação integral nessa resolução ainda não foi validada em navegador. Limite explícito: 4,1 milhões de amostras frontais, 450 MB por STL; nenhum rebaixamento automático. Nos formatos curvos clássicos, limite de 1,1 milhão de amostras, com recusa de exportação se excedido.
- Web Worker, transferência de blocos binários, progresso e cancelamento; a malha frontal e o fundo plano otimizado dispensam uma segunda grade de alta resolução. Imagens originais permanecem locais, redimensionadas apenas para a grade solicitada, com interpolação bilinear e Canvas de alta qualidade.
- Largura e espessura da moldura independentes, transição interna opcional, opção de encaixar a imagem dentro da moldura retangular. O modelo de referência usou 100 × 100 mm, 0,1 mm, mínimo 0,8 mm, máximo da imagem 3,2 mm, moldura 3 mm/4 mm. Parâmetros do STL externo inferidos da geometria.
- A prévia 3D é limitada a 150 divisões por eixo; OBJ, 3MF, CMYK e kits completos permanecem na malha de prévia. STL HD por painel não inclui acessórios. A auditoria BVH disponível na interface refere-se à prévia; o STL HD verifica contagem, área de triângulo e volume orientado durante a geração. Não certifica todos os casos de autointerseção nem impressão física.
- Testes: geração sintética HD integral, topologia das seis formas em baixa resolução, plano de 0,05 mm, limite explícito de memória e regressão de moldura. Teste local Chromium com a foto privada (não incluída no repositório) exportou STL de 100,6 MB em 124 blocos, sem triângulos degenerados e com 3.018.000 pares de arestas consistentes. Comparação com o STL fornecido de referência: mesma densidade frontal; RMSE de espessura 0,359 mm e correlação 0,888 na área interna excluindo a moldura de 3 mm. A transição interna e o processamento tonal externo diferem. A comparação óptica não equivale a ensaio de impressão.
- CI: `node tests/hd.test.cjs`; testes de interface Chromium em `tests/browser.test.cjs`. O suporte real a Web Workers e a memória disponível dependem do dispositivo.

## Recursos

- Geometry Lab: retângulo, círculo/elipse, coração estilizado, hexágono, octógono, esfera fechada. A esfera tem cavidade sem abertura e é experimental para FDM. As sete geometrias clássicas permanecem no index.html. Os novos contornos não são um editor CAD arbitrário.
- Color Studio: difusor branco e quatro volumes contíguos CMYK com espessura mínima e passo quantizado. O modelo de separação é matemático, não calibrado para pigmentos reais. O PNG é a imagem de referência, não uma previsão cromática física. Exporte 3MF ou ZIP; preserve coordenadas e atribua filamentos no fatiador. A compatibilidade com fatiadores e a precisão cromática não foram verificadas. A espessura total pode chegar a difusor + 4 × espessura por cor.
- Lamp Builder: quatro painéis, base e tampa quadradas com canal parametrizado, abertura central para LED, folgas, profundidade e espessuras. As fotos são usadas em sequência e repetidas se houver menos de quatro. Prévia de montagem e layout separado; o kit não inclui fonte, cabeamento ou fixações elétricas. Confira encaixes e cantos; LED de baixa emissão de calor.
- Accessory Lab: suporte com canal, moldura aberta, base/tampa com canal e olhal fechado. Não inclui ganchos abertos, encaixes de lâmpada normalizados ou roscas.
- Optical Lab: cupons com espessura linearmente espaçada, regressão de ln(I/I0) e exportação/importação de perfil JSON. Transmissão medida em porcentagem. A regressão não é uma certificação do material.
- Exportação: STL binário, OBJ, 3MF básico com materiais e agrupamento de componentes CMYK, ZIP de STL individuais, PNG de prévia e projeto JSON. Nenhum G-code.
- Auditoria: arestas abertas, arestas não manifold, orientação, triângulos degenerados, coordenadas inválidas e volume positivo. Bloqueia exportação se uma peça falhar. Teste adicional sob demanda: BVH e eixos separadores para pares de triângulos não adjacentes, limitado a 300 mil pares por peça; pode ser inconclusivo e não testa interseções entre faces com vértices compartilhados nem colisão entre peças. Bloqueia exportação ao detectar colisão. Não substitui fatiador.
- Limite de resolução: até 150 divisões por eixo (90 em CMYK), formas radiais usam discretização polar. A resolução alvo pode ser reduzida. O preview simplifica faces; o arquivo exportado mantém a malha gerada.

## Testes

Execute `node tests/engine.test.cjs` (Node 18+; sem dependências). Testes de motor independentes de DOM. Auditoria inicial: 24 malhas, ajuste óptico sintético, estrutura inicial de STL e ZIP 3MF. Teste em navegador real, importação em fatiador, instalação PWA, impressão e teste de tolerâncias ainda pendentes. Não classificar esta versão como produção certificada.

## Uso e privacidade

O layout de kits pode exceder a mesa; use ZIP por peça. O modo Color Studio não oferece STL combinado. Projetos JSON incorporam imagens pessoais; não compartilhe sem autorização. Interface em português brasileiro; internacionalização ainda pendente. Sem telemetria, contas ou upload.
