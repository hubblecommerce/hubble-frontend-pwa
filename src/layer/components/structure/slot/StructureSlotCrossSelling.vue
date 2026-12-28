<template>
    <ProductCrossSelling :products="products" :title="t('crossSelling.title')" />
</template>

<script setup lang="ts">
import { inject, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { type HblProduct, type HblSlot } from '../../../types'
import { hblDetailData } from '../../../utils/helper'
import { useCrossSelling, useAsyncData } from '#imports'

const props = defineProps<{
    content: HblSlot
}>()

const { t } = useI18n()
const product = inject<HblProduct>(hblDetailData)
const { getCrossSellingProducts } = useCrossSelling()

const products = ref<HblProduct[]>([])

if (product != null && product.id != null) {
    const productId = product.id
    const { data } = await useAsyncData(
        `cross-selling-${productId}`,
        () => getCrossSellingProducts(productId)
    )
    products.value = data.value ?? []
}
</script>

<i18n>
{
    "en": {
        "crossSelling.title": "You might also like"
    },
    "de": {
        "crossSelling.title": "Das könnte Ihnen auch gefallen"
    }
}
</i18n>
