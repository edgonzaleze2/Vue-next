<template>
<div>
<h1 class="text-2xl font-bold mb-4 flex items-center gap-2">
<img src="https://cdn-icons-png.flaticon.com/512/833/833314.png" class="w-6 h-6" alt="Carrito" />
Tu Carrito
</h1>


<div v-if="items.length === 0" class="text-gray-600">El carrito está vacío.</div>


<div v-else>
<div v-for="item in items" :key="item.id" class="flex justify-between border-b py-2">
<span>{{ item.title }} (x{{ item.qty }})</span>
<span>${{ item.price * item.qty }}</span>
</div>


<div class="mt-4 font-bold text-right">Total: ${{ total }}</div>


<div class="flex justify-end gap-4 mt-4">
<button @click="clear" class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Vaciar</button>
<button @click="pay" class="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">Pagar</button>
</div>
</div>
</div>
</template>


<script setup>
import { useCartStore } from '@/stores/cart'
import { storeToRefs } from 'pinia'
const cart = useCartStore()
const { items, total } = storeToRefs(cart)


function clear() {
cart.clear()
}


function pay() {
alert('Gracias por tu compra 🛍️')
cart.clear()
}
</script>