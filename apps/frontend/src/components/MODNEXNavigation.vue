<script setup lang="ts">
import {
	BoxIcon,
	BracesIcon,
	CompassIcon,
	GlassesIcon,
	PackageOpenIcon,
	PaintbrushIcon,
	PlugIcon,
	ServerIcon,
	DropdownIcon,
} from '@modrinth/assets'
import { defineMessages, useVIntl } from '@modrinth/ui'
import { computed, ref, watch } from 'vue'

const route = useRoute()
const { formatMessage } = useVIntl()
const categoryMenu = ref<HTMLDetailsElement | null>(null)

const messages = defineMessages({
	discover: { id: 'modnex.nav.discover', defaultMessage: 'Discover' },
	categories: { id: 'modnex.nav.categories', defaultMessage: 'Categories' },
	mods: { id: 'modnex.nav.mods', defaultMessage: 'Mods' },
	modpacks: { id: 'modnex.nav.modpacks', defaultMessage: 'Modpacks' },
	shaders: { id: 'modnex.nav.shaders', defaultMessage: 'Shaders' },
	resourcepacks: { id: 'modnex.nav.resourcepacks', defaultMessage: 'Resource packs' },
	datapacks: { id: 'modnex.nav.datapacks', defaultMessage: 'Datapacks' },
	plugins: { id: 'modnex.nav.plugins', defaultMessage: 'Plugins' },
	servers: { id: 'modnex.nav.servers', defaultMessage: 'Servers' },
	creators: { id: 'modnex.nav.creators', defaultMessage: 'Creators' },
})

const categories = computed(() => [
	{ to: '/discover/mods', label: formatMessage(messages.mods), icon: BoxIcon },
	{ to: '/discover/modpacks', label: formatMessage(messages.modpacks), icon: PackageOpenIcon },
	{ to: '/discover/shaders', label: formatMessage(messages.shaders), icon: GlassesIcon },
	{ to: '/discover/resourcepacks', label: formatMessage(messages.resourcepacks), icon: PaintbrushIcon },
	{ to: '/discover/datapacks', label: formatMessage(messages.datapacks), icon: BracesIcon },
	{ to: '/discover/plugins', label: formatMessage(messages.plugins), icon: PlugIcon },
	{ to: '/discover/servers', label: formatMessage(messages.servers), icon: ServerIcon },
])

const isDiscovering = computed(() => route.path.startsWith('/discover/'))
const projectPathPrefixes: Record<string, string[]> = {
	'/discover/mods': ['/mod/', '/plugin/', '/datapack/'],
	'/discover/modpacks': ['/modpack/'],
	'/discover/shaders': ['/shader/'],
	'/discover/resourcepacks': ['/resourcepack/'],
	'/discover/datapacks': ['/datapack/'],
	'/discover/plugins': ['/plugin/'],
	'/discover/servers': ['/server/'],
}

const isCategoryActive = (path: string) =>
	route.path.startsWith(path) ||
	(projectPathPrefixes[path] ?? []).some((prefix) => route.path.startsWith(prefix))

watch(
	() => route.fullPath,
	() => categoryMenu.value?.removeAttribute('open'),
)
</script>

<template>
	<nav class="mnx-nav" aria-label="MODNEX navigation" dir="rtl">
		<NuxtLink
			to="/discover/mods"
			class="mnx-nav__link"
			:class="{ 'is-active': isDiscovering }"
		>
			<CompassIcon aria-hidden="true" />
			<span>{{ formatMessage(messages.discover) }}</span>
		</NuxtLink>

		<details ref="categoryMenu" class="mnx-nav__dropdown">
			<summary class="mnx-nav__link" :class="{ 'is-active': isDiscovering }">
				<span>{{ formatMessage(messages.categories) }}</span>
				<DropdownIcon aria-hidden="true" class="mnx-nav__chevron" />
			</summary>
			<div class="mnx-nav__panel">
				<NuxtLink
					v-for="category in categories"
					:key="category.to"
					:to="category.to"
					class="mnx-nav__category"
					:class="{ 'is-active': isCategoryActive(category.to) }"
				>
					<component :is="category.icon" aria-hidden="true" />
					<span>{{ category.label }}</span>
				</NuxtLink>
			</div>
		</details>

		<NuxtLink to="/dashboard/projects" class="mnx-nav__link">
			<span>{{ formatMessage(messages.creators) }}</span>
		</NuxtLink>
	</nav>
</template>

<style scoped>
.mnx-nav {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 0.4rem;
	min-width: 0;
	font-size: 0.9rem;
}

.mnx-nav__link {
	position: relative;
	display: inline-flex;
	min-height: 2.65rem;
	align-items: center;
	justify-content: center;
	gap: 0.55rem;
	border: 1px solid transparent;
	border-radius: 0.95rem;
	padding: 0.55rem 0.85rem;
	color: var(--color-secondary);
	font-weight: 650;
	text-decoration: none;
	white-space: nowrap;
	transition:
		color 160ms ease,
		background 160ms ease,
		border-color 160ms ease,
		transform 160ms ease;
	cursor: pointer;
	list-style: none;
}

.mnx-nav__link :deep(svg) {
	width: 1.05rem;
	height: 1.05rem;
	flex: 0 0 auto;
}

.mnx-nav__link:hover,
.mnx-nav__link.is-active,
.mnx-nav__dropdown[open] > .mnx-nav__link {
	border-color: color-mix(in srgb, var(--color-brand) 22%, transparent);
	background: color-mix(in srgb, var(--color-brand) 12%, var(--color-surface-2));
	color: var(--color-contrast);
}

.mnx-nav__link:active {
	transform: scale(0.97);
}

.mnx-nav__dropdown {
	position: relative;
}

.mnx-nav__dropdown > summary::-webkit-details-marker {
	display: none;
}

.mnx-nav__chevron {
	transition: transform 160ms ease;
}

.mnx-nav__dropdown[open] .mnx-nav__chevron {
	transform: rotate(180deg);
}

.mnx-nav__panel {
	position: absolute;
	top: calc(100% + 0.65rem);
	right: 0;
	z-index: 60;
	display: grid;
	width: min(21rem, 80vw);
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 0.35rem;
	padding: 0.65rem;
	border: 1px solid var(--color-button-border);
	border-radius: 1.25rem;
	background: color-mix(in srgb, var(--color-surface-1) 82%, transparent);
	box-shadow: 0 1.2rem 3rem rgb(0 0 0 / 22%);
	backdrop-filter: blur(24px) saturate(145%);
	-webkit-backdrop-filter: blur(24px) saturate(145%);
}

.mnx-nav__category {
	display: flex;
	min-width: 0;
	align-items: center;
	gap: 0.6rem;
	border: 1px solid transparent;
	border-radius: 0.85rem;
	padding: 0.75rem 0.65rem;
	color: var(--color-secondary);
	font-size: 0.88rem;
	font-weight: 600;
	text-decoration: none;
	transition:
		background 150ms ease,
		color 150ms ease,
		border-color 150ms ease;
}

.mnx-nav__category :deep(svg) {
	width: 1.1rem;
	height: 1.1rem;
	flex: 0 0 auto;
}

.mnx-nav__category:hover,
.mnx-nav__category.is-active {
	border-color: color-mix(in srgb, var(--color-brand) 24%, transparent);
	background: color-mix(in srgb, var(--color-brand) 12%, transparent);
	color: var(--color-contrast);
}

@media (prefers-reduced-motion: reduce) {
	.mnx-nav__link,
	.mnx-nav__chevron,
	.mnx-nav__category {
		transition: none;
	}
}
</style>
