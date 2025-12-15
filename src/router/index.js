import { createRouter, createWebHistory } from "vue-router";

import ProdutosPage from "@/views/ProdutosPage.vue";
import CarrinhoPage from "@/views/CarrinhoPage.vue";

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", component: ProdutosPage },
    { path: "/carrinho", component: CarrinhoPage }
  ]
});
