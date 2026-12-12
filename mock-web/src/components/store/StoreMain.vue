<template>
    <div class="w-full">
        <div class="flex flex-row space-x-4">
            <div class="text-3xl font-bold">{{ name }}</div>
        </div>
        <div class="prose text-lg">{{ description }}</div>
        <div class="prose text-lg">Below, you can see the data this store holds,
            namely what products are being bought and what rewards are being chosen.
            Honest shoppers remain anonymous. The highlighted baskets show what happens when the same token is spent at both stores and the provider identifies the shopper.</div>
        <div class="text-2xl font-bold pt-2">Baskets</div>
        <BasketList :baskets="baskets"/>
    </div>
</template>

<script setup>
import BasketList from './BasketList.vue'

defineProps({ name: String, description: String, baskets: Array })
</script>
