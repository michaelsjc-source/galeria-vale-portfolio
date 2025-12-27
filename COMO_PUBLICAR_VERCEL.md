# 🚀 Como Publicar seu Site no Vercel - Passo a Passo

## ✅ Seu projeto está pronto para publicação!

O build de produção foi testado e está funcionando perfeitamente.

---

## 📋 Método 1: Upload Direto (Mais Fácil)

### Passo 1: Baixar o Projeto

Você já tem o arquivo `galeria_vale_site.zip` (7.5 MB) que eu criei.

**Extraia o arquivo ZIP** no seu computador para ter a pasta `art_gallery_portfolio`.

---

### Passo 2: Criar Conta no Vercel

1. Acesse: **https://vercel.com**
2. Clique em **"Sign Up"** (Cadastrar)
3. Escolha uma opção:
   - **GitHub** (recomendado)
   - **GitLab**
   - **Email**
4. Complete o cadastro (é gratuito!)

---

### Passo 3: Fazer Upload do Projeto

1. Após fazer login, você verá o **Dashboard do Vercel**
2. Clique no botão **"Add New..."** (no canto superior direito)
3. Selecione **"Project"**
4. Na tela que abrir, clique em **"Browse"** ou arraste a pasta do projeto
5. **IMPORTANTE:** Arraste a pasta `art_gallery_portfolio` inteira (não o ZIP)

---

### Passo 4: Configurar o Projeto

O Vercel detectará automaticamente que é um projeto Vite. Você verá:

**Framework Preset:** Vite  
**Build Command:** `pnpm build` ou `npm run build`  
**Output Directory:** `dist`  
**Install Command:** `pnpm install` ou `npm install`

✅ **Deixe tudo como está!** O Vercel já configurou automaticamente.

---

### Passo 5: Fazer Deploy

1. Clique no botão **"Deploy"** (azul, grande)
2. Aguarde 2-3 minutos enquanto o Vercel:
   - Instala as dependências
   - Faz o build do projeto
   - Publica o site

3. Quando terminar, você verá: **"Congratulations! 🎉"**

---

### Passo 6: Acessar seu Site

O Vercel criará uma URL automática como:

```
https://art-gallery-portfolio-abc123.vercel.app
```

**Este é seu site permanente!** Ele estará online 24/7 e funcionará para sempre (gratuitamente).

---

## 🌐 Método 2: Usando GitHub (Recomendado para Atualizações)

Se você quiser poder atualizar o site facilmente no futuro:

### Passo 1: Criar Repositório no GitHub

1. Acesse: **https://github.com**
2. Faça login ou crie uma conta
3. Clique em **"New repository"** (verde)
4. Nome: `galeria-vale-portfolio`
5. Deixe como **"Public"**
6. Clique em **"Create repository"**

### Passo 2: Fazer Upload do Código

Na página do repositório criado, você verá instruções. A forma mais fácil:

1. Clique em **"uploading an existing file"**
2. Arraste todos os arquivos da pasta `art_gallery_portfolio`
3. **NÃO** faça upload da pasta `node_modules`
4. Clique em **"Commit changes"**

### Passo 3: Conectar com Vercel

1. Acesse: **https://vercel.com**
2. Faça login
3. Clique em **"Add New..." → "Project"**
4. Clique em **"Import Git Repository"**
5. Selecione seu repositório `galeria-vale-portfolio`
6. Clique em **"Deploy"**

**Vantagem:** Sempre que você atualizar o código no GitHub, o Vercel atualizará o site automaticamente!

---

## 🎯 Depois de Publicar

### 1. Testar o Site

Acesse a URL que o Vercel criou e teste:
- ✅ Todas as imagens aparecem?
- ✅ A navegação funciona?
- ✅ Os links de contato funcionam?
- ✅ Funciona no celular?

### 2. Personalizar o Domínio (Opcional)

O Vercel dá um domínio automático, mas você pode personalizar:

**Opção A - Subdomínio Vercel (Gratuito):**
1. No Dashboard do Vercel, vá em **"Settings"**
2. Clique em **"Domains"**
3. Adicione: `galeriavale.vercel.app`
4. Salve

**Opção B - Domínio Próprio:**
1. Registre um domínio em:
   - **Registro.br** (para .com.br) - R$ 40/ano
   - **Namecheap** (para .com, .art) - $10-15/ano
2. No Vercel, vá em **"Settings" → "Domains"**
3. Adicione seu domínio: `galeriavale.com.br`
4. Siga as instruções para configurar os DNS

### 3. Gerar Novo QR Code

Agora que você tem uma URL permanente:

1. Acesse: **https://www.qrcode-monkey.com/pt/**
2. Cole a URL final do seu site (ex: `galeriavale.vercel.app`)
3. Personalize as cores se quiser
4. Clique em **"Criar QR Code"**
5. Baixe em **alta resolução** (PNG)
6. Use em:
   - Cartões de visita
   - Materiais impressos
   - Instagram Stories
   - WhatsApp Status

---

## 🔄 Como Atualizar o Site Depois

### Se usou Upload Direto:
1. Faça as mudanças nos arquivos localmente
2. Rode `pnpm build` para gerar nova versão
3. No Vercel Dashboard, vá em **"Deployments"**
4. Clique em **"Redeploy"** ou faça novo upload

### Se usou GitHub:
1. Faça as mudanças nos arquivos
2. Faça commit no GitHub
3. O Vercel atualiza automaticamente! ✨

---

## ❓ Problemas Comuns

### "Build Failed" (Falha no Build)

**Solução:**
1. Verifique se enviou o arquivo `package.json`
2. Verifique se a pasta `src` está completa
3. Tente mudar o comando de build para: `npm run build`

### Imagens não aparecem

**Solução:**
1. Verifique se a pasta `public/images` foi enviada
2. Confirme que os caminhos em `artworks.js` estão corretos
3. Imagens devem começar com `/images/` (com a barra)

### Site muito lento

**Solução:**
1. Otimize as imagens (reduza o tamanho)
2. Use ferramentas como: **TinyPNG** ou **Squoosh**
3. Recomendado: máximo 500KB por imagem

---

## 💰 Custos

### Vercel (Hospedagem):
- ✅ **100% GRATUITO** para sites pessoais
- ✅ Largura de banda ilimitada
- ✅ SSL/HTTPS automático
- ✅ Sem limite de visitantes

### Domínio Personalizado (Opcional):
- 💰 **Registro.br** (.com.br): ~R$ 40/ano
- 💰 **Namecheap** (.com): ~$10-15/ano
- 💰 **Namecheap** (.art): ~$15-20/ano

---

## 📞 Precisa de Ajuda?

Se tiver alguma dúvida durante o processo:

1. **Documentação do Vercel:** https://vercel.com/docs
2. **Suporte do Vercel:** https://vercel.com/support
3. **Vídeos no YouTube:** Busque por "como publicar site no Vercel"

---

## ✅ Checklist Final

Antes de divulgar seu site:

- [ ] Site publicado no Vercel
- [ ] Testado em celular e desktop
- [ ] Todas as imagens carregando
- [ ] Links de contato funcionando
- [ ] WhatsApp adicionado (se quiser)
- [ ] QR Code gerado com URL final
- [ ] Domínio personalizado configurado (opcional)
- [ ] QR Code impresso em materiais
- [ ] Link compartilhado nas redes sociais

---

## 🎉 Parabéns!

Seu site estará online e acessível para o mundo todo!

Agora é só divulgar:
- 📱 Instagram: Coloque o link na bio
- 💬 WhatsApp: Compartilhe com clientes
- 📧 Email: Adicione na assinatura
- 🎨 Materiais: Imprima o QR Code

**Boa sorte com suas vendas! 🚀🎨**
