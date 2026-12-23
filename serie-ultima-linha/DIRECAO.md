# ÚLTIMA LINHA — direção de cena (eps. 03 a 05)

Pedido do Lucas: **muita ambientação e muita caracterização dos personagens**. Referência de estilo: folhas dos eps. 01/02 (contorno de nanquim, sombra em 2 tons, luz de recorte). Os eps. novos têm o MESMO desenho e as MESMAS cores, com mais detalhe, mais objetos e mais planos.

## Arquitetura (cada um mexe só nos seus arquivos)
- `engine/cine/personagem.js` + `engine/cine/ultima-linha/aderecos.js` → equipe Personagens
- `engine/cine/ultima-linha/set-onibus.js` → equipe Ônibus
- `engine/cine/ultima-linha/set-cidade.js` e `set-posto.js` → equipe Cidade/Posto
- `engine/cine/ultima-linha/som.py` → equipe Som
- `projetos/ultima-linha/epNN/web/cena.js` + `mix.py` → diretor do episódio
- `engine/cine/ultima-linha/base.js`: comum (scripts clássicos, escopo global compartilhado; NÃO redeclarar nomes dela). Só o coordenador altera.
Eps. 01 e 02 têm cópia própria de tudo menos `personagem.js`: ela tem que continuar compatível com `RIG.draw` atual.

Cenário = `SETS.nome = { draw:(t,c,o)=>svg, ref:{x,y}, grade, shake }`. Usar `par(c,f,...)` para profundidade (3+ camadas), `drawChar`, `obj`, `rect`, `dustQ`, `sky`, `cityRow`, `rng(seed)`. Nada de Math.random/Date: mesmo t = mesmo quadro. Toda opção de `o` tem valor padrão. Cabeçalho do arquivo documenta cada cenário e suas opções, com a câmera sugerida (x, y, z) para plano aberto e close.
Custo: até ~250 ms por quadro. No máximo 2 filtros de blur por quadro; textura por poucos traços, não milhares de nós.
Tela: 1080×1920. Rosto entre y 330 e 1100; legenda em y≈1270 (deixar essa faixa legível); rótulos à esquerda a partir de y 330; selo do ep. em cima à direita.
Nada gráfico: sem sangue escorrendo, ferida aberta ou corpo. A mordida é uma marca em arco de dentes, discreta. Nada de marcas reais (posto, celular, roupa): nomes inventados.
Conferir: `python3 engine/cine/sheet.py ARQUIVO.html saida.png t1,t2,...` e OLHAR a imagem. A máquina tem 2 núcleos e a voz está gravando: poucas folhas, poucos quadros, um navegador por vez. Arquivos de teste em /tmp/<equipe>/ (com caminhos absolutos para os scripts).

## Mundo
BH, madrugada fria (14–16 °C): respiração condensada, orvalho no vidro. Ônibus 1040 (branco, faixa azul, fio amarelo). Bento 34; Zélia 68; Kauã 19; Marta 29; Nina 27; Osvaldo 52. Repetidores: pele `#9fb08c`, olhos brancos.
Lugar fixo dos passageiros: Zélia na 1ª fileira esq., Kauã na 2ª dir., Nina na 3ª dir., Marta na 4ª esq., Osvaldo no banco do fundo.

## EP. 03 — A ronda (03:00 → 03:20)
| Plano | Fala | Cenário | O que se vê |
|---|---|---|---|
| 1 | Lá embaixo… parado no escuro | `rua` (ônibus parado, apagado, no pé da ladeira) | o mesmo ônibus do fim do ep. 02; semáforos amarelos ao fundo, neblina; rótulo 03:01 |
| 2 | a doutora Marta examinou o braço | `braco` | mão da Marta com lanterninha sobre a manga erguida do Osvaldo; marca em arco; no "dentes humanos" câmera fecha; rótulo DENTES HUMANOS |
| 3 | Ele mesmo pediu… catraca | `onibus` olhando pro fundo | Osvaldo atravessa a catraca, senta no fundo; todos olham; rótulo 10 MINUTOS |
| 4 | parou de tossir | close no Osvaldo | cabeça tomba; silêncio |
| 5 | se levantou, acendeu a lanterna | `onibus` | ele levanta já com olhos brancos (`osvaldo_z`), a lanterna varre o corredor |
| 6 | ida e volta, ida e volta | `onibus` | vai e volta no corredor, passageiros encolhem quando a luz passa; rótulo A RONDA DO SHOPPING |
| 7 | Dona Zélia apertou a faca | `bolsa` | close na bolsa: mão enrugada, cabo da faca, linhas, óculos, terço, foto do neto |
| 8 | Bento teve outra ideia: abriu a porta | `painel` | mão do Bento no botão PORTA TRASEIRA, luz acende |
| 9 | desceu sozinho, sem olhar pra trás | `curva` | ônibus na curva, porta aberta com luz fria; Osvaldo de costas some na neblina com a lanterna |
| 10 | pergunta | `onibus`, close no Bento | olha pra câmera |

## EP. 04 — Três por cento (03:20 → 03:40)
1 `retro`: Osvaldo e a lanterna diminuindo no retrovisor externo · 2 `celular`: mão do Kauã, tela com 3%, conversa "Mãe": "filho, tranca a porta. te amo" · 3 close no rosto do Kauã iluminado pela tela · 4 `apagao`: vista alta de BH com a Serra do Curral, bairros apagando em ondas; rótulo 03:30 · SEM REDE · 5 `mapa`: mapa de papel no volante, dedo do Bento traçando BH → Ouro Preto; rótulo 98 KM · 6 `quarto`: Júlia dormindo na casa da avó, janela com o casario e a igreja, mochila amarela, giz, desenho do ônibus na parede · 7 Nina com a caixa de som no colo; rótulo 6 H DE BATERIA · 8 `plano`: imaginação em traço de giz: caixa tocando de um lado, repetidores indo pra ela, ônibus saindo pelo outro · 9 o grupo inteiro em volta do mapa, primeiros sorrisos · 10 `painel`: luz do combustível acende (silêncio antes) · 11 pergunta: Bento.

## EP. 05 — O frentista (03:45)
1 `posto` aberto: posto na beira do Anel, neon falhando, ônibus chegando · 2 `posto` close no frentista passando pano (balde, boné, uniforme rasgado, olhos brancos), ida e volta · 3 ônibus do lado oposto; Kauã desce · 4 `bomba`: visor girando, bico no tanque, mão do Kauã; rótulo LITROS · 5 Marta na janela vigiando; reflexo do frentista no vidro · 6 visor: FALTAM 20 L · 7 `bolsa`: celular aceso dentro da bolsa da Zélia, tocando (silêncio, depois o toque) · 8 reação: Zélia, Kauã, Bento · 9 frentista para o pano e vira o rosto · 10 `posto` atrás da loja: outros vinte viram juntos · 11 pergunta: Bento ou Kauã.
