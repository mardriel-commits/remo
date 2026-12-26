# Remo Cocina del Mar · Cardápio virtual

Cardápio com carrinho, pedido pelo WhatsApp e pagamento online pelo Mercado Pago (Pix e cartão).

## Como funciona o pagamento

| Situação | O que acontece |
|---|---|
| Pedido para **agora**, dentro do horário, com frete conhecido (ou retirada) | Cliente paga no Mercado Pago (Pix ou cartão), volta ao site, o site confirma o pagamento com o Mercado Pago e libera o botão do WhatsApp com **"PAGO ✅ · ID do pagamento"** na mensagem. |
| **Encomenda agendada** | Sem pagamento antecipado. Vai pelo WhatsApp, a loja confirma e depois cobra. |
| Bairro **"Outros bairros"** (frete a consultar) | Sem pagamento antecipado. Vai pelo WhatsApp para a loja informar o frete. |
| Servidor de pagamento fora do ar ou sem chave | O site volta sozinho ao fluxo antigo (pagar depois, pelo WhatsApp). |

O total é **recalculado no servidor** a partir de `public/menu-data.js`, então ninguém consegue mudar o preço no navegador.
Na loja, confira sempre o pagamento no app do Mercado Pago pelo ID que vem na mensagem.

## Estrutura

```
public/index.html        página do cardápio
public/menu-data.js      preços, tamanhos, bairros e fretes (edite aqui)
public/img/              fotos
netlify/functions/       create-payment.js e check-payment.js (servidor)
netlify/lib/pedido.js    cálculo do pedido no servidor
netlify.toml             configuração do Netlify
```

## Publicar (GitHub + Netlify)

### 1. Subir para o GitHub
1. Crie uma conta em github.com (se ainda não tiver).
2. Clique em **New repository**, dê o nome `remo-cardapio`, deixe **Private** e crie.
3. Na página do repositório vazio, clique em **uploading an existing file**.
4. Arraste **o conteúdo** desta pasta (as pastas `public`, `netlify` e os arquivos `netlify.toml`, `package.json`, `README.md`, `.gitignore`) e clique em **Commit changes**.
   - Arraste as pastas, não o zip. O GitHub mantém as subpastas.

### 2. Ligar o Netlify ao GitHub
1. No Netlify: **Add new project → Import an existing project → GitHub**, autorize e escolha `remo-cardapio`.
2. Nas configurações de build, deixe **Build command vazio**. O resto já vem do `netlify.toml` (publish = `public`).
3. Clique em **Deploy**.
4. Em **Project configuration → Change project name**, use o nome que quiser (ex.: `remo-cocinadelmar`).
   Se esse nome estiver com o site antigo do Netlify Drop, apague o projeto antigo antes.

### 3. Pegar a chave do Mercado Pago
1. Entre em **mercadopago.com.br/developers** com a conta da loja.
2. **Suas integrações → Criar aplicação**, escolha pagamentos online / **Checkout Pro**.
3. Em **Credenciais**, copie o **Access Token**.
   - Para testar sem dinheiro de verdade, use primeiro as **credenciais de teste** (começam com `TEST-`).
   - Para valer, use as **credenciais de produção** (começam com `APP_USR-`).
4. Confira se a **chave Pix** está cadastrada na conta do Mercado Pago, senão o Pix não aparece no checkout.

> Nunca mande o Access Token por chat, e-mail ou WhatsApp. Ele só deve ser colado no Netlify.

### 4. Colocar a chave no Netlify
1. No projeto do Netlify: **Project configuration → Environment variables → Add a variable**.
2. Key: `MP_ACCESS_TOKEN` · Value: o Access Token copiado.
3. Vá em **Deploys → Trigger deploy → Deploy project** para aplicar.

### 5. Testar
1. Abra o site, monte um pedido para agora (dentro do horário) e toque em **Pagar**.
2. Com credenciais de teste, pague com os cartões de teste do Mercado Pago (veja na documentação deles).
3. Ao voltar ao site, deve aparecer **Pagamento aprovado** e o botão do WhatsApp.
4. Depois troque o `MP_ACCESS_TOKEN` pela credencial de produção e faça um novo deploy.

## Atualizar o cardápio depois
- **Preço, prato, bairro ou frete:** edite `public/menu-data.js` no próprio GitHub (ícone de lápis) e clique em **Commit changes**. O Netlify publica sozinho em cerca de 1 minuto.
- **Foto nova:** suba o arquivo em `public/img/` com o mesmo nome do `id` do prato (ex.: `remo.webp`).
