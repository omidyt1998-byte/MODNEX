<template>
	<span class="mnx-animated-logo relative inline-grid place-items-center" aria-hidden="true">
		<svg class="ring ring-outer absolute inset-0 h-full w-full" viewBox="0 0 100 100" fill="none">
			<circle cx="50" cy="50" r="44" stroke="url(#mnx-outer)" stroke-width="2.5" stroke-dasharray="86 18 42 18" stroke-linecap="round" />
			<defs>
				<linearGradient id="mnx-outer" x1="9" y1="8" x2="91" y2="92" gradientUnits="userSpaceOnUse">
					<stop stop-color="#39B8FF" />
					<stop offset="1" stop-color="#9B72FF" />
				</linearGradient>
			</defs>
		</svg>
		<svg class="ring ring-inner absolute h-[72%] w-[72%]" viewBox="0 0 100 100" fill="none">
			<circle cx="50" cy="50" r="43" stroke="url(#mnx-inner)" stroke-width="3" stroke-dasharray="52 18 28 18" stroke-linecap="round" />
			<defs>
				<linearGradient id="mnx-inner" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
					<stop stop-color="#42E7D5" />
					<stop offset="1" stop-color="#9B72FF" />
				</linearGradient>
			</defs>
		</svg>
		<svg class="relative h-[52%] w-[52%]" viewBox="0 0 64 64" fill="none">
			<path d="M32 3 57 17.5v29L32 61 7 46.5v-29L32 3Z" stroke="#72D6FF" stroke-width="3" />
			<path d="M17 43V21l15 11 15-11v22" stroke="#F4F7FF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
	</span>
</template>

<style scoped>
.mnx-animated-logo {
	width: 5rem;
	height: 5rem;
}

.ring-outer {
	animation: mnx-spin 12s linear infinite;
}

.ring-inner {
	animation: mnx-spin 8s linear infinite reverse;
}

@keyframes mnx-spin {
	to {
		transform: rotate(360deg);
	}
}

@media (prefers-reduced-motion: reduce) {
	.ring-outer,
	.ring-inner {
		animation: none;
	}
}
</style>
