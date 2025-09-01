<template>
<div v-if="pending">Cargando...</div>
<div v-else-if="error">Error al cargar el producto</div>
<div v-else class="grid lg:grid-cols-2 gap-6">
<img :src="product.image" class="max-h-[400px] object-contain" />
<div>
<h1 class="text-2xl font-bold mb-2">{{ product.title }}</h1>
<p class="text-gray-500 mb-2">{{ product.category }}</p>
<p class="text-lg font-bold mb-4">${{ product.price }}</p>
<p class="mb-6">{{ product.description }}</p>
<button @click="addToCart" class="bg-blue-600 text-white px-4 py-2 rounded">Agregar al Carrito</button>
</div>
</div>
</template>
<script setup>
import { useRoute } from 'vue-router'
import { useCartStore } from '@/stores/cart'
const route = useRoute()
const id = parseInt(route.params.id)
const { data: product, pending, error } = await useFetch(`https://fakestoreapi.com/products/${id}`)
const cart = useCartStore()
function addToCart() {
if (!product.value) return
cart.add({
id: product.value.id,
title: product.value.title,
price: product.value.price,
image: product.value.image,
})
}
</script>