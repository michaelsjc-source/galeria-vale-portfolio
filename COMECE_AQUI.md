# 🎨 Galeria Vale - Guia Rápido

## 🎉 Seu site está pronto!

Parabéns! Seu portfólio de arte está completo e funcionando.

---

## 📱 Acesse seu site agora

**URL Temporária:**
```
https://5173-isowgc8r567urzfjptwds-9444b968.us2.manus.computer
```

⚠️ **IMPORTANTE:** Esta URL é temporária. Para ter um site permanente, siga os passos abaixo.

---

## 🚀 Próximos Passos (Recomendado)

### 1️⃣ Adicionar WhatsApp (Opcional)

Abra o arquivo `src/components/Contact.jsx` e substitua `(Em breve)` pelo seu número:

```jsx
<a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer">
  (11) 99999-9999
</a>
```

### 2️⃣ Publicar o Site (GRÁTIS)

**Opção A - Vercel (Mais Fácil):**
1. Acesse: https://vercel.com
2. Faça login
3. Clique em "Add New Project"
4. Faça upload da pasta do projeto
5. Clique em "Deploy"
6. Pronto! Você terá uma URL como: `galeriavale.vercel.app`

**Opção B - Netlify:**
1. Acesse: https://netlify.com
2. Faça login
3. Arraste a pasta `dist` (depois de rodar `pnpm build`)
4. Pronto!

### 3️⃣ Registrar Domínio Personalizado (Opcional)

Se quiser um domínio próprio como `galeriavale.com.br`:

1. Registre em: https://registro.br (domínios .br)
2. Ou: https://namecheap.com (domínios internacionais)
3. Conecte o domínio no Vercel/Netlify (nas configurações)

### 4️⃣ Gerar Novo QR Code

Após publicar com URL permanente:
1. Acesse: https://www.qrcode-monkey.com/pt/
2. Cole a URL final do seu site
3. Clique em "Criar QR Code"
4. Baixe em alta resolução
5. Use em cartões, materiais de divulgação, etc.

---

## 📂 Arquivos Importantes

- **`INSTRUCOES.md`** - Documentação completa e detalhada
- **`galeria_vale_qrcode.png`** - QR Code atual (temporário)
- **`src/data/artworks.js`** - Editar obras, preços, adicionar novas
- **`src/components/Contact.jsx`** - Adicionar WhatsApp

---

## ✏️ Como Editar

### Adicionar uma nova obra:

1. Coloque a foto em `public/images/nova-obra.jpeg`
2. Abra `src/data/artworks.js`
3. Adicione:
```javascript
{
  id: 9,
  title: "Nome da Obra",
  technique: "Óleo sobre tela",
  dimensions: "100x80 cm",
  price: "R$ 1.000,00",
  image: "/images/nova-obra.jpeg",
  status: "available"
}
```

### Mudar preço de uma obra:

1. Abra `src/data/artworks.js`
2. Encontre a obra pelo `id`
3. Altere o campo `price`
4. Salve o arquivo

### Marcar obra como vendida:

1. Abra `src/data/artworks.js`
2. Encontre a obra
3. Mude `status: "available"` para `status: "sold"`

---

## 📞 Suas Informações de Contato

✅ **Email:** psicafontana@outlook.com  
✅ **Instagram:** @Amanda_galeriavale  
⏳ **WhatsApp:** (Adicionar depois)  
✅ **Localização:** São Paulo, Brasil

---

## 🎯 O Que Está Incluído

✅ 8 obras com fotos reais  
✅ Preços e informações de cada quadro  
✅ Biografia da artista  
✅ Página de contato  
✅ Design profissional e responsivo  
✅ Funciona em celular, tablet e desktop  
✅ QR Code para compartilhamento  
✅ Pronto para publicar

---

## 💡 Dicas de Divulgação

1. **Instagram:** Poste suas obras e coloque o link do site na bio
2. **WhatsApp Status:** Compartilhe o QR Code
3. **Cartão de Visita:** Imprima com o QR Code
4. **Facebook:** Crie uma página e compartilhe o link
5. **Pinterest:** Crie um board com suas obras

---

## ❓ Precisa de Ajuda?

Leia a documentação completa em **`INSTRUCOES.md`** para:
- Instruções detalhadas de publicação
- Como configurar domínio personalizado
- Solução de problemas comuns
- Ideias de funcionalidades futuras

---

## 🎨 Suas Obras no Site

1. **Retrato Contemporâneo** - R$ 1.500,00
2. **Calmaria** (Tartaruga) - R$ 1.200,00
3. **Felicidade** (Beija-flor) - R$ 290,00
4. **Arara Vermelha** - R$ 350,00
5. **Momento** - R$ 920,00
6. **Dama** - R$ 350,00
7. **Autocuidado** - R$ 390,00
8. **Par Perfeito** - R$ 750,00 cada / R$ 1.200,00 as duas

---

**🎉 Parabéns pelo seu novo site profissional!**

Agora é só publicar e começar a divulgar suas obras! 🚀
