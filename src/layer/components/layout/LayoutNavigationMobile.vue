<template>
    <button type="button" class="btn btn-ghost lg:hidden" @click="toggleDrawer('navigation', 'left')">
        <Bars3Icon class="h-5 w-5" />
    </button>
</template>

<script setup lang="ts">
import { Bars3Icon } from '@heroicons/vue/20/solid'
import { useDrawer } from '#imports'

const { toggleDrawer } = useDrawer()
</script>
