<template>
  <div>

    <!-- CABEÇALHO -->
    <header class="header">
      <h1 class="titulo">Minha Loja Virtual</h1>
      <p class="subtitulo">Os melhores produtos pelo melhor preço</p>
    </header>

    <!-- MENU -->
    <nav class="menu">
      <router-link to="/">Produtos</router-link>
      <router-link to="/carrinho">Carrinho ({{ totalItens }})</router-link>
    </nav>

    <!-- CONTEÚDO DAS PÁGINAS -->
    <router-view
      :carrinho="carrinho"
      @add="addToCart"
      @remove="removeItem"
      @increase="increaseQty"
      @decrease="decreaseQty"
      @comprar="comprar"
    />

    <!-- 🔥 RODAPÉ -->
    <footer class="footer">
      <h2>Sobre a Minha Loja Virtual</h2>

      <p>
        A <strong>Minha Loja Virtual</strong> é uma empresa dedicada a oferecer os melhores
        produtos com qualidade, confiança e preço justo. Nosso compromisso é proporcionar
        a melhor experiência de compra possível, sempre com transparência e atenção.
      </p>

      <p><strong>📍 Endereço:</strong> Avenida Central, 500 – Centro, Porto Alegre, RS</p>
      <p><strong>📞 Telefone:</strong> (51) 99999-0000</p>
      <p><strong>📧 Email:</strong> atendimento@minhalojavirtual.com</p>

      <p class="copy">
        © {{ new Date().getFullYear() }} Minha Loja Virtual — Todos os direitos reservados.
      </p>
    </footer>

  </div>
</template>


<script>
export default {
  data() {
    return {
      carrinho: []
    };
  },

  computed: {
    totalItens() {
      return this.carrinho.reduce((t, p) => t + p.quant, 0);
    }
  },

  methods: {
    addToCart(produto) {
      const existe = this.carrinho.find(p => p.id === produto.id);

      if (existe) {
        existe.quant++;
      } else {
        this.carrinho.push({ ...produto, quant: 1 });
      }
    },

    removeItem(id) {
      this.carrinho = this.carrinho.filter(p => p.id !== id);
    },

    increaseQty(id) {
      const item = this.carrinho.find(p => p.id === id);
      item.quant++;
    },

    decreaseQty(id) {
      const item = this.carrinho.find(p => p.id === id);
      if (item.quant > 1) item.quant--;
      else this.removeItem(id);
    },

    comprar() {
      if (this.carrinho.length === 0) {
        alert("O carrinho está vazio!");
        return;
      }

      alert("Compra realizada com sucesso! Obrigado pela preferência! 😊");
      this.carrinho = [];
    }
  }
};
</script>

<style>
body, html, #app {
  margin: 0;
  padding: 0;
  height: 100%;
}

html, body, #app {
  margin: 0;
  padding: 0;
  min-height: 100%;
  height: auto;
  background: #f8f8fa; /* 🔥 mesma cor da página toda */
  color: black;
  font-family: "Arial", sans-serif;
}


/* CABEÇALHO */
.header {
  background: linear-gradient(90deg, #0a0a0a, #1a1a1a);
  color: white;
  text-align: center;
  padding: 25px 0;
  border-bottom: 3px solid green;
  box-shadow: 0px 4px 10px rgba(0,0,0,0.2);
}

.titulo {
  margin: 0;
  font-size: 38px;
  font-weight: bold;
  letter-spacing: 1px;
}

.subtitulo {
  margin: 5px 0 0 0;
  font-size: 16px;
  opacity: 0.8;
}

/* NAVBAR */
.menu {
  display: flex;
  justify-content: center; 
  gap: 40px;
  padding: 18px 0;
  font-size: 22px;
  border-bottom: 1px solid #ccc;
  background: white;
}


.menu a {
  color: green;
  text-decoration: none;
  font-weight: bold;
  transition: 0.2s;
}

.menu a:hover {
  color: #ff5555;
  transform: scale(1.05);
}


router-view {
  display: flex;
  justify-content: center;
  width: 100%;
}


/* ====== RODAPÉ ====== */
.footer {
  margin-top: 40px;
  padding: 40px;
  background: #111;
  color: #ddd;
  text-align: center;
  border-top: 3px solid green;
  box-shadow: 0px -3px 10px rgba(0,0,0,0.2);
}

.footer h2 {
  font-size: 26px;
  margin-bottom: 15px;
  color: #00ff66;
}

.footer p {
  font-size: 16px;
  max-width: 700px;
  margin: 10px auto;
  line-height: 1.6;
}

.copy {
  margin-top: 20px;
  font-size: 14px;
  opacity: 0.7;
}


</style>
