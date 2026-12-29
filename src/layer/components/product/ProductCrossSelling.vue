<template>
    <div v-if="products.length > 0">
        <h2 v-if="title" class="mb-4 text-xl font-semibold" v-text="title" />

        <div class="carousel carousel-center w-full gap-4 rounded-box">
            <div v-for="product in products" :key="product.id" class="carousel-item w-64 sm:w-72">
                <ProductListingCard :data="product" class="w-full" />
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { type HblProduct } from '../../types'

interface ProductCrossSellingProps {
    products: HblProduct[],
    title?: string
}

withDefaults(defineProps<ProductCrossSellingProps>(), {
    title: ''
})
</script>
