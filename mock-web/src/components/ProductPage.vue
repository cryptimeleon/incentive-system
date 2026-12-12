<template>
  <h1 class="text-3xl font-bold">Shopping Items</h1>
  <p class="prose text-lg pb-2">Select a product to enlarge its barcode.</p>
  <div class="grid md:grid-cols-2 grid-cols-1 gap-8 pb-8">
    <button v-for="item in shoppingItems" :key="item.id" class="rounded shadow-md hover:shadow-2xl bg-white"
            @click="selectedItem = item; dialog.showModal()">
      <ShoppingItemCard :item="item"/>
    </button>
  </div>

  <dialog ref="dialog" class="rounded shadow-md backdrop:bg-white/90" @click.self="dialog.close()">
    <ShoppingItemCard v-if="selectedItem" :key="selectedItem.id" :item="selectedItem" :scale="4"/>
    <button class="block mx-auto p-3 text-sky-700" @click="dialog.close()">Close</button>
  </dialog>
</template>

<script setup>
import { ref } from 'vue'
import ShoppingItemCard from './ShoppingItemCard.vue'
import { shoppingItems } from '../mockData.js'

const selectedItem = ref(null)
const dialog = ref(null)
</script>
