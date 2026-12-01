<script setup lang="ts">
import { defineMessages, useVIntl } from '@modrinth/ui'

import MODNEXLogo from '~/components/MODNEXLogo.vue'

const { formatMessage } = useVIntl()

const messages = defineMessages({
	tagline: {
		id: 'modnex.footer.tagline',
		defaultMessage: 'A home for Minecraft mods, modpacks, shaders and community-made creations.',
	},
	discover: {
		id: 'modnex.footer.discover',
		defaultMessage: 'Discover',
	},
	creators: {
		id: 'modnex.footer.creators',
		defaultMessage: 'Creators',
	},
	tools: {
		id: 'modnex.footer.tools',
		defaultMessage: 'Tools',
	},
	resources: {
		id: 'modnex.footer.resources',
		defaultMessage: 'Resources',
	},
	projects: {
		id: 'modnex.footer.projects',
		defaultMessage: 'Your projects',
	},
	organizations: {
		id: 'modnex.footer.organizations',
		defaultMessage: 'Organizations',
	},
	signUp: {
		id: 'modnex.footer.sign-up',
		defaultMessage: 'Create an account',
	},
	launcher: {
		id: 'modnex.footer.launcher',
		defaultMessage: 'MODNEX App',
	},
	hosting: {
		id: 'modnex.footer.hosting',
		defaultMessage: 'Server hosting',
	},
	news: {
		id: 'modnex.footer.news',
		defaultMessage: 'News',
	},
	changelog: {
		id: 'modnex.footer.changelog',
		defaultMessage: 'Changelog',
	},
	source: {
		id: 'modnex.footer.source',
		defaultMessage: 'Source code',
	},
	api: {
		id: 'modnex.footer.api',
		defaultMessage: 'Modrinth API documentation',
	},
	disclaimer: {
		id: 'modnex.footer.disclaimer',
		defaultMessage: 'MODNEX is an independent community fork and is not affiliated with Mojang, Microsoft, or Rinth, Inc.',
	},
	poweredBy: {
		id: 'modnex.footer.powered-by',
		defaultMessage: 'Project data powered by the Modrinth API.',
	},
})

const year = new Date().getFullYear()
</script>

<template>
	<footer class="mnx-footer">
		<div class="mnx-footer__columns">
			<div class="mnx-footer__column mnx-footer__brand">
				<NuxtLink to="/" aria-label="MODNEX home">
					<MODNEXLogo class="h-9 w-fit" />
				</NuxtLink>
				<p class="max-w-sm text-sm leading-6 text-secondary">{{ formatMessage(messages.tagline) }}</p>
				<p class="max-w-sm text-xs leading-5 text-secondary">{{ formatMessage(messages.disclaimer) }}</p>
			</div>
			<div class="mnx-footer__column">
				<h3>{{ formatMessage(messages.discover) }}</h3>
				<NuxtLink to="/discover/mods">Mods</NuxtLink>
				<NuxtLink to="/discover/modpacks">Modpacks</NuxtLink>
				<NuxtLink to="/discover/shaders">Shaders</NuxtLink>
				<NuxtLink to="/discover/resourcepacks">Resource packs</NuxtLink>
				<NuxtLink to="/discover/datapacks">Datapacks</NuxtLink>
				<NuxtLink to="/discover/plugins">Plugins</NuxtLink>
				<NuxtLink to="/discover/servers">Servers</NuxtLink>
			</div>
			<div class="mnx-footer__column">
				<h3>{{ formatMessage(messages.creators) }}</h3>
				<NuxtLink to="/dashboard/projects">{{ formatMessage(messages.projects) }}</NuxtLink>
				<NuxtLink to="/dashboard/organizations">{{ formatMessage(messages.organizations) }}</NuxtLink>
				<NuxtLink to="/auth/sign-up">{{ formatMessage(messages.signUp) }}</NuxtLink>
			</div>
			<div class="mnx-footer__column">
				<h3>{{ formatMessage(messages.tools) }}</h3>
				<NuxtLink to="/app">{{ formatMessage(messages.launcher) }}</NuxtLink>
				<NuxtLink to="/hosting">{{ formatMessage(messages.hosting) }}</NuxtLink>
				<NuxtLink to="/discover">{{ formatMessage(messages.discover) }}</NuxtLink>
			</div>
			<div class="mnx-footer__column">
				<h3>{{ formatMessage(messages.resources) }}</h3>
				<NuxtLink to="/news">{{ formatMessage(messages.news) }}</NuxtLink>
				<NuxtLink to="/news/changelog">{{ formatMessage(messages.changelog) }}</NuxtLink>
				<a href="https://docs.modrinth.com/api/" target="_blank" rel="noopener noreferrer">{{ formatMessage(messages.api) }}</a>
				<a href="https://github.com/omidyt1998-byte/MODNEX" target="_blank" rel="noopener noreferrer">{{ formatMessage(messages.source) }}</a>
			</div>
		</div>
		<div class="mnx-footer__bottom">
			<span>© {{ year }} MODNEX · {{ formatMessage(messages.poweredBy) }}</span>
			<span>{{ formatMessage(messages.disclaimer) }}</span>
		</div>
	</footer>
</template>
