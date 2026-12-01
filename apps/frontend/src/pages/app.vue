<template>
	<main class="mnx-desktop-page">
		<section class="mnx-desktop-card mnx-glass-panel">
			<MODNEXAnimatedLogo class="mnx-desktop-logo" />
			<span class="mnx-desktop-status">{{ formatMessage(messages.status) }}</span>
			<h1>{{ formatMessage(messages.title) }}</h1>
			<p>{{ formatMessage(messages.description) }}</p>
			<NuxtLink class="mnx-desktop-cta" to="/discover/mods">
				{{ formatMessage(messages.explore) }}
			</NuxtLink>
			<p class="mnx-desktop-note">{{ formatMessage(messages.note) }}</p>
		</section>
	</main>
</template>

<script setup lang="ts">
import { defineMessages, useVIntl } from '@modrinth/ui'

import MODNEXAnimatedLogo from '~/components/MODNEXAnimatedLogo.vue'

const { formatMessage } = useVIntl()

const messages = defineMessages({
	title: {
		id: 'modnex.desktop.title',
		defaultMessage: 'MODNEX Desktop',
	},
	status: {
		id: 'modnex.desktop.status',
		defaultMessage: 'IN DEVELOPMENT',
	},
	description: {
		id: 'modnex.desktop.description',
		defaultMessage:
			'The MODNEX desktop client is in development. You can already discover projects on the website; download information will appear here when the client is ready.',
	},
	explore: {
		id: 'modnex.desktop.explore',
		defaultMessage: 'Explore Minecraft projects',
	},
	note: {
		id: 'modnex.desktop.note',
		defaultMessage: 'No desktop installer is published yet. We will not offer downloads for another launcher under the MODNEX name.',
	},
})

useHead({
	title: () => `${formatMessage(messages.title)} | MODNEX`,
	meta: [
		{
			name: 'description',
			content: () => formatMessage(messages.description),
		},
	],
})
</script>

<style lang="scss" scoped>
.mnx-desktop-page {
	min-height: min(72vh, 58rem);
	display: grid;
	place-items: center;
	padding: clamp(2rem, 6vw, 6rem) 1.25rem;
	background:
		radial-gradient(ellipse at 18% 18%, rgba(57, 184, 255, 0.13), transparent 30rem),
		radial-gradient(ellipse at 82% 72%, rgba(155, 114, 255, 0.14), transparent 32rem);
}

.mnx-desktop-card {
	width: min(100%, 48rem);
	padding: clamp(2rem, 6vw, 4.5rem);
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 1.25rem;
	text-align: center;
	border-radius: 2rem;
	background: linear-gradient(145deg, rgba(20, 32, 54, 0.76), rgba(11, 17, 31, 0.72));
	border: 1px solid rgba(151, 190, 238, 0.2);
	box-shadow: 0 2rem 6rem rgba(0, 0, 0, 0.24), inset 0 1px rgba(255,255,255,.12);
	backdrop-filter: blur(26px) saturate(160%);
	-webkit-backdrop-filter: blur(26px) saturate(160%);
}

.mnx-desktop-logo {
	width: 5.5rem;
	height: 5.5rem;
}

.mnx-desktop-status {
	border: 1px solid rgba(66, 231, 213, 0.35);
	border-radius: 999px;
	padding: 0.45rem 0.85rem;
	color: #72f1df;
	font-size: 0.72rem;
	font-weight: 800;
	letter-spacing: 0.16em;
}

h1 {
	margin: 0;
	font-size: clamp(2.2rem, 6vw, 4rem);
	font-weight: 900;
	letter-spacing: -0.04em;
	background: linear-gradient(100deg, #fff, #83d9ff 52%, #b79aff);
	background-clip: text;
	-webkit-background-clip: text;
	color: transparent;
}

p {
	max-width: 39rem;
	margin: 0;
	line-height: 1.9;
	color: var(--mnx-muted, #a9b8d2);
}

.mnx-desktop-cta {
	margin-top: 0.5rem;
	padding: 0.9rem 1.35rem;
	border-radius: 0.95rem;
	font-weight: 800;
	color: #06121e;
	background: linear-gradient(110deg, #54c7ff, #72eadd);
	box-shadow: 0 0 2rem rgba(57, 184, 255, 0.24);
	transition: transform 180ms ease, box-shadow 180ms ease;
}

.mnx-desktop-cta:hover {
	transform: translateY(-2px);
	box-shadow: 0 0 2.5rem rgba(57, 184, 255, 0.35);
}

.mnx-desktop-note {
	font-size: 0.82rem;
	opacity: 0.78;
}
</style>
