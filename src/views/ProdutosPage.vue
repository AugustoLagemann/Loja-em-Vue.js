<template>
  <div class="pagina-produtos">
    <h1>Produtos</h1>
    <ListaProdutos @add="add" />
  </div>
</template>

<script>
import ListaProdutos from "@/components/ListaProdutos.vue";

export default {
  components: { ListaProdutos },
  methods: {
    add(produto) {
      this.$emit("add", produto);
    }
  }
};
</script>

<style>
.pagina-produtos {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 0;
}
</style>
