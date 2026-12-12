<template>
  <div class="w-full">
    <div class="flex flex-row space-x-4">
      <div class="text-3xl font-bold">Provider</div>
    </div>
    <div class="prose text-lg pb-2">
      The provider is a cloud entity that operates the incentive system.
      It issues tokens to users, detects cheating (double-spending) users,
      and it logs all operations done by each store (for the sake of clearing, i.e. settling debt incurred by a store from granting rewards to users).
    </div>
    <div class="prose text-lg pb-2">
      The provider keeps a list of all registered users for the sake of identifying double-spending users:
      cryptographic guarantees ensure that the provider can retrieve a double-spending user's public key; then the provider can use that to point to the right user entry.
      However, for honest users, who do not double-spend, none of their actions with the stores can be traced back to their public key.
    </div>
    <div class="text-2xl font-bold">Registration Coupons</div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
      <div v-for="registrationCoupon in registrationCoupons" :key="registrationCoupon.userPublicKey">
        <div class="max-w-sm rounded overflow-hidden shadow-md bg-white">
          <div class="px-6 py-4">
            <div class="font-bold text-xl mb-2">
              User: {{ registrationCoupon.userInfo }}
            </div>
            <div class="text-gray-700 text-base">
              <p class="font-bold">UserPublicKey</p>
              <p class="break-all">{{ registrationCoupon.userPublicKey }}</p>
              <p class="font-bold">Signature</p>
              <p class="break-all">{{ registrationCoupon.signature }}</p>
              <p class="font-bold">Store Public Key</p>
              <p class="break-all">{{ registrationCoupon.storePublicKey }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { registrationCoupons } from '../mockData.js'
</script>
