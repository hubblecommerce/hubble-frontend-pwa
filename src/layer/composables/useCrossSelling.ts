import { ref, type Ref } from 'vue'
import { ProductShopware } from '@hubblecommerce/hubble/platforms/shopware/api-client'
import { type HblIUseCrossSelling, type HblProduct } from '../types'
import { hblMapProduct } from '#imports'

export function useCrossSelling (): HblIUseCrossSelling {
    const loading: Ref<boolean> = ref(false)
    const error: Ref = ref(false)

    async function getCrossSellingProducts (productId: string): Promise<HblProduct[] | void> {
        try {
            loading.value = true
            error.value = false

            const groups = await ProductShopware.readProductCrossSellings(productId)

            loading.value = false
            // @ts-ignore
            return groups.flatMap((group) => group.products ?? []).map((swProduct) => hblMapProduct(swProduct))
        } catch (e) {
            loading.value = false
            error.value = e
            throw e
        }
    }

    return {
        loading,
        error,
        getCrossSellingProducts
    }
}
