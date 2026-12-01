<template>
	<main class="mnx-plus-page">
		<section class="mnx-plus-card mnx-glass-panel">
			<MODNEXAnimatedLogo class="mnx-plus-logo" />
			<span class="mnx-plus-status">{{ formatMessage(messages.status) }}</span>
			<h1>{{ formatMessage(messages.title) }}</h1>
			<p>{{ formatMessage(messages.description) }}</p>
			<NuxtLink class="mnx-plus-link" to="/discover/mods">
				{{ formatMessage(messages.explore) }}
			</NuxtLink>
		</section>
	</main>
</template>

<script setup lang="ts">
import { defineMessages, useVIntl } from '@modrinth/ui'

import MODNEXAnimatedLogo from '~/components/MODNEXAnimatedLogo.vue'

const { formatMessage } = useVIntl()
const messages = defineMessages({
	status: { id: 'modnex.plus.status', defaultMessage: 'IN DEVELOPMENT' },
	title: { id: 'modnex.plus.title', defaultMessage: 'MODNEX+ is on the way' },
	description: {
		id: 'modnex.plus.description',
		defaultMessage:
			'MODNEX+ is not available yet. No subscription, payment or billing action can be completed on this page.',
	},
	explore: { id: 'modnex.plus.explore', defaultMessage: 'Explore projects' },
})

useSeoMeta({
	title: () => formatMessage(messages.title) + ' | MODNEX',
	description: () => formatMessage(messages.description),
	ogTitle: () => formatMessage(messages.title) + ' | MODNEX',
	ogDescription: () => formatMessage(messages.description),
})
</script>

<style lang="scss" scoped>
.mnx-plus-page {
	display: grid;
	min-height: min(75vh, 58rem);
	place-items: center;
	padding: clamp(2rem, 6vw, 6rem) 1rem;
	background:
		radial-gradient(ellipse at 18% 18%, rgba(57, 184, 255, 0.13), transparent 30rem),
		radial-gradient(ellipse at 82% 72%, rgba(155, 114, 255, 0.14), transparent 32rem);
}

.mnx-plus-card {
	display: flex;
	width: min(100%, 48rem);
	flex-direction: column;
	align-items: center;
	gap: 1.2rem;
	padding: clamp(2rem, 6vw, 4.5rem);
	border: 1px solid rgba(151, 190, 238, 0.24);
	border-radius: 2rem;
	background: linear-gradient(145deg, rgba(20, 32, 54, 0.78), rgba(11, 17, 31, 0.72));
	text-align: center;
	box-shadow: 0 2rem 6rem rgba(0, 0, 0, 0.24), inset 0 1px rgba(255, 255, 255, 0.12);
	backdrop-filter: blur(26px) saturate(160%);
	-webkit-backdrop-filter: blur(26px) saturate(160%);
}

.mnx-plus-logo {
	width: 4.5rem;
	height: 4.5rem;
}

.mnx-plus-status {
	padding: 0.45rem 0.85rem;
	border: 1px solid rgba(66, 231, 213, 0.35);
	border-radius: 999px;
	color: #72f1df;
	font-size: 0.72rem;
	font-weight: 800;
	letter-spacing: 0.16em;
}

h1 {
	margin: 0;
	color: #f4f7ff;
	font-size: clamp(2rem, 5vw, 3.5rem);
	font-weight: 900;
}

p {
	max-width: 39rem;
	margin: 0;
	color: #a9b8d2;
	line-height: 1.9;
}

.mnx-plus-link {
	margin-top: 0.5rem;
	padding: 0.9rem 1.35rem;
	border-radius: 0.95rem;
	background: linear-gradient(110deg, #54c7ff, #72eadd);
	color: #06121e;
	font-weight: 800;
	text-decoration: none;
	box-shadow: 0 0 2rem rgba(57, 184, 255, 0.24);
}
</style>
