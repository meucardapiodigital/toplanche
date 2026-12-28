# Top Lanche Victória · Loja real

Feito em 11/12/2026 a partir do Lanche Trindade (que não foi alterado), com as artes em `..\arte-do-cliente\`.

| Arquivo | O que é |
|---|---|
| `index.html` | Cardápio do cliente |
| `painel.html` | Painel do dono |
| `gestao.js` | Editar cardápio, Dados da loja, Bairros e taxas |
| `img\` | Logo, comidas recortadas e listras |

Está **online** desde 12/12/2026 (`MODO_DEMO = false`): os pedidos vão para o Firebase `meucardapiodigital-ce935`, em `lojas/toplanche` (`admins: ["toplanche@gmail.com"]`). A senha do login é criada pelo Lucas. `LOJA_ID = "toplanche"`.

**Publicado em 11/12/2026** no repositório `meucardapiodigital/toplanche`, Pages em `main` / root.
- Cardápio: https://meucardapiodigital.github.io/toplanche/
- Painel: https://meucardapiodigital.github.io/toplanche/painel.html

## Para republicar
Reenviar os arquivos alterados em `upload/main` (a pasta `img` vai por `upload/main/img`). Se mudar o cardápio no código, aumentar `MENU_VER` no `index.html` e no `gestao.js`.

## Confirmar com o dono
- **Taxa de entrega pelo mapa (14/12/2026):** ver "Área de entrega no mapa" abaixo. A lista de bairros (Santa Etelvina R$ 7, Lago Azul R$ 10, Monte das Oliveiras R$ 12) só vale com o mapa desligado.
- **Faixa "A confirmar":** 367 quadradinhos que não estavam escuros em nenhuma das 5 telas do iFood (provável faixa de 2 km, 3 km ou 3,5 km). Até o dono informar, a taxa ali sai "a combinar".
- **0,5 km e 1 km ficaram R$ 6** (no iFood estavam R$ 5).
- **Endereço:** está "Manaus · AM". Falta também a chave Pix. Tudo em Dados da loja.
- **Pet 1L:** só Regente e Magistral, porque a arte lista Tuchaua apenas no 1,5L.
- **Meio a meio:** cobra o preço do sabor mais caro no mesmo tamanho.

## Painel
- "Balcão" virou "Retirada". No banco fica `modo:"balcao"` com `ret:true`.
- **Marca Lima Tech** no canto superior direito (`img/lima-tech.jpg`). Este projeto é o modelo dos próximos: ver `MODELO - como criar um projeto novo.md` na pasta Clientes.
- **Menu recolhido:** o botão ao lado do logo deixa só os símbolos (computador). A escolha fica salva em cada aparelho.
- **Escolha da mesa no cardápio:** o cliente toca numa mesa livre; as ocupadas ficam bloqueadas. Quem lê o QR Code fica preso à mesa dele. O painel aberto é quem grava as ocupadas em `config/mesas.ocupadas`. Ao mudar o `gestao.js`, troque o `?v=` dele no `index.html` e no `painel.html`.
- **Mesas** ficam dentro de Pedidos, acima de Faturamento por hora. Abrir o QR (`?mesa=N`) grava um registro `tipo:"chegada"` em `pedidos` e a mesa fica vermelha; sem pedido em 45 min ela volta sozinha. Com pedido, só "Pagamento concluído" libera (`mesaLib`). Lista em `config/mesas`; sem lista salva, vale 1 a 10.
- **Plaquinha:** 9,5 × 14 cm, desenhada em canvas e montada em PDF no próprio painel (`qrcode.js` gera o QR). O QR aponta sempre para o endereço publicado (`linkPlaca`): se o endereço do cardápio mudar, é preciso reimprimir.
- Financeiro e Contador não entraram no menu.
- **Impressão automática sem janela:** duas vias, cozinha e entrega. Rodar `Instalar-Painel-Top-Lanche.bat` no computador da loja e abrir sempre pelo atalho "Top Lanche - Imprime direto" (Chrome com `--kiosk-printing`, perfil próprio em `%USERPROFILE%\PainelTopLanche`). O app instalado pelo Chrome continua mostrando a janela. No celular, só Bluetooth imprime sem janela. **Não testado em impressora física.**
- **O cliente não manda mais o pedido pelo WhatsApp:** envia e cai no acompanhamento. O botão "Enviar pelo WhatsApp" só aparece se o sistema não responder.
- **Saiu para entrega:** no acompanhamento do cliente toca uma buzina de moto, vibra (Android) e mostra o aviso. O cliente toca em "Avisar quando sair para entrega" e deixa a tela aberta. Com a página fechada não chega: isso exige um servidor de notificações. O `sw.js` precisa ficar na mesma pasta do `index.html`.
- **Aceitar pedido** abre o WhatsApp do cliente com a confirmação e o link `?pedido=ID`, que cai no status. O envio é um toque: sem a API paga do WhatsApp não dá para enviar sozinho.
- **Condomínios:** em Dados da loja › Bairros, condomínios e taxas (`locais` com `c:1`). Havendo condomínio cadastrado, o cliente só escolhe da lista.

## Firebase (12/12/2026)
- Testado na loja real: pedido, status, pagamento, motoboy, desconto, loja fechada, item esgotado, preço, foto e exclusão. Pedidos de teste apagados.
- **Regra de exclusão:** em `/lojas/{loja}/pedidos/{pedido}`, `allow delete` era `if false` para todas as lojas. Agora é `if loja == 'toplanche' && ehAdmin(loja)`. Nas outras lojas o botão Excluir continua recusado. A versão anterior está no histórico de Regras do console.
- Os painéis das lojas dividem o login no mesmo navegador (mesmo endereço github.io): entrar em um desconecta o outro.

## Área de entrega no mapa (14/12/2026)
- Igual ao iFood: o mapa é dividido em quadradinhos de 0,001° (≈111 m) e cada um pertence a uma faixa com taxa e tempo. Dados em `area.js` (padrão) e, depois que o dono salvar, em `area` no cardápio salvo (Firebase).
- Faixas copiadas das 5 telas do iFood da loja: 0,5 km R$ 6 (60 min) · 1 km R$ 6 (60) · 1,5 km R$ 7 (80) · 2,5 km R$ 10 (80) · 4 km R$ 12 (90) · "A confirmar" (a combinar).
- Loja: 2X7V+P6 = -2.98569, -60.00694. Escala tirada da grade do iFood (20 px = 1 quadradinho); conferir no mapa do painel se a área bate com a do iFood.
- **Cliente:** escolhe Entrega e Casa/Condomínio → o celular pede a localização → o alfinete cai na casa e a taxa aparece. Sem GPS, escreve rua e número e toca em "Achar meu endereço no mapa". Pode arrastar o alfinete. Fora da área não deixa enviar como entrega. Condomínio também vai pelo mapa (taxa da região).
- **Painel:** Dados da loja › Área de entrega e taxas. 🎁 Entrega grátis (para todos ou a partir de um valor de pedido; o cliente vê "Faltam R$ X para a entrega sair grátis"), botões − R$ 1 / + R$ 1 em todas as faixas, taxa 0 = grátis só naquela faixa. Muda taxa e tempo de cada faixa, pinta quadradinhos (✏️), tira da área (🧽), muda o lugar da loja (🍔) e liga/desliga o mapa.
- Mapa: Leaflet 1.9.4 em `lib/leaflet` (subir a pasta junto) + desenhos do OpenStreetMap. Busca de endereço: Nominatim (OpenStreetMap), grátis, sem chave. Em Manaus o OpenStreetMap tem poucos números de casa: muitas vezes acha só a rua e o cliente arrasta o alfinete.
- O pedido leva o bairro e a faixa em `end.bairro` ("Santa Etelvina · faixa 1,5 km") e o ponto exato em `end.loc` (link do Google Maps para o motoboy).
- A taxa é calculada no celular do cliente: confira o link da localização ao aceitar o pedido.

## Robô do WhatsApp (28/12/2026)
- Trazido do Tempero da Gatuxa e adaptado: tamanhos da pizza em botões, até 2 sabores, taxa pelo mapa (`area.js`).
- Arquivos: `robo.js` (falas e passos), `zap.js` (conversas e ligação com o servidor), `conversas.js` (tela WhatsApp do painel), `comprovante.js`.
- **Ainda não está ligado a um número.** `SERVIDOR` em `zap.js` está vazio; enquanto isso, os botões de WhatsApp do painel funcionam como antes.
- Os botões clicáveis seguem os limites da API oficial da Meta (3 botões de 20 letras, lista de 10 linhas).
- Se mudar as partes do cardápio (`SEC` no `gestao.js`), mudar também `SECOES` no `robo.js`.
