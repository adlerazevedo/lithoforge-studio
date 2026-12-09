# LithoForge Studio

**2.2:** [K1 Studio](k1.html) — [documentação Creality K1](README-k1.md), passos independentes a partir de 0,04 mm, malha adaptativa, STL em disco e 3MF compactado.

**Novo:** [Laboratórios 2.0 experimentais](README-v2.md) · [Abrir interface avançada](studio.html). A versão clássica 1.0 permanece disponível em `index.html`.

## Motor HD 2.1 — 9 dez 2026

- Em Geometry Lab, o STL usa malha independente da prévia, com 0,1 mm como padrão e opção de 0,05 mm. Formas: retângulo, elipse, coração, hexágono, octógono e esfera. O modo clássico plano também usa o motor HD. Em Lamp Builder, selecione uma face e exporte “Painel STL HD”.
- O plano de 100 × 100 mm a 0,1 mm contém 1.002.001 pontos na superfície frontal, 2.012.000 triângulos e 100.600.084 bytes. A 0,05 mm, o plano previsto é de 4.004.001 pontos e 401.200.084 bytes; a exportação integral nessa resolução ainda não foi validada em navegador. Limite explícito: 4,1 milhões de amostras frontais, 450 MB por STL; nenhum rebaixamento automático. Nos formatos curvos clássicos, limite de 1,1 milhão de amostras, com recusa de exportação se excedido.
- Web Worker, transferência de blocos binários, progresso e cancelamento; a malha frontal e o fundo plano otimizado dispensam uma segunda grade de alta resolução. Imagens originais permanecem locais, redimensionadas apenas para a grade solicitada, com interpolação bilinear e Canvas de alta qualidade.
- Largura e espessura da moldura independentes, transição interna opcional, opção de encaixar a imagem dentro da moldura retangular. O modelo de referência usou 100 × 100 mm, 0,1 mm, mínimo 0,8 mm, máximo da imagem 3,2 mm, moldura 3 mm/4 mm. Parâmetros do STL externo inferidos da geometria.
- A prévia 3D é limitada a 150 divisões por eixo; OBJ, 3MF, CMYK e kits completos permanecem na malha de prévia. STL HD por painel não inclui acessórios. A auditoria BVH disponível na interface refere-se à prévia; o STL HD verifica contagem, área de triângulo e volume orientado durante a geração. Não certifica todos os casos de autointerseção nem impressão física.
- Testes: geração sintética HD integral, topologia das seis formas em baixa resolução, plano de 0,05 mm, limite explícito de memória e regressão de moldura. Teste local Chromium com a foto privada (não incluída no repositório) exportou STL de 100,6 MB em 124 blocos, sem triângulos degenerados e com 3.018.000 pares de arestas consistentes. Comparação com o STL fornecido de referência: mesma densidade frontal; RMSE de espessura 0,359 mm e correlação 0,888 na área interna excluindo a moldura de 3 mm. A transição interna e o processamento tonal externo diferem. A comparação óptica não equivale a ensaio de impressão.
- CI: `node tests/hd.test.cjs`; testes de interface Chromium em `tests/browser.test.cjs`. O suporte real a Web Workers e a memória disponível dependem do dispositivo.

## Estúdio clássico 1.0

**Image · Light · Form** — aplicação estática para criar litofanias em milímetros. HTML, CSS e JavaScript nativos; sem dependências remotas, backend, cadastro, telemetria ou envio de fotografias. O nome e a identidade visual são escolhas de projeto, sem pesquisa de disponibilidade de marca.

## Abrir localmente

Extraia a pasta e abra `index.html` em Chrome, Edge ou Firefox recente. Para navegadores que restringem a execução de Web Workers em arquivos locais, use `python -m http.server 8000` dentro da pasta e abra `http://localhost:8000`. O processamento continua no dispositivo. WebGL2 é opcional: existe renderizador 3D por software (Canvas 2D), com resolução reduzida de prévia.

## Publicar no GitHub Pages

1. Crie um repositório público vazio em https://github.com/new, por exemplo `lithoforge-studio`.
2. Envie `index.html`, `logo.svg`, `README.md` e `.nojekyll` à raiz da branch `main` (Git ou Upload files). Não envie fotografias pessoais.
3. Em Settings → Pages → Build and deployment, escolha Deploy from a branch, `main`, `/ (root)`, e salve.
4. Após a publicação, o GitHub mostrará o endereço. Para a conta `adlerazevedo` e o nome sugerido, o endereço esperado é `https://adlerazevedo.github.io/lithoforge-studio/` (não confirmado até a publicação).

## Controles e convenções

- Imagem: recorte por preenchimento, conter, esticar, zoom, deslocamentos, rotação em 90°, espelhamento, canais RGB ou luminância, contraste automático por percentis 2–98%, brilho, contraste, gama, nitidez e negativo. Fundo branco ao conter.
- Geometria: plano, arco, cilindro, faixa esférica, vaso, sino e abóbora. A largura é o comprimento nominal da imagem: largura plana, comprimento do arco na superfície base ou perímetro equatorial nas curvas fechadas. Altura nominal em milímetros; a faixa esférica deriva a altura de raio e latitude. Curvas fechadas têm aberturas superior e inferior, mas a espessura constitui um sólido fechado. Relevo radial interno/externo em curvas fechadas. Forma do vaso e sino controlada por estreitamento; abóbora por gomos e profundidade. Espessura radial nas formas não esféricas curvas não equivale exatamente à espessura normal em regiões de inclinação.
- Espessura: mínimo, máximo, moldura independente, mapeamento linear ou óptico. No modo linear, `t = tmin + (tmax - tmin) × (1 - L)`. No modo óptico, `t = -ln(exp(-mu*tmax) + L*(exp(-mu*tmin)-exp(-mu*tmax)))/mu`, para luminância normalizada L. A iluminação é uma aproximação Beer–Lambert, não uma simulação física calibrada.
- Moldura: largura e espessura, transição suave ou uniforme. Nas formas periódicas, moldura nos anéis superior e inferior. Emendas devem ser conferidas na visualização.
- Fabricação: volume útil da impressora, bico, altura de camada, densidade, orientação de exportação (painel/arco), estimativas de massa e tamanho de arquivo. A estimativa de massa usa a malha de prévia e volume sólido, não inclui brim, suportes ou purga. Os parâmetros de impressão são informativos; não há geração de G-code.
- Exportação: STL binário em mm, PNG em escala de cinza, PNG com luz aproximada, JSON de configurações e projeto JSON com imagem incorporada. O arquivo de projeto contém a fotografia original; não compartilhe sem intenção. Para importar parâmetros sem foto, use Abrir projeto.
- O limite de 450 mil amostras evita consumo excessivo de memória; a resolução efetiva é reduzida quando necessário. A malha de prévia usa menos amostras que a de exportação. STL de alta qualidade pode alcançar cerca de 90 MB. O STL não contém cores ou unidades embutidas; selecione mm no fatiador.

## Validação e limites

Testes de sintaxe JavaScript, carregamento de interface Chromium por injeção do HTML (a política do ambiente bloqueou `file://` e localhost), importação de JPG, prévia 2D, fallback 3D Canvas e download STL binário de 91.200 faces. Em 12 combinações de formato/relevo com parâmetros de teste, todas as arestas indexadas tiveram exatamente duas faces incidentes e orientações opostas; todos os volumes foram positivos. Não é prova de ausência de auto-interseções para todos os parâmetros. WebGL2 não estava disponível no ambiente de teste; seu caminho de renderização e a publicação real não foram validados. Não houve teste físico de impressão.

A versão 1.0 não pretende reproduzir toda a plataforma ItsLitho. Não inclui litofania colorida CMYK, formas com polos completamente fechados, encaixes para lâmpadas, tampas, suportes, ganchos, montagem multi-imagem, 3MF ou fatiador. Calibre cada filamento e confira malha, estabilidade e dimensões no fatiador. Use LED de baixa emissão de calor em luminárias e mantenha ventilação adequada.

Referência funcional: https://itslitho.com/itslitho-lithophane-features/ . Implementação e identidade próprias.
