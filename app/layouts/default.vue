<template>
<div>
<div class="bg-green-500 text-white text-center p-2 rounded-b">Tailwind cargado correctamente 🎉</div>
<header class="flex justify-between items-center p-4 border-b">
<NuxtLink to="/" class="font-bold">Inicio</NuxtLink>
<NuxtLink to="/cart">Carrito: {{ count }}</NuxtLink>
</header>
<main class="p-4">
<slot />
</main>
</div>
</template>
<script setup>
import { useCartStore } from '@/stores/cart'
import { storeToRefs } from 'pinia'
const cart = useCartStore()
const { count } = storeToRefs(cart)
</script>
