<template>
    <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
            <div class="text-2xl">
                Menu
            </div>

            <div class="btn btn-ghost btn-circle" @click="closeDrawer">
                <XMarkIcon class="w-5 h-5" />
            </div>
        </div>

        <ul class="menu w-full p-0">
            <li v-for="entry in navigation" :key="entry.id">
                <template v-if="entry.children?.length > 0">
                    <details name="drawer-context-navigation">
                        <summary>
                            <MiscLink no-prefetch :to="entry.url">
                                {{ entry.name }}
                            </MiscLink>
                        </summary>
                        <ul>
                            <li v-for="childEntry in entry.children" :key="childEntry.id">
                                <MiscLink no-prefetch :to="childEntry.url">
                                    {{ childEntry.name }}
                                </MiscLink>
                            </li>
                        </ul>
                    </details>
                </template>

                <template v-else>
                    <MiscLink no-prefetch :to="entry.url">
                        {{ entry.name }}
                    </MiscLink>
                </template>
            </li>
        </ul>
    </div>
</template>

<script setup lang="ts">
import { XMarkIcon } from '@heroicons/vue/24/outline'
import { useDrawer, useNavigation } from '#imports'

const { closeDrawer } = useDrawer()
const { navigation } = useNavigation()
</script>
