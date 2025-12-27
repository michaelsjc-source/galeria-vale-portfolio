# 🎨 Galeria Vale - Portfólio de Arte

## 📋 Sobre o Projeto

Site profissional de portfólio para exibir quadros pintados à mão, com galeria de obras, informações de preço e técnica, biografia da artista e informações de contato.

---

## 🌐 Acesso ao Site

### URL Temporária de Desenvolvimento
```
https://5173-isowgc8r567urzfjptwds-9444b968.us2.manus.computer
```

**⚠️ IMPORTANTE:** Esta URL é temporária e funciona apenas enquanto o servidor de desenvolvimento estiver rodando. Para ter um site permanente, siga as instruções de publicação abaixo.

### 📱 QR Code para Acesso Rápido

Um QR Code foi gerado e está salvo em: `galeria_vale_qrcode.png`

Você pode:
- Imprimir o QR Code em cartões de visita
- Compartilhar em redes sociais
- Usar em materiais de divulgação
- Colocar em exposições

**Nota:** Após publicar o site com domínio permanente, você precisará gerar um novo QR Code com a URL final.

---

## 🎯 Funcionalidades do Site

### ✅ Implementadas

1. **Página Inicial (Home)**
   - Hero section com título e descrição
   - Botão de call-to-action para galeria
   - Design responsivo e profissional

2. **Galeria de Obras**
   - 8 quadros com fotos reais
   - Informações de cada obra:
     - Título
     - Técnica utilizada
     - Dimensões
     - Preço
   - Modal para visualização ampliada
   - Grid responsivo (1, 2 ou 3 colunas)

3. **Sobre a Artista**
   - Biografia completa
   - Foto da artista
   - Descrição do trabalho e técnicas

4. **Contato**
   - Email: psicafontana@outlook.com
   - Instagram: @Amanda_galeriavale
   - WhatsApp: (a ser adicionado)
   - Localização: São Paulo, Brasil
   - Horário de atendimento

5. **Design Profissional**
   - Paleta de cores elegante
   - Tipografia profissional
   - Animações suaves
   - Totalmente responsivo (mobile, tablet, desktop)
   - Navegação sticky

---

## 📂 Estrutura do Projeto

```
art_gallery_portfolio/
├── public/                    # Imagens das obras
│   ├── artwork1.jpeg         # Retrato Contemporâneo
│   ├── artwork2.jpeg         # Calmaria (tartaruga)
│   ├── artwork3.jpeg         # Felicidade (beija-flor)
│   ├── artwork4.jpeg         # Arara Vermelha
│   ├── artwork5.jpeg         # Momento
│   ├── artwork6.jpeg         # Dama
│   ├── artwork7.jpeg         # Autocuidado
│   ├── artwork8.jpeg         # Par Perfeito
│   └── artist.jpeg           # Foto da artista
├── src/
│   ├── components/           # Componentes React
│   │   ├── Header.jsx       # Navegação
│   │   ├── Hero.jsx         # Seção hero
│   │   ├── Gallery.jsx      # Galeria de obras
│   │   ├── ArtworkCard.jsx  # Card de obra
│   │   ├── ArtworkModal.jsx # Modal de visualização
│   │   ├── About.jsx        # Sobre a artista
│   │   ├── Contact.jsx      # Contato
│   │   └── Footer.jsx       # Rodapé
│   ├── data/
│   │   └── artworks.js      # Dados das obras
│   ├── App.jsx              # Componente principal
│   ├── main.jsx             # Ponto de entrada
│   └── index.css            # Estilos globais
├── package.json              # Dependências
├── vite.config.js           # Configuração Vite
└── tailwind.config.js       # Configuração Tailwind
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou pnpm

### Passos

1. **Navegar até o diretório do projeto:**
```bash
cd /home/ubuntu/art_gallery_portfolio
```

2. **Instalar dependências (se necessário):**
```bash
pnpm install
```

3. **Iniciar servidor de desenvolvimento:**
```bash
pnpm dev
```

4. **Acessar no navegador:**
```
http://localhost:5173
```

---

## 📦 Como Publicar o Site

### Opção 1: Vercel (Recomendado - Gratuito)

1. **Criar conta no Vercel:**
   - Acesse: https://vercel.com
   - Faça login com GitHub, GitLab ou email

2. **Fazer upload do projeto:**
   - Clique em "Add New Project"
   - Selecione "Import Git Repository" ou faça upload manual
   - Vercel detectará automaticamente que é um projeto Vite

3. **Configurar e fazer deploy:**
   - Build Command: `pnpm build` ou `npm run build`
   - Output Directory: `dist`
   - Clique em "Deploy"

4. **Obter URL permanente:**
   - Vercel fornecerá uma URL como: `galeria-vale.vercel.app`
   - Você pode configurar um domínio personalizado depois

### Opção 2: Netlify (Gratuito)

1. **Criar conta no Netlify:**
   - Acesse: https://netlify.com
   - Faça login

2. **Fazer deploy:**
   - Arraste a pasta `dist` (após rodar `pnpm build`) para o Netlify
   - Ou conecte com GitHub/GitLab

3. **Configurações:**
   - Build command: `pnpm build`
   - Publish directory: `dist`

### Opção 3: GitHub Pages (Gratuito)

1. **Criar repositório no GitHub**
2. **Fazer push do código**
3. **Configurar GitHub Pages nas configurações do repositório**
4. **Adicionar script de deploy no `package.json`**

---

## 🌐 Como Configurar Domínio Personalizado

### Passo 1: Registrar um Domínio

Plataformas recomendadas:
- **Registro.br** (para domínios .br) - https://registro.br
- **Namecheap** - https://namecheap.com
- **GoDaddy** - https://godaddy.com

Sugestões de domínio:
- `galeriavale.com.br`
- `galeriavale.art`
- `amandagaleriavale.com`

### Passo 2: Conectar ao Serviço de Hospedagem

**No Vercel:**
1. Vá em Settings > Domains
2. Adicione seu domínio personalizado
3. Configure os registros DNS conforme instruções

**No Netlify:**
1. Vá em Domain Settings
2. Adicione custom domain
3. Atualize os nameservers ou registros DNS

### Passo 3: Gerar Novo QR Code

Após ter o domínio final, gere um novo QR Code com a URL permanente:
- Acesse: https://www.qrcode-monkey.com/pt/
- Insira a URL final do seu site
- Baixe e use em materiais de divulgação

---

## ✏️ Como Atualizar Informações

### Adicionar WhatsApp

1. Abra o arquivo: `src/components/Contact.jsx`
2. Localize a seção do WhatsApp
3. Substitua `(Em breve)` pelo seu número:
```jsx
<a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 transition">
  (11) 99999-9999
</a>
```

### Adicionar/Remover Obras

1. Abra o arquivo: `src/data/artworks.js`
2. Adicione uma nova obra no array:
```javascript
{
  id: 9,
  title: "Nome da Obra",
  technique: "Técnica utilizada",
  dimensions: "Dimensões",
  price: "R$ 0,00",
  image: "/nova-obra.jpeg",
  status: "available" // ou "sold"
}
```
3. Adicione a imagem em `public/nova-obra.jpeg`

### Atualizar Biografia

1. Abra o arquivo: `src/components/About.jsx`
2. Edite o texto da biografia
3. Substitua a foto se necessário

### Alterar Cores do Site

1. Abra o arquivo: `src/index.css`
2. Modifique as cores no início do arquivo
3. Salve e o site será atualizado automaticamente

---

## 📱 Redes Sociais e Marketing

### Dicas para Divulgação

1. **Instagram (@Amanda_galeriavale)**
   - Poste fotos das obras regularmente
   - Use hashtags: #arte #quadros #pinturaàmão #galeriavale
   - Compartilhe o link do site na bio
   - Faça stories mostrando o processo de criação

2. **WhatsApp Business**
   - Configure catálogo de produtos
   - Adicione link do site no status
   - Compartilhe QR Code com clientes

3. **Facebook**
   - Crie uma página para a Galeria Vale
   - Compartilhe o link do site
   - Faça posts com as obras

4. **Pinterest**
   - Crie boards com suas obras
   - Adicione links para o site

### Materiais de Divulgação

- **Cartão de Visita:** Inclua o QR Code
- **Flyers:** Para exposições e eventos
- **Banner:** Para feiras de arte
- **Assinatura de Email:** Adicione link do site

---

## 🔧 Manutenção e Suporte

### Problemas Comuns

**Site não carrega:**
- Verifique se o servidor está rodando
- Limpe o cache do navegador
- Verifique a conexão com internet

**Imagens não aparecem:**
- Verifique se as imagens estão na pasta `public/`
- Confirme que os nomes dos arquivos estão corretos
- Verifique o caminho no arquivo `artworks.js`

**Mudanças não aparecem:**
- Salve todos os arquivos
- Recarregue a página (Ctrl + F5)
- Reinicie o servidor de desenvolvimento

### Atualizações Futuras

Funcionalidades que podem ser adicionadas:
- [ ] Sistema de carrinho de compras
- [ ] Integração com pagamento online
- [ ] Blog/notícias sobre arte
- [ ] Galeria de clientes/depoimentos
- [ ] Newsletter por email
- [ ] Área administrativa para gerenciar obras
- [ ] Múltiplos idiomas (português/inglês)
- [ ] Integração com redes sociais (feed do Instagram)

---

## 📞 Informações de Contato

**Artista:** Amanda  
**Email:** psicafontana@outlook.com  
**Instagram:** @Amanda_galeriavale  
**Localização:** São Paulo, Brasil

---

## 📄 Licença

Este site foi desenvolvido exclusivamente para Galeria Vale.  
Todos os direitos das obras de arte pertencem à artista.

---

## 🎉 Próximos Passos

1. ✅ Site desenvolvido e funcionando
2. ⏳ Adicionar número de WhatsApp
3. ⏳ Escolher e registrar domínio personalizado
4. ⏳ Publicar site em plataforma de hospedagem
5. ⏳ Gerar novo QR Code com URL final
6. ⏳ Imprimir materiais de divulgação
7. ⏳ Divulgar nas redes sociais

---

**Desenvolvido com ❤️ por Manus AI**  
Data: Dezembro 2025
