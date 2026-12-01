<template><MODNEXLogo :animate="loading" /></template>
<script setup lang="ts">
import MODNEXLogo from '~/components/MODNEXLogo.vue'
withDefaults(defineProps<{ loading?: boolean }>(), { loading: false })
</script>
