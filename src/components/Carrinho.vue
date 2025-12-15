<template>
  <div class="box">
    <h2>Itens no carrinho</h2>

    <div v-if="itens.length === 0">
      O carrinho está vazio.
    </div>

    <ul v-else class="lista-carrinho">
      <li v-for="(item, i) in itens" :key="i" class="item-carrinho">
        <img :src="item.imagem" class="img-carrinho" />

        <div class="info">
          <strong>{{ item.nome }}</strong>
          <p class="preco">R$ {{ item.preco.toFixed(2) }}</p>

          <div class="quant">
            <button @click="$emit('decrease', item.id)">−</button>
            <span>{{ item.quant }}</span>
            <button @click="$emit('increase', item.id)">+</button>
          </div>

          <button class="remover" @click="$emit('remove', item.id)">
            Remover
          </button>
        </div>
      </li>
    </ul>

    <!-- TOTAL -->
    <p v-if="itens.length > 0" class="total">
      Total: <strong>R$ {{ total.toFixed(2) }}</strong>
    </p>

    <!-- 🔥 OPÇÃO DE PARCELAMENTO -->
    <div v-if="itens.length > 0" class="parcelamento-box">
      <label>Parcelar em:</label>

      <select v-model="parcelasEscolhidas">
        <option 
          v-for="n in maxParcelas" 
          :key="n" 
          :value="n"
        >{{ n }}x</option>
      </select>

      <p class="parcelamento-total">
        {{ parcelasEscolhidas }}x de 
        <strong>R$ {{ valorParcela.toFixed(2) }}</strong> sem juros
      </p>
    </div>

    <button
      v-if="itens.length > 0"
      class="btn-comprar"
      @click="$emit('comprar')"
    >
      Finalizar Compra
    </button>
  </div>
</template>

<script>
export default {
  props: ["itens"],

  data() {
    return {
      parcelasEscolhidas: 1
    };
  },

  computed: {
    total() {
      return this.itens.reduce((soma, item) => soma + item.preco * item.quant, 0);
    },

    // 🔥 Regras de limite de parcelas
    maxParcelas() {
      if (this.total < 100) {
        return 3; // só 3x
      } else if (this.total < 500) {
        return 10; // até 10x
      } else {
        return 12; // até 12x
      }
    },

    valorParcela() {
      return this.total / this.parcelasEscolhidas;
    }
  }
};
</script>

<style>
.box {
  background: rgba(255, 255, 255, 0.90);
  padding: 25px;
  width: 480px;
  border-radius: 15px;
  margin-left: 40px;
  box-shadow: 0px 4px 12px rgba(0,0,0,0.20);
  color: black;
}

.lista-carrinho {
  list-style: none;
  padding: 0;
  margin: 0;
}

.item-carrinho {
  display: flex;
  gap: 15px;
  background: white;
  padding: 12px;
  border-radius: 12px;
  margin-bottom: 12px;
  border: 1px solid #ddd;
}

.img-carrinho {
  width: 90px;
  height: 90px;
  object-fit: cover;
  border-radius: 12px;
  border: 1px solid #ccc;
}

.info {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.preco {
  font-weight: bold;
}

.quant {
  display: flex;
  align-items: center;
  gap: 12px;
}

.quant button {
  width: 30px;
  height: 30px;
  background: #6a11cb;
  border: none;
  color: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 18px;
}

.remover {
  margin-top: 5px;
  background: #ff4b4b;
  color: white;
  border: none;
  padding: 6px 10px;
  border-radius: 8px;
  cursor: pointer;
}

.total {
  margin-top: 20px;
  font-size: 20px;
  font-weight: bold;
}

.parcelamento-box {
  margin-top: 15px;
}

.parcelamento-box label {
  font-weight: bold;
}

.parcelamento-box select {
  margin-left: 10px;
  padding: 5px;
  border-radius: 6px;
  border: 1px solid #666;
}

.parcelamento-total {
  margin-top: 10px;
  font-size: 16px;
  color: green;
}

.btn-comprar {
  margin-top: 25px;
  background: #4CAF50;
  color: white;
  border: none;
  padding: 14px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 20px;
  width: 100%;
}
</style>
