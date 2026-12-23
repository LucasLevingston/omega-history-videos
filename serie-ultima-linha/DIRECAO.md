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

---
# Eps. 06 a 09 (direção)

Biblioteca pronta e reutilizável: tudo dos eps. 03–05 (cabeçalhos de set-onibus.js, set-cidade.js, set-posto.js, aderecos.js, motion.js, som.py). Do ep. 06 em diante o ônibus está **sem o retrovisor externo direito** (sobra o braço torto) e com tanque na metade. Osvaldo não está mais a bordo: Bento, Zélia, Kauã, Marta, Nina (e Pastel a partir do ep. 07).

Arquivos novos (cada equipe só no seu): Personagens → personagem.js, aderecos.js, `engine/cine/ultima-linha/pastel.js` · Estrada → `set-estrada.js` · Lava-jato → `set-lavajato.js` · Garagem → `set-garagem.js` · Som → som.py.

## EP. 06 — Catorze graus (~04:00 → 04:15, noite fechada o tempo todo)
1 `fuga`: visto de trás/lado, ônibus acelerando pra fora do posto, repetidores correndo atrás, braço do retrovisor faiscando · 2 close do braço torto do retrovisor / marcador na metade · 3 `vidrotras`: Marta de joelhos no banco do fundo, mão no vidro com orvalho, olhando · 4 `perseguicao` (o que ela vê): repetidores correm, e metro a metro vão ficando lentos até quase parar, vapor frio no chão; rótulo de distância 10 M → 80 M · 5 `painel`: termômetro 14 °C, rótulo 14 °C · 6 close Kauã lembrando · 7 `centro` (lembrança quente, laranja): avenida com carros pegando fogo, repetidores rápidos · 8 `friocalor`: tela dividida, o mesmo repetidor lento no azul e rápido no laranja, termômetro no meio · 9 reação do grupo: medo · 10 `nascente`: mirante, BH ainda escura, fio de luz atrás da Serra; rótulo NASCER DO SOL 5:41 · 11 relógio do painel 04:15, MENOS DE 2 H · 12 pergunta: Bento.

## EP. 07 — O lava-jato (05:25 → 06:10, céu clareando → sol)
1 `lavajato` exterior: céu rosa/azul, letreiro inventado "LAVA-JATO JATO BOM", ônibus entrando no túnel · 2 `tunel`: escovas gigantes azuis e vermelhas dos dois lados, ônibus entre elas · 3 `portaaco`: porta de aço desce, faixa de luz some; rótulo TRANCADOS · 4 Marta contando em voz baixa · 5 `inventario`: vista de cima dos itens no banco, um por um conforme a fala (2 litros de água, 9 pacotes, faca, caixa de som, kit) com contagem · 6 `fresta`: sol subindo por baixo da porta, sombras de pés correndo, cada vez mais rápido · 7 rostos em silêncio no escuro · 8 arranhão: todos viram; escuro (silêncio) · 9 Nina acende a lanterna · 10 `cao`: vira-lata caramelo no facho, abanando o rabo (alívio, clima quente) · 11 pergunta: Nina ou Kauã, com o cachorro.

## EP. 08 — A voz no rádio (dia, 31 °C fora; túnel na penumbra com frestas de sol)
1 Pastel ganhando o lenço azul da Zélia (close, rótulo PASTEL) · 2 `tunel` em passagem de horas: a faixa de sol da fresta anda pelo chão; suor nos rostos · 3 `ruadia`: rua sob sol forte, repetidores correndo sem parar; rótulo 31 °C · 4 `radio`: rádio AM do painel, ponteiro, chiado, ondas; rótulo A CADA 10 MIN · 5 `mapa`/`represa`: Represa do Rio Manso, luz numa torre · 6 grupo dividido: de um lado Marta e Zélia (represa), do outro Bento (Ouro Preto), Kauã e Nina no meio · 7 mapa com os dois caminhos: PERTO E SEGURA × LONGE E INCERTA · 8 foto da Júlia · 9 escova começa a girar sozinha (corte seco, água) · 10 `comando`: repetidor encostado no painel de comando, luz verde · 11 pergunta: Bento olhando pra câmera.

## EP. 09 — A garagem (tarde → noite, 15 °C caindo pra 14; ~21:30)
1 escovas girando, sombras de dezenas na porta de aço, batidas · 2 `ruadia` vira noite (sol desce, termômetro 31 → 14) e eles ficam lentos · 3 `saida`: porta sobe, ônibus sai devagar entre repetidores quase parados · 4 Bento com a ideia · 5 `garagem` imaginada em giz/planta: muro alto, portão, 12.000 L · 6 estrada noturna, placa SÃO GABRIEL · 7 `garagem` exterior: portão de aço fechado, muro, luzes acesas lá dentro, ônibus parados por cima do muro · 8 gente em cima da guarita (silhuetas, um rádio, uma lanterna) · 9 `sinalizador`: Válter de colete laranja apontando o sinalizador pro para-brisa, luz vermelha · 10 rosto do Bento reconhecendo; todos se olham (o banco vazio do Osvaldo) · 11 a pergunta do Válter, boca mexendo nas palavras dele; rótulo QUANTOS? · 12 pergunta final: Bento.

## Fatos que a imagem respeita (validador de história)
- Ep. 06: noite fechada; o plano `nascente` é imaginação/previsão, não a hora real. Marcador na metade, reserva apagada. Frentista e cerca de 20 correm e ficam lentos, nunca alcançam. Sem cachorro.
- Ep. 07: abre com o ônibus já entrando nas escovas; sem sol até "o sol subiu"; escovas PARADAS; repetidores só fora. Pastel dentro do túnel, fora do ônibus, SEM lenço. Quem acende a lanterna é a Nina.
- Ep. 08: túnel em penumbra com frestas de sol; Pastel COM lenço azul; painel de comando do lado de FORA da porta; só UMA escova gira, e só no fim; nada de números de coordenadas nem dona da voz.
- Ep. 09: abre de dia, escova girando; segunda noite; na saída o Kauã passa rente às cerdas (sem destaque); portão fechado até o fim; NÃO escrever o nome Válter na tela.
- Em todos: celular do Kauã apagado; caixa de som inteira; faca com a Zélia; sempre o mesmo lado sem retrovisor.

---
# Eps. 10 a 12 (direção)

Cenário novo: `engine/cine/ultima-linha/set-patio.js` (`SETS.patio`: pátio por dentro, noite ou manhã, vista 'fundo' com galpão/lavador/fila ou 'portao' com guarita à esquerda; 1040 de lado com `selado` 0..1 e `grade`; `gente` 0..23; opções no cabeçalho). Carregar no cena.html depois de set-garagem.js e antes do cena.js. Elenco extra: sob1..sob6.

## EP. 10 — Quarentena (~21:35 → ~22:15, noite, 14 °C)
1 `onibus`: continuação do 09, Bento responde (luz vermelha baixando) · 2 `curva` (lembrança): Osvaldo sumindo na neblina · 3 `garagem`: portão abre, o homem de colete na abertura · 4 `patio` portão: Válter de frente; nome na tela só quando narrado · 5 contracheque com carimbo DESCONTADO · 6 `patio`: os 23 e o Válter · 7 Válter dita a regra · 8 1040 no pátio com o grupo nas janelas · 9 portas lacradas (fita, corrente, cadeado) · 10 Bento aceita, Nina reclama · 11 Zélia e o copo d'água · 12 `painel` 22:15, FALTAM 20 MIN · 13 braço do Kauã: Marta segura, três riscos retos (arranhão, nunca arco de dentes) · 14 pergunta: Bento.

## EP. 11 e 12 (apoio de cenário)
11: `patio` com `selado` indo de 1 a 0 (abrindo as portas), Kauã dentro do 1040, crachás. 12: `patio` `hora:'manha'`, `onibus:{balde:true}` (Bento lavando); à noite `onibus:{grade:true}`, `galpao:1`, `solda:1` (Tião).
