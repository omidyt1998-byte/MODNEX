<script setup lang="ts">
await navigateTo('/news/changelog', { replace: true, redirectCode: 302 })
</script>

<template>
	<main class="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-center justify-center gap-4 px-6 text-center">
		<h1 class="text-2xl font-bold text-contrast">MODNEX</h1>
		<p class="text-secondary">This page is now part of the MODNEX updates area.</p>
		<NuxtLink class="text-link underline" to="/news/changelog">Continue to MODNEX updates</NuxtLink>
	</main>
</template>
