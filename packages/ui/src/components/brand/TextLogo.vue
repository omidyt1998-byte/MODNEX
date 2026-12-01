<script setup lang="ts">
withDefaults(
	defineProps<{
		animate?: boolean
	}>(),
	{ animate: false },
)
</script>

<template>
	<span class="modnex-wordmark" :class="{ 'modnex-wordmark--animated': animate }" aria-label="MODNEX">
		<svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
			<defs>
				<linearGradient id="modnex-wordmark-gradient" x1="7" y1="8" x2="57" y2="58" gradientUnits="userSpaceOnUse">
					<stop stop-color="#39B8FF" />
					<stop offset=".52" stop-color="#72D6FF" />
					<stop offset="1" stop-color="#9B72FF" />
				</linearGradient>
			</defs>
			<path d="M32 3 57 17.5v29L32 61 7 46.5v-29L32 3Z" stroke="url(#modnex-wordmark-gradient)" stroke-width="3" />
			<path d="M17 43V21l15 11 15-11v22" stroke="url(#modnex-wordmark-gradient)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
		</svg>
		<span>MODNEX</span>
	</span>
</template>

<style scoped>
.modnex-wordmark {
	display: inline-flex;
	align-items: center;
	gap: 0.45rem;
	color: currentColor;
	font-size: 1.15em;
	font-weight: 900;
	letter-spacing: 0.12em;
	line-height: 1;
	white-space: nowrap;
}

.modnex-wordmark > svg {
	flex: 0 0 auto;
	width: 1.55em;
	height: 1.55em;
}

.modnex-wordmark > span {
	background: linear-gradient(105deg, #39b8ff, #72d6ff 48%, #9b72ff);
	background-clip: text;
	-webkit-background-clip: text;
	color: transparent;
}

.modnex-wordmark--animated > span {
	animation: modnex-wordmark-glow 2.8s ease-in-out infinite alternate;
}

@keyframes modnex-wordmark-glow {
	from {
		filter: drop-shadow(0 0 0 rgba(57, 184, 255, 0));
	}
	to {
		filter: drop-shadow(0 0 0.6em rgba(57, 184, 255, 0.45));
	}
}

@media (prefers-reduced-motion: reduce) {
	.modnex-wordmark--animated > span {
		animation: none;
	}
}
</style>
