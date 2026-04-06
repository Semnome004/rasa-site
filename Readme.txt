R.A.S.A. — CHECKOUT LOCAL CORRIGIDO

O QUE FOI CORRIGIDO
- backend criado na pasta /server
- rota /api/health criada
- checkout local SEM back_urls e SEM auto_return
- botão "Finalizar compra" integrado ao carrinho existente
- páginas sucesso/erro/pendente adicionadas para uso futuro quando publicar o site

COMO RODAR
1) Abra o front-end com Live Server em:
   http://127.0.0.1:5500

2) No terminal, dentro da pasta server, rode:
   npm.cmd install
   npm.cmd start

3) Teste o backend em:
   http://localhost:3000/api/health

4) No site:
   - adicione itens ao carrinho
   - clique em Finalizar compra

OBSERVAÇÃO
Como você ainda está rodando localmente, o checkout foi ajustado para NÃO usar back_urls nem auto_return.
Quando hospedar, podemos reativar esse retorno para sucesso/erro/pendente.


ATUALIZAÇÕES APLICADAS
- setas laterais na galeria do produto
- slider de 3 banners no topo
- urgência/escassez no carrinho
- botão de compra com copy mais forte

ARQUIVOS DE BANNER
- assets/banner-drop.png
- assets/banner2.png
- assets/banner3.png
