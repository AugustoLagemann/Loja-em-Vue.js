<template>
  <div class="pagina-carrinho">
    <h1>Carrinho</h1>
    <Carrinho
      :itens="carrinho"
      @remove="$emit('remove', $event)"
      @increase="$emit('increase', $event)"
      @decrease="$emit('decrease', $event)"
      @comprar="$emit('comprar')"
    />
  </div>
</template>

<script>
import Carrinho from "@/components/Carrinho.vue";

export default {
  props: ["carrinho"],
  components: { Carrinho }
};
</script>

<style>
.pagina-carrinho {
  display: flex;
  flex-direction: column;
  align-items: center;     
  justify-content: center;
  padding: 30px 0;
  width: 100%;
}
</style>
