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
- **Bairros e taxas são exemplo:** Grande Vitória R$ 5, São José R$ 8, Zumbi R$ 8, Armando Mendes R$ 10.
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
