import { defineStore } from 'pinia'


export const useCartStore = defineStore('cart', {
state: () => ({ items: [] }),
getters: {
count: (state) => state.items.reduce((s, i) => s + i.qty, 0),
total: (state) => state.items.reduce((s, i) => s + i.qty * i.price, 0),
},
actions: {
add(product) {
const found = this.items.find((i) => i.id === product.id)
if (found) found.qty++
else this.items.push({ ...product, qty: 1 })
},
clear() {
this.items = []
},
},
})