# LithoForge Studio 2.0 — laboratórios avançados (experimental)

Acesso: [Estúdio clássico](index.html) · [Laboratórios](studio.html). Aplicação estática sem dependências remotas. O processamento de fotos ocorre em memória no navegador; somente o código é público. Abra studio.html a partir de um servidor HTTP local ou GitHub Pages. A aplicação clássica permanece independente. O service worker permite cache offline após primeiro acesso HTTPS bem-sucedido; instalação depende do navegador.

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
