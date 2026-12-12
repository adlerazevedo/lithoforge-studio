# LithoForge Lighting 2.6 — evolução paramétrica

## Implementação ampliada
A mesma interface contém 14 opções de família: quadrangular clássica, cinco famílias poligonais modulares (3, 4, 5, 6 e 8 faces), sete difusores curvos (cilindro 360°, cônica, cúpula, esfera aberta, vaso, sino, torre ondulada) e caixa de luz fotográfica. A esfera aberta e a cúpula são perfis de revolução de extremidades abertas, não esferas matemáticas fechadas. A largura nominal das famílias curvas é diâmetro de referência; dimensões finais incluem base, paredes e ornamentos.

A biblioteca contém 28 perfis ornamentais radiais calculados: 16 iniciais e mourisco, marroquino, steampunk, rústico, boho, retrô, Bauhaus, cyberpunk, costeiro, neoclássico, wabi-sabi e abstrato. Os nomes são referências estéticas; os motivos são simplificados. Não há ainda biblioteca completa de rendilhados arquitetônicos, volutas ou treliças Voronoi. A moldura com rebaixo pode ter cinco contornos: retângulo, elipse, hexágono, octógono e arco ogival poligonal. Para os contornos especiais, o painel deve corresponder ao assento; não há exportador de litofania ogival dedicado.

O kit curvo contém base, difusor contínuo e tampa, com colares de espessura definida. O kit caixa de luz contém moldura, painel retangular e caixa traseira, com encaixe deslizante e abertura de cabo. Suportes circulares medidos para discos LED, E14/E27 e módulos comerciais são parametrizáveis. Painel LED e fita na caixa de luz são opções de envelope/iluminação, sem fixadores ou canal dedicado. Não há contatos elétricos, alívio de tração, travas positivas, pés integrados, certificação ou potência térmica validada.

A visualização montada e explodida e o ZIP de projeto avançado incluem STL individual, BOM, CSV dimensional, JSON paramétrico, desenho nominal SVG, vistas SVG calculadas, relatório analítico de folgas e instruções. A checagem de mesa considera cada peça plana e brim. A malha curva usa discretização gerada limitada; HD individual permanece disponível para painéis planos. Exportação HD integral de kits não está implementada.

## Evidência
1321 auditorias de malhas individuais e 1932 asserções computacionais foram executadas sobre o motor ampliado, incluindo topologia de peças na montagem, dimensões nominais, relatórios, rejeição de componentes incompatíveis e dois testes limitados de autointerseção. Não equivalem a teste de colisão entre componentes, teste de montagem ou certificação. O pipeline CI inclui regressão de navegador. Manuais PT/EN foram ampliados com três ilustrações inseridas no texto (duas calculadas, uma esquemática). Os controles novos têm catálogo em nove idiomas; diagnósticos internos e guias completos adicionais ainda não foram integralmente localizados.

## Limites de liberação
Protótipos de mesa/caixas de luz apenas. Pendentes: travamento e retenção física, passagem externa de cabo e pés, dissipação e ventilação dimensionadas, fixadores específicos de painéis/fita, testes em fatiador e impressão, validação física e térmica, instalação elétrica qualificada, arandelas e pendentes certificados, piso/haste, molduras multiplacas, padrões arquitetônicos avançados e versão de alta resolução de kit completo. Não usar como instrução de instalação elétrica. Evitar improvisação de componentes; preferir módulos de baixa tensão e fonte comercial certificada.

## Especificação e referências anteriores

## Estado e objetivo
Preview de desenvolvimento: um único workspace, gerador autoral paramétrico de molduras e luminárias, com separação entre forma, ornamentação, fotografia, encaixes e fonte luminosa. Não é uma certificação elétrica, térmica ou de produto. A inspiração é funcional; nenhum STL de terceiro é copiado.
## Referências de mercado
- [Lithophane Panel Cube Lamp](https://polyzon.org/en/model/makerworld/mw-1790914): painéis substituíveis e bases por fonte luminosa.
- [Lithophane Lantern](https://polyzon.org/en/model/makerworld/mw-2862569): montagem modular com quatro fotos.
- [E14 wall-glow lamp](https://3dgo.app/models/makerworld/2174391): iluminação indireta, suporte para soquete adquirido separadamente.
- [Minimalist city map lamps](https://3dgo.app/models/makerworld/1120278): bases e tampas intercambiáveis.
- [Gothic lamp](https://polyzon.org/en/model/makerworld/mw-498849), [Cyber-Deco lamp](https://3dgo.app/models/makerworld/1442745) e [Torii Shoji lamp](https://polyzon.org/en/model/makerworld/mw-2996015): diversidade estética.
- [Interchangeable illuminated frames](https://3dgo.app/models/makerworld/1628877), [backlight frame](https://polyzon.org/en/model/makerworld/mw-3013538): troca de imagens, suporte, difusão.
- [LED Lamp Kit 001](https://bambu-lab-global.myshopify.com/products/led-lamp-kit-001): diâmetro de referência de 59 mm; há divergência de altura em listagens regionais. Medir peça real e conector. Não presumir compatibilidade pelo nome.
Páginas diretas do MakerWorld não acessíveis na pesquisa; descrições indexadas de terceiros são usadas como inspiração, sem reproduzir modelos licenciados.
## Implementação inicial
- Cinco famílias poligonais (3, 4, 5, 6 e 8 faces) além da quadrangular clássica. Largura nominal do novo kit é a distância entre faces opostas no caso par, ou duas vezes o apótema no caso ímpar. Painéis planos independentes, canal inferior e superior, tampa com abertura.
- Dezesseis perfis decorativos de relevo radial, sem interferir nos canais: minimalista, escandinavo, Japandi, industrial, Art Déco, gótico, barroco, rococó, Art Nouveau, contemporâneo, orgânico, geométrico, brutalista, futurista, mediterrâneo e vitoriano. São perfis ornamentais iniciais, não reproduções completas das linguagens arquitetônicas.
- Moldura retangular com rebaixo posterior, abertura frontal com apoio; não inclui travamento posterior nem sistema de parede.
- Abertura e assento mecânico parametrizado para módulos LED em disco, passagem de cabo inferior e aberturas para fixação de soquetes comerciais E14/E27 ou módulos medidos. Não imprime contatos elétricos ou roscas elétricas; dimensão externa depende da peça adquirida. Confirmação dimensional requerida antes da exportação do suporte.
- Prévia montada; ZIP de peças independentes, BOM descritiva, tabela dimensional, JSON dos parâmetros; HD STL por painel. Kit inteiro permanece na resolução da prévia. Fotografias adicionais repetem as quatro imagens carregadas.
- 656 auditorias topológicas de exemplo, dois testes limitados de autointerseção de base/tampa, verificação da topologia das peças montadas. Não testa colisões entre peças, resistência, tolerância física, estabilidade ou temperatura.
## Especificação de expansão profissional
Arquitetura independente de cinco camadas: geometria principal; biblioteca de ornamentos; encaixes e hardware; iluminação; fabricação e validação. Cada família deve definir um contrato dimensional e um sistema de coordenadas consistente, preservando a interface única.
### Famílias de produto
1. Luminárias de mesa: cubo, prismas, cilindro 360°, cone/tronco, sino, vaso, cúpula, esfera aberta, torre, lanternas com colunas.
2. Molduras: plana, circular, oval, poligonal, arco gótico, múltiplas fotos, caixa de luz rasa/profunda, mesa e parede, com tampa removível, retenção e difusor.
3. Arandelas, luz noturna, pendentes, abajures com haste, luminária de piso modular, projetos para fonte comercial pronta; suspensão e parede exigem suporte mecânico validado.
4. Luminárias com painéis substituíveis, difusores monocromáticos ou CMYK, superfícies curvas e padrões paramétricos.
### Biblioteca de estilos evolutiva
- Gótico: arcos ogivais, rendilhado, rosáceas, nervuras e pináculos não estruturais.
- Minimalista, escandinavo e Japandi: linhas simples, proporções leves, ripas e padrões shoji originais.
- Art Déco: degraus, leques, simetria e frisos.
- Art Nouveau: curvas vegetais; orgânico: ondas, nervuras e Voronoi calculado com espessura mínima.
- Barroco, rococó e vitoriano: molduras escalonadas, volutas e motivos florais autorais.
- Industrial, steampunk e brutalista: volumes sólidos, chapas, perfis e fixadores decorativos.
- Futurista, cyberpunk, contemporâneo, geométrico: grades, torções, padrões facetados.
- Mediterrâneo, marroquino/mourisco, boho, rústico, retrô: geometrias decorativas originais, incluindo padrões geométricos e ripados.
Estilo não pode ser apenas troca de cor; aplicar regras geométricas distintas, manter espessura mínima, limitar saliências, permitir personalização e combinação de estilos.
### Componentes e segurança
Preferir módulos comerciais de baixa tensão com fonte externa certificada. Suportes intercambiáveis para disco, fita LED, painel de backlight, anel LED, módulo USB e luminária comercial pré-montada. Para E14/E27 e GU10/G9, projetar somente interface mecânica conforme o componente real; não utilizar impressão como soquete elétrico nem assumir adequação de plástico próximo a partes quentes/energizadas. Dimensionar abertura, fixação, ventilação e percurso do cabo a partir de dados reais. Não prometer potência admissível sem ensaio térmico. Evitar lâmpadas incandescentes/halógenas. Prever alívio de tração, acesso de manutenção, proteção de terminais, isolamento, estabilidade e retenção conforme avaliação profissional e normas aplicáveis.
### Saída e critérios de aceitação
- Kit com STL/3MF de cada peça, vistas montada/explodida, desenho cotado, BOM com peças comerciais e quantidades, instruções de montagem, tolerâncias e perfil de fabricação, relatório de compatibilidade com mesa.
- Validar colisões entre componentes (incluindo inserção/remoção), folgas por lado, espessuras, fechamento, regiões de calor e acessibilidade.
- Testar no Creality Print/OrcaSlicer, verificar mesa K1 220×220×250 mm com brim, orientação e suportes por peça. Usar corpos de prova de encaixe e protótipos de todos os tipos antes da liberação estável.
- Testes térmicos e elétricos por configuração de hardware; análise de risco e normas de luminárias aplicáveis (família IEC 60598 e adoção local vigente, confirmar edição). Compatibilidade comercial apenas após validação.
- Manual integral ilustrado em nove idiomas, renderizações verificadas, fotos reais de protótipos identificadas. Exportação de todos os painéis em HD e 3MF grande ainda pendentes.
