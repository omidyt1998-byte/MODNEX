<template>
	<main class="mnx-roadmap-page">
		<section class="mnx-roadmap-card mnx-glass-panel">
			<span class="mnx-roadmap-status">{{ formatMessage(messages.status) }}</span>
			<MODNEXLogo class="mnx-roadmap-logo" />
			<h1>{{ formatMessage(messages.title) }}</h1>
			<p>{{ formatMessage(messages.description) }}</p>
			<NuxtLink class="mnx-roadmap-link" to="/discover/servers">
				{{ formatMessage(messages.explore) }}
			</NuxtLink>
		</section>
	</main>
</template>

<script setup lang="ts">
import { defineMessages, useVIntl } from '@modrinth/ui'

import MODNEXLogo from '~/components/MODNEXLogo.vue'

const { formatMessage } = useVIntl()
const messages = defineMessages({
	status: { id: 'modnex.hosting.status', defaultMessage: 'NOT AVAILABLE YET' },
	title: { id: 'modnex.hosting.title', defaultMessage: 'MODNEX server hosting' },
	description: {
		id: 'modnex.hosting.description',
		defaultMessage:
			'MODNEX does not currently offer its own paid server-hosting service. You can browse community Minecraft servers while we develop our own services.',
	},
	explore: { id: 'modnex.hosting.explore', defaultMessage: 'Discover community servers' },
})

useSeoMeta({
	title: () => `${formatMessage(messages.title)} | MODNEX`,
	description: () => formatMessage(messages.description),
	ogTitle: () => `${formatMessage(messages.title)} | MODNEX`,
	ogDescription: () => formatMessage(messages.description),
})
</script>

<style lang="scss" scoped>
.mnx-roadmap-page {
	min-height: min(72vh, 58rem);
	display: grid;
	place-items: center;
	padding: clamp(2rem, 6vw, 6rem) 1.25rem;
	background:
		radial-gradient(ellipse at 18% 18%, rgba(57, 184, 255, 0.13), transparent 30rem),
		radial-gradient(ellipse at 82% 72%, rgba(155, 114, 255, 0.14), transparent 32rem);
}
.mnx-roadmap-card {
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
.mnx-roadmap-logo { width: 4.5rem; height: 4.5rem; }
.mnx-roadmap-status {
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
	font-size: clamp(2rem, 5vw, 3.5rem);
	font-weight: 900;
	letter-spacing: -0.04em;
	background: linear-gradient(100deg, #fff, #83d9ff 52%, #b79aff);
	background-clip: text;
	-webkit-background-clip: text;
	color: transparent;
}
p { max-width: 39rem; margin: 0; line-height: 1.9; color: var(--mnx-muted, #a9b8d2); }
.mnx-roadmap-link {
	margin-top: 0.5rem;
	padding: 0.9rem 1.35rem;
	border-radius: 0.95rem;
	font-weight: 800;
	color: #06121e;
	background: linear-gradient(110deg, #54c7ff, #72eadd);
	box-shadow: 0 0 2rem rgba(57, 184, 255, 0.24);
}
</style>
