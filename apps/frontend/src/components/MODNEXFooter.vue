<script setup lang="ts">
import { defineMessages, injectI18n, useVIntl } from '@modrinth/ui'

import MODNEXLogo from '~/components/MODNEXLogo.vue'

const { formatMessage } = useVIntl()
const { locale, setLocale } = injectI18n()

function toggleLocale() {
	void setLocale(locale.value === 'fa-IR' ? 'en-US' : 'fa-IR')
}

const messages = defineMessages({
	mods: { id: 'modnex.footer.mods', defaultMessage: 'Mods' },
	modpacks: { id: 'modnex.footer.modpacks', defaultMessage: 'Modpacks' },
	shaders: { id: 'modnex.footer.shaders', defaultMessage: 'Shaders' },
	resourcepacks: { id: 'modnex.footer.resourcepacks', defaultMessage: 'Resource packs' },
	datapacks: { id: 'modnex.footer.datapacks', defaultMessage: 'Datapacks' },
	plugins: { id: 'modnex.footer.plugins', defaultMessage: 'Plugins' },
	servers: { id: 'modnex.footer.servers', defaultMessage: 'Servers' },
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
		defaultMessage: 'Upstream API documentation (Modrinth)',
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
				<NuxtLink to="/discover/mods">{{ formatMessage(messages.mods) }}</NuxtLink>
				<NuxtLink to="/discover/modpacks">{{ formatMessage(messages.modpacks) }}</NuxtLink>
				<NuxtLink to="/discover/shaders">{{ formatMessage(messages.shaders) }}</NuxtLink>
				<NuxtLink to="/discover/resourcepacks">{{ formatMessage(messages.resourcepacks) }}</NuxtLink>
				<NuxtLink to="/discover/datapacks">{{ formatMessage(messages.datapacks) }}</NuxtLink>
				<NuxtLink to="/discover/plugins">{{ formatMessage(messages.plugins) }}</NuxtLink>
				<NuxtLink to="/discover/servers">{{ formatMessage(messages.servers) }}</NuxtLink>
			</div>
			<div class="mnx-footer__column">
				<h3>{{ formatMessage(messages.creators) }}</h3>
				<NuxtLink to="/dashboard/projects">{{ formatMessage(messages.projects) }}</NuxtLink>
				<NuxtLink to="/dashboard/organizations">{{ formatMessage(messages.organizations) }}</NuxtLink>
				<NuxtLink to="/auth/sign-up">{{ formatMessage(messages.signUp) }}</NuxtLink>
			</div>
			<div class="mnx-footer__column">
				<h3>{{ formatMessage(messages.tools) }}</h3>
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
			<button class="mnx-language-toggle" type="button" @click="toggleLocale">
				{{ locale === 'fa-IR' ? 'English' : 'فارسی' }}
			</button>
		</div>
		<div class="mnx-footer__signature" aria-label="Created by OMIDXYT">BY OMIDXYT</div>
	</footer>
</template>
