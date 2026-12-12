<template>
  <div class="p-4">
    <div class="flex space-x-4 items-baseline justify-between">
      <span class="text-xl font-semibold">{{ item.title }}</span>
      <span>{{ currency.format(item.price / 100) }}</span>
    </div>
    <canvas ref="barcode" class="max-w-full h-auto mx-auto" :aria-label="item.id"/>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import JsBarcode from 'jsbarcode'

const props = defineProps({ item: Object, scale: { type: Number, default: 2 } })
const currency = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' })
const barcode = ref(null)

onMounted(() => {
  JsBarcode(barcode.value, props.item.id, {
    format: 'EAN13',
    width: props.scale,
    height: props.scale * 50,
    fontSize: props.scale * 10,
  })
})
</script>
