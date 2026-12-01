<script setup lang="ts">
import MODNEXLogo from '~/components/MODNEXLogo.vue'
</script>

<template>
	<footer class="mx-auto mt-20 flex w-full max-w-[1280px] flex-col gap-6 border-t border-[var(--mnx-border)] px-6 py-10 md:flex-row md:items-center md:justify-between">
		<div class="flex flex-col gap-2">
			<MODNEXLogo class="h-8 w-fit" />
			<p class="text-sm text-secondary">A community hub for Minecraft creators and players.</p>
		</div>
		<nav aria-label="MODNEX footer navigation" class="flex flex-wrap gap-x-5 gap-y-3 text-sm">
			<NuxtLink to="/discover/mods" class="hover:text-brand">Mods</NuxtLink>
			<NuxtLink to="/discover/modpacks" class="hover:text-brand">Modpacks</NuxtLink>
			<NuxtLink to="/discover/shaders" class="hover:text-brand">Shaders</NuxtLink>
			<NuxtLink to="/discover/resourcepacks" class="hover:text-brand">Resource packs</NuxtLink>
			<a href="https://github.com/omidyt1998-byte/MODNEX" target="_blank" rel="noopener noreferrer" class="hover:text-brand">Source code</a>
		</nav>
		<p class="text-xs text-secondary md:max-w-56 md:text-end">
			Project data powered by <a href="https://modrinth.com" target="_blank" rel="noopener noreferrer" class="underline">Modrinth</a>.
			MODNEX is an independent community project.
		</p>
	</footer>
</template>
