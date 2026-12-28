<template>
    <ul class="flex h-16 items-stretch gap-1 p-0">
        <li
            v-for="entry in navigation"
            :key="entry.id"
            class="flex items-stretch"
            @mouseenter="open(entry.id)"
            @mouseleave="scheduleClose"
            @focusin="open(entry.id)"
            @focusout="scheduleClose"
        >
            <MiscLink
                no-prefetch
                :to="entry.url"
                class="flex items-center gap-1 rounded-field px-3 text-sm font-medium transition-colors hover:bg-base-200 hover:text-primary"
            >
                {{ entry.name }}
                <ChevronDownIcon
                    v-if="entry.children?.length > 0"
                    class="h-3.5 w-3.5 text-base-content/50 transition-transform duration-200"
                    :class="{ 'rotate-180 text-primary': activeId === entry.id }"
                />
            </MiscLink>

            <!-- Positioned against .navbar, not this li, so the panel always opens in the same full-width spot -->
            <div
                v-if="entry.children?.length > 0"
                class="absolute inset-x-0 top-full z-50 pt-3 transition-opacity duration-150 ease-out"
                :class="activeId === entry.id ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'"
                @mouseenter="open(entry.id)"
                @mouseleave="scheduleClose"
            >
                <div class="border-t border-base-200 bg-base-100 shadow-xl">
                    <div
                        class="container m-auto grid gap-x-10 gap-y-6 px-6 py-8 lg:px-10"
                        :style="{ gridTemplateColumns: `repeat(${Math.min(entry.children.length, 5)}, minmax(0, 1fr))` }"
                    >
                        <div v-for="childEntry in entry.children" :key="childEntry.id">
                            <MiscLink
                                no-prefetch
                                :to="childEntry.url"
                                class="mb-3 block border-b border-base-200 pb-2 text-sm font-semibold uppercase tracking-wide text-base-content hover:text-primary"
                            >
                                {{ childEntry.name }}
                            </MiscLink>

                            <ul v-if="childEntry.children?.length > 0" class="space-y-2">
                                <li v-for="grandChildEntry in childEntry.children" :key="grandChildEntry.id">
                                    <MiscLink
                                        no-prefetch
                                        :to="grandChildEntry.url"
                                        class="text-sm text-base-content/70 transition-colors hover:text-primary hover:underline"
                                    >
                                        {{ grandChildEntry.name }}
                                    </MiscLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    </ul>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDownIcon } from '@heroicons/vue/24/outline'
import { type HblNavigation } from '../../types'

const props = defineProps<{
    navigation: HblNavigation
}>()

const activeId = ref<string | null>(null)
let closeTimeout: ReturnType<typeof setTimeout> | null = null

function open (id: string) {
    if (closeTimeout != null) {
        clearTimeout(closeTimeout)
        closeTimeout = null
    }
    activeId.value = id
}

function scheduleClose () {
    closeTimeout = setTimeout(() => {
        activeId.value = null
        closeTimeout = null
    }, 250)
}

useRuntimeHook('page:finish', () => {
    if (closeTimeout != null) {
        clearTimeout(closeTimeout)
        closeTimeout = null
    }
    activeId.value = null
})
</script>
