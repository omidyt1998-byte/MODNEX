<template>
	<div class="modnex-loading-mark" aria-label="MODNEX loading" role="img">
		<svg class="modnex-loading-mark__outer" viewBox="0 0 100 100" fill="none" aria-hidden="true">
			<defs>
				<linearGradient id="modnex-loader-outer" x1="7" y1="7" x2="93" y2="93" gradientUnits="userSpaceOnUse">
					<stop stop-color="#39B8FF" />
					<stop offset="1" stop-color="#9B72FF" />
				</linearGradient>
			</defs>
			<circle cx="50" cy="50" r="44" stroke="url(#modnex-loader-outer)" stroke-width="3" stroke-dasharray="86 18 42 18" stroke-linecap="round" />
		</svg>
		<svg class="modnex-loading-mark__inner" viewBox="0 0 100 100" fill="none" aria-hidden="true">
			<defs>
				<linearGradient id="modnex-loader-inner" x1="12" y1="8" x2="89" y2="91" gradientUnits="userSpaceOnUse">
					<stop stop-color="#42E7D5" />
					<stop offset="1" stop-color="#9B72FF" />
				</linearGradient>
			</defs>
			<circle cx="50" cy="50" r="40" stroke="url(#modnex-loader-inner)" stroke-width="4" stroke-dasharray="52 18 28 18" stroke-linecap="round" />
		</svg>
		<svg class="modnex-loading-mark__center" viewBox="0 0 64 64" fill="none" aria-hidden="true">
			<path d="M32 3 57 17.5v29L32 61 7 46.5v-29L32 3Z" stroke="#72D6FF" stroke-width="3" />
			<path d="M17 43V21l15 11 15-11v22" stroke="#F4F7FF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
	</div>
</template>

<style scoped>
.modnex-loading-mark {
	position: relative;
	display: inline-grid;
	place-items: center;
	width: 5rem;
	height: 5rem;
}

.modnex-loading-mark > svg {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
}

.modnex-loading-mark__outer {
	animation: modnex-loader-spin 10s linear infinite;
	filter: drop-shadow(0 0 0.55rem rgba(57, 184, 255, 0.22));
}

.modnex-loading-mark__inner {
	inset: 14% !important;
	width: 72% !important;
	height: 72% !important;
	animation: modnex-loader-spin 7s linear infinite reverse;
}

.modnex-loading-mark__center {
	inset: 24% !important;
	width: 52% !important;
	height: 52% !important;
}

@keyframes modnex-loader-spin {
	to {
		transform: rotate(360deg);
	}
}

@media (prefers-reduced-motion: reduce) {
	.modnex-loading-mark__outer,
	.modnex-loading-mark__inner {
		animation: none;
	}
}
</style>
