# 🛒 Minha Loja Virtual — Projeto em Vue.js

Este projeto é uma aplicação web desenvolvida em **Vue.js 3 + Vite**, representando uma loja virtual moderna, com listagem de produtos, carrinho de compras, parcelamento dinâmico e interface estilizada.  

O objetivo foi criar uma experiência de compra simples, bonita e funcional, simulando o funcionamento de um e-commerce real.

---

## 🚀 Tecnologias Utilizadas

- **Vue.js 3**
- **Vite**
- **JavaScript (ES6+)**
- **HTML5 e CSS3**
- **Router (vue-router)**
- **Componente Single File Components (.vue)**

---

## 🛍️ Funcionalidades Principais

### ✔ Listagem de Produtos  
Os produtos são exibidos com:
- Imagem
- Nome
- Descrição
- Preço à vista
- Parcelamento automático baseado no valor

### ✔ Carrinho de Compras Completo  
Possui:
- Adicionar produto
- Remover produto
- Aumentar quantidade
- Diminuir quantidade
- Total atualizado em tempo real

### ✔ Parcelamento Dinâmico Inteligente  
Regras aplicadas:

| Preço Total | Parcelamento Máximo |
|-------------|---------------------|
| abaixo de R$ 100 | até **3x sem juros** |
| entre R$ 100 e R$ 499,99 | até **10x sem juros** |
| a partir de R$ 500 | até **12x sem juros** |

O cliente também pode **escolher em quantas vezes deseja parcelar**, e o valor por parcela é calculado automaticamente.

### ✔ Layout Estilizado  
- Cabeçalho moderno
- Navbar centralizada
- Cards com sombra e hover animado
- Footer profissional com informações da loja

---

## 🏗️ Estrutura do Projeto

```
src/
 ├── assets/
 │    └── produtos/   # imagens dos produtos
 │
 ├── components/
 │    ├── ProdutoCard.vue
 │    └── Carrinho.vue
 │
 ├── views/
 │    ├── ProdutosPage.vue
 │    └── CarrinhoPage.vue
 │
 ├── router/
 │    └── index.js
 │
 ├── App.vue
 └── main.js
```


---

## 📦 Como Executar o Projeto

### 🔧 1. Instale as dependências

npm install


### ▶ 2. Execute o servidor de desenvolvimento

npm run dev


O projeto abrirá em:

http://localhost:5173


---

## 🖼️ Imagens da Aplicação  


- Página de produtos  
- Carrinho de compras  
- Parcelamento dinâmico  
- Layout completo  

---

## 🏪 Informações da Loja (Fictícia)

**Minha Loja Virtual**  
📍 Avenida Central, 500 — Porto Alegre, RS  
📞 (51) 99999-0000  
📧 atendimento@minhalojavirtual.com  

---

## 👨‍💻 Desenvolvedor

Projeto desenvolvido por **Augusto Henrique Lagemann**  
Estudo de desenvolvimento front-end utilizando Vue.js  

---

## 📄 Licença

Este projeto é livre para uso acadêmico e educacional.

