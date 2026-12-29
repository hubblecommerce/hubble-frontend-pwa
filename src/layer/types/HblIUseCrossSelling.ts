import { type Ref } from 'vue'
import { type HblProduct } from './HblProduct'

export interface HblIUseCrossSelling {
    loading: Ref<boolean>,
    error: Ref,
    getCrossSellingProducts(productId: string): Promise<HblProduct[] | void>
}
