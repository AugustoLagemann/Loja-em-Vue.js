<template>
  <div class="container">

    <!-- 🔍 FILTROS -->
    <div class="filtros">
      <input type="text" v-model="filtroNome" placeholder="Buscar por nome..." />

      <input type="number" v-model.number="filtroMin" placeholder="Preço mínimo" min="0" />

      <input type="number" v-model.number="filtroMax" placeholder="Preço máximo" min="0" />
    </div>

    <!-- LISTA FILTRADA -->
    <div class="lista">
      <ProdutoCard v-for="p in produtosFiltrados" :key="p.id" :produto="p" @add="$emit('add', p)" />
    </div>

  </div>
</template>

<script>
import ProdutoCard from "./ProdutoCard.vue";

export default {
  components: { ProdutoCard },

  data() {
    return {
      filtroNome: "",
      filtroMin: null,
      filtroMax: null,

      produtos: [
        {
          id: 1,
          nome: "Café Especial",
          descricao: "Café artesanal torrado na hora",
          preco: 29.9,
          imagem: "/src/assets/produtos/cafe.jpg",
        },
        {
          id: 2,
          nome: "Notebook Gamer",
          descricao: "Alto desempenho para jogos",
          preco: 4999.9,
          imagem: "/src/assets/produtos/notebook.jpg",
        },
        {
          id: 3,
          nome: "Fone Bluetooth",
          descricao: "Som de alta qualidade e bateria duradoura",
          preco: 199.9,
          imagem: "/src/assets/produtos/fone.jpg",
        },
        {
          id: 4,
          nome: "Mouse Gamer RGB",
          descricao: "Iluminação RGB e sensor de alta precisão",
          preco: 149.9,
          imagem: "/src/assets/produtos/mouse.jpg",
        },
        {
          id: 5,
          nome: "Monitor 27'' Full HD",
          descricao: "Tela ampla com cores vibrantes e alto brilho",
          preco: 1199.9,
          imagem: "/src/assets/produtos/monitor.jpg",
        },
        {
          id: 6,
          nome: "Teclado Mecânico",
          descricao: "Switch azul, ideal para digitação e jogos",
          preco: 299.9,
          imagem: "/src/assets/produtos/teclado.jpg",
        },
        {
          id: 7,
          nome: "Cadeira Gamer",
          descricao: "Conforto máximo para longas horas de uso",
          preco: 899.9,
          imagem: "/src/assets/produtos/cadeira.jpg",
        },
        {
          id: 8,
          nome: "Smartwatch Pro",
          descricao: "Monitoramento de saúde e notificações inteligentes",
          preco: 1349.9,
          imagem: "/src/assets/produtos/smartwatch.jpg",
        },
        {
          id: 9,
          nome: "Caixa de Som Bluetooth",
          descricao: "Som potente e bateria de longa duração",
          preco: 1249.9,
          imagem: "/src/assets/produtos/caixa_som.jpg",
        },
        {
          id: 10,
          nome: "HD Externo 1TB",
          descricao: "Armazenamento portátil de alta velocidade",
          preco: 399.9,
          imagem: "/src/assets/produtos/hd.jpg",
        },
        {
          id: 11,
          nome: "Pendrive 64GB",
          descricao: "Compacto, rápido e resistente à água",
          preco: 59.9,
          imagem: "/src/assets/produtos/pendrive.jpg",
        },
        {
          id: 12,
          nome: "Webcam HD",
          descricao: "Ideal para reuniões e transmissões ao vivo",
          preco: 179.9,
          imagem: "/src/assets/produtos/webcam.jpg",
        },
        {
          id: 13,
          nome: "Copo Stanley",
          descricao: "Copo térmico de alta durabilidade, mantém líquidos gelados por horas.",
          preco: 189.9,
          imagem: "/src/assets/produtos/stanley.jpg",
        },
        {
          id: 14,
          nome: "Mochila Premium",
          descricao: "Mochila resistente, ideal para trabalho, faculdade ou viagens.",
          preco: 249.9,
          imagem: "/src/assets/produtos/mochila.jpg",
        },
        {
          id: 15,
          nome: "Mesa Ajustável",
          descricao: "Mesa com ajuste de altura, perfeita para home office ergonômico.",
          preco: 799.9,
          imagem: "/src/assets/produtos/mesa.jpg",
        },
        {
          id: 16,
          nome: "Braço Articulado para Monitor",
          descricao: "Suporte articulado com regulagem completa, ideal para ergonomia.",
          preco: 249.9,
          imagem: "/src/assets/produtos/braco_monitor.jpg",
        },
        {
          id: 17,
          nome: "Braço Articulado para Microfone",
          descricao: "Braço articulado profissional para streamers e gravações.",
          preco: 129.9,
          imagem: "/src/assets/produtos/braco_microfone.jpg",
        },
        {
          id: 18,
          nome: "Monster Zero Ultra",
          descricao: "Bebida energética Monster Zero Ultra — sabor suave e zero açúcar.",
          preco: 12.9,
          imagem: "/src/assets/produtos/monster_zero.jpg",
        },

      ]
    };
  },

  computed: {
    produtosFiltrados() {
      return this.produtos.filter(p => {

        // FILTRO POR NOME
        const nomeOk = p.nome.toLowerCase().includes(this.filtroNome.toLowerCase());

        // FILTRO POR PREÇO MÍNIMO
        const minOk = this.filtroMin ? p.preco >= this.filtroMin : true;

        // FILTRO POR PREÇO MÁXIMO
        const maxOk = this.filtroMax ? p.preco <= this.filtroMax : true;

        return nomeOk && minOk && maxOk;
      });
    }
  }
};
</script>

<style>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 🔍 FILTROS */
.filtros {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.filtros input {
  padding: 10px;
  font-size: 16px;
  border-radius: 8px;
  border: 1px solid #888;
  width: 180px;
}

/* LISTA DE PRODUTOS */
.lista {
  display: flex;
  flex-wrap: wrap;
  gap: 25px;
  padding: 40px;
  justify-content: center;
}
</style>
