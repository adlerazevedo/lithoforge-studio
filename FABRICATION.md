# LithoForge 2.7 — fabricação experimental

Atualização 2.8: consulte [CURVED-HD.md](CURVED-HD.md) para os difusores HD e três novos módulos decorativos. As limitações de estrutura, temperatura e instalação continuam aplicáveis.
## Novas funções
- Caixas de luz dupla (2×1) e quádrupla (2×2): moldura com assentos individuais, painel por foto, caixa posterior. Largura/altura são o envelope nominal das fotos mais divisórias; o contorno exterior inclui paredes e folgas. A família usa divisórias retangulares, sem ornamentação radial.
- Painel ogival: mesmo contorno pentagonal da moldura ogival com distância de borda calculada. Amostragem polar limitada (não equivale ao HD uniforme); selecione o mesmo W/H, confirme espessura e folga no acessório moldura com rebaixo.
- Treliça: perfurações retangulares discretas, com nervuras contínuas; sete padrões de referência (gótico, déco, ripado, mourisco, orgânico, barroco e genérico). Não é catálogo de rendilhado artístico completo.
- Canal U para fita: largura medida, folga por lado e profundidade. Bandeja para placa: envelope medido, sem fixadores específicos nem dissipador. Guia aberta e quatro calços independentes: passagem de cabo sem retenção/alívio de tração. Grampo de borda: protótipo de encaixe com passagem quadrada para fixador comercial, não rosca nem trava certificada. Cupons: folgas por lado de 0,15; 0,25; 0,35; 0,45; 0,60 mm.
## ZIP HD
Selecione luminária de painéis planos, gere a prévia, confira componente comercial (quando aplicável) e escolha ZIP HD — kit plano. Cada painel é processado em Worker com filtros e amostragem uniforme X/Y; as duas peças estruturais permanecem na discretização gerada. O arquivo contém STLs individuais, JSON com contagens e parâmetros, BOM, desenho nominal e relatório de folgas quando aplicáveis. Os arquivos STL são binários, e o ZIP sem compressão usa CRC32, descritores e diretório central. A versão usa ZIP32: limite planejado de 3,8 GB; acima de 120 MB, requer gravação direta em navegador compatível. O limite interno por painel continua o do motor K1. Não confundir com exportação HD de todas as estruturas ou difusores curvos.
## Verificação de contatos
A auditoria opcional trabalha sobre malhas montadas da prévia, com BVH e orçamento de até 150.000 pares, teto de 220.000 faces. Reporta pares com ao menos uma interseção/contacto de superfícies; contato intencional também pode aparecer. Não identifica contenção completa sem cruzamento, interferência ao longo da trajetória de inserção, deformação, fadiga, estabilidade ou segurança. Se inconclusiva, reduzir complexidade da prévia ou utilizar CAD de inspeção externo.
## Validação de fabricação
1. Meça a peça comercial e seus conectores, confira envelope e tolerâncias.
2. Imprima cupons de encaixe; calibre tolerância por material/impressora.
3. Confira cada STL no fatiador, incluindo orientação, brim, espessura e suportes.
4. Monte protótipo sem energizar; confira folgas, retenção e cabo, sem esmagamento. Os acessórios são independentes e podem requerer fixação externa projetada.
5. Ensaio térmico e avaliação elétrica por profissional, com componentes comerciais adequados.
## Limites
Não utilizar protótipos como suportes suspensos ou de parede, nem para sustentação de luminária de piso sem projeto mecânico e verificação de resistência/estabilidade. Não há instalação elétrica certificada, potência admissível, alívio de tração ou travamento positivo validado. Faltam famílias dedicadas de arandela, pendente, piso/haste, dissipação calculada, fixação específica por componente e HD integral de kits curvos. A ornamentação radial e as treliças são modelos paramétricos simplificados.
