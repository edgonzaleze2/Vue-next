<template>
<div>
<h1 class="text-2xl font-bold mb-4">Productos</h1>
<div v-if="pending">Cargando...</div>
<div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
<NuxtLink v-for="p in products" :key="p.id" :to="`/products/${p.id}`" class="p-4 border rounded hover:shadow">
<img :src="p.image" class="h-40 object-contain mx-auto mb-2" />
<h2 class="font-semibold text-lg mb-1">{{ p.title }}</h2>
<p class="text-blue-600 font-bold text-right">${{ p.price }}</p>
</NuxtLink>
</div>
</div>
</template>
<script setup>
const { data: products, pending } = await useFetch('https://fakestoreapi.com/products')
</script>