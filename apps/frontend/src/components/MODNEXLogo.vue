<script setup lang="ts">
withDefaults(defineProps<{ animate?: boolean }>(), { animate: false })
</script>

<template>
	<span class="modnex-logo inline-flex h-full items-center gap-2" :class="{ 'modnex-logo--animated': animate }" aria-label="MODNEX">
		<svg
			class="h-full w-auto shrink-0"
			viewBox="0 0 64 64"
			fill="none"
			aria-hidden="true"
			xmlns="http://www.w3.org/2000/svg"
		>
			<defs>
				<linearGradient id="modnex-logo-gradient" x1="7" y1="8" x2="57" y2="58" gradientUnits="userSpaceOnUse">
					<stop stop-color="#39B8FF" />
					<stop offset="0.52" stop-color="#72D6FF" />
					<stop offset="1" stop-color="#9B72FF" />
				</linearGradient>
			</defs>
			<path d="M32 3 57 17.5v29L32 61 7 46.5v-29L32 3Z" stroke="url(#modnex-logo-gradient)" stroke-width="3" />
			<path d="M17 43V21l15 11 15-11v22" stroke="url(#modnex-logo-gradient)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
		<span class="mnx-brand-gradient text-xl font-black tracking-[0.14em]">MODNEX</span>
	</span>
</template>

<style scoped>
.modnex-logo--animated svg {
	animation: modnex-logo-spin 10s linear infinite;
	transform-origin: center;
}

.modnex-logo--animated > span {
	animation: modnex-logo-glow 2.8s ease-in-out infinite alternate;
}

@keyframes modnex-logo-spin {
	to { transform: rotate(360deg); }
}

@keyframes modnex-logo-glow {
	from { filter: drop-shadow(0 0 0 rgba(57, 184, 255, 0)); }
	to { filter: drop-shadow(0 0 0.6em rgba(57, 184, 255, 0.45)); }
}

@media (prefers-reduced-motion: reduce) {
	.modnex-logo--animated svg,
	.modnex-logo--animated > span {
		animation: none;
	}
}
</style>
