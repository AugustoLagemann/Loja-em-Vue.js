<template>
  <div class="card">
    <img :src="produto.imagem" class="img" />

    <h3>{{ produto.nome }}</h3>
    <p>{{ produto.descricao }}</p>

    <!-- PREÇO -->
    <p class="preco">R$ {{ produto.preco.toFixed(2) }}</p>

    <!-- PARCELAMENTO DINÂMICO -->
    <p class="parcelamento">
      {{ textoParcelamento(produto.preco) }}
    </p>

    <button @click="$emit('add')">Adicionar ao carrinho</button>
  </div>
</template>

<script>
export default {
  props: ["produto"],

  methods: {
    textoParcelamento(preco) {
      let parcelas = 1;

      if (preco < 100) {
        parcelas = 3;
      } else if (preco < 500) {
        parcelas = 10;
      } else {
        parcelas = 12;
      }

      const valor = preco / parcelas;
      return `ou ${parcelas}x de R$ ${valor.toFixed(2)} sem juros`;
    }
  }
};
</script>

<style>
.card {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 15px;
  box-shadow: 0px 4px 12px rgba(0,0,0,0.2);
  padding: 15px;
  width: 240px;
  text-align: center;
  transition: 0.3s;
}

.card:hover {
  transform: translateY(-5px);
}

.img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 10px;
}

.preco {
  font-weight: bold;
  margin-bottom: 8px;
}

.parcelamento {
  color: green;
  font-size: 14px;
  margin-top: 4px;
  margin-bottom: 10px;
}

button {
  margin-top: 10px;
  padding: 8px 12px;
  border-radius: 8px;
  border: none;
  background-color: #6a11cb;
  color: white;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  background-color: #4facfe;
}
</style>
