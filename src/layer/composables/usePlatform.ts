import { defineStore, storeToRefs } from 'pinia'
import { ref, toRaw, type Ref } from 'vue'
import { SystemContextShopware } from '@hubblecommerce/hubble/platforms/shopware/api-client'
import {
    useCookie,
    useRuntimeConfig,
    useState,
    useCustomer,
    hblMapSession,
    hblMapSalutations,
    hblMapCustomer,
    hblMapCountries
} from '#imports'
import { type HblIUsePlatform, type HblSession, type HblSalutation, type HblCountry } from '../types'

export const usePlatform = defineStore('use-platform', (): HblIUsePlatform => {
    const session: Ref<HblSession> = ref({
        sessionToken: null
    })

    const salutations: Ref<HblSalutation[] | null> = ref(null)
    const countries: Ref<HblCountry[] | null> = ref(null)

    const error: Ref = ref(false)
    const loading: Ref<boolean> = ref(false)

    const runtimeConfig = useRuntimeConfig()
    const apiUrl = runtimeConfig.public.apiBaseUrl as string
    const apiAuthToken = runtimeConfig.public.apiSwAccessKey as string

    // toRaw() keeps this out of Pinia's state hydration, which otherwise
    // truncates reactive arrays on the client (pinia#3179).
    const platformLanguages = toRaw(useState('hbl-platform-languages', () => runtimeConfig.public.platformLanguages as {
        route: string,
        id: string,
        key: string,
        name: string
    }[]).value)

    function setSessionToken (token: string | null | undefined): void {
        // @ts-ignore
        session.value.sessionToken = token

        const sessionCookie = runtimeConfig.public.sessionCookie as { name: string, options: any }
        const cookie = useCookie(sessionCookie.name, sessionCookie.options)

        if (cookie.value !== token) {
            cookie.value = token
        }
    }

    /*
     * Fetch session data from platform by session cookie
     * Shopware:
     * Context also contains customer data
     * Even guests have to register as customer, but has the customer.guest flag set to true
     */
    async function getSession (): Promise<HblSession | void> {
        loading.value = true
        error.value = false

        try {
            const { sessionCookie } = useRuntimeConfig().public as { sessionCookie: { name: string, options: any } }
            const cookie = useCookie(sessionCookie.name)

            if (cookie.value === undefined) {
                return
            }

            setSessionToken(cookie.value)

            const response = await SystemContextShopware.readContext()
            const mappedData = hblMapSession(response)
            session.value = mappedData

            if (response.customer !== null) {
                const customerStore = useCustomer()
                const { customer } = storeToRefs(customerStore)
                customer.value = hblMapCustomer(response.customer)
            }

            loading.value = false
            return mappedData
        } catch (e) {
            loading.value = false
            error.value = e as string
        }
    }

    async function getSalutations (): Promise<HblSalutation[] | void> {
        loading.value = true
        error.value = false

        try {
            const response = await SystemContextShopware.readSalutation()

            if (typeof response?.elements === 'undefined') {
                return
            }

            const mappedData = hblMapSalutations(response.elements)
            salutations.value = mappedData

            loading.value = false
            return mappedData
        } catch (e) {
            loading.value = false
            error.value = e
        }
    }

    async function getCountries (): Promise<HblCountry[] | void> {
        loading.value = true
        error.value = false

        try {
            const response = await SystemContextShopware.readCountry()

            if (typeof response?.elements === 'undefined') {
                return
            }

            const mappedData = hblMapCountries(response.elements)
            countries.value = mappedData

            loading.value = false
            return mappedData
        } catch (e) {
            loading.value = false
            error.value = e
        }
    }

    return {
        apiUrl,
        apiAuthToken,
        setSessionToken,
        getSession,
        getSalutations,
        salutations,
        getCountries,
        countries,
        error,
        loading,
        session,
        platformLanguages
    }
})
