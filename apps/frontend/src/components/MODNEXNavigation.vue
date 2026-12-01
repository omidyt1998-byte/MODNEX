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
	menuEyebrow: { id: 'modnex.nav.menu-eyebrow', defaultMessage: 'EXPLORE THE COMMUNITY' },
	menuDescription: { id: 'modnex.nav.menu-description', defaultMessage: 'Find the right content for your next Minecraft world.' },
	modsDescription: { id: 'modnex.nav.mods-description', defaultMessage: 'Gameplay changes, utilities and new mechanics' },
	modpacksDescription: { id: 'modnex.nav.modpacks-description', defaultMessage: 'Curated collections and complete experiences' },
	shadersDescription: { id: 'modnex.nav.shaders-description', defaultMessage: 'Lighting, atmosphere and visual upgrades' },
	resourcepacksDescription: { id: 'modnex.nav.resourcepacks-description', defaultMessage: 'Textures, sounds and visual styles' },
	datapacksDescription: { id: 'modnex.nav.datapacks-description', defaultMessage: 'Customize worlds with data-driven features' },
	pluginsDescription: { id: 'modnex.nav.plugins-description', defaultMessage: 'Extend and customize server gameplay' },
	serversDescription: { id: 'modnex.nav.servers-description', defaultMessage: 'Discover multiplayer communities' },
})

const categories = computed(() => [
	{ to: '/discover/mods', label: formatMessage(messages.mods), description: formatMessage(messages.modsDescription), icon: BoxIcon, accent: 'mods' },
	{ to: '/discover/modpacks', label: formatMessage(messages.modpacks), description: formatMessage(messages.modpacksDescription), icon: PackageOpenIcon, accent: 'modpacks' },
	{ to: '/discover/shaders', label: formatMessage(messages.shaders), description: formatMessage(messages.shadersDescription), icon: GlassesIcon, accent: 'shaders' },
	{ to: '/discover/resourcepacks', label: formatMessage(messages.resourcepacks), description: formatMessage(messages.resourcepacksDescription), icon: PaintbrushIcon, accent: 'resourcepacks' },
	{ to: '/discover/datapacks', label: formatMessage(messages.datapacks), description: formatMessage(messages.datapacksDescription), icon: BracesIcon, accent: 'datapacks' },
	{ to: '/discover/plugins', label: formatMessage(messages.plugins), description: formatMessage(messages.pluginsDescription), icon: PlugIcon, accent: 'plugins' },
	{ to: '/discover/servers', label: formatMessage(messages.servers), description: formatMessage(messages.serversDescription), icon: ServerIcon, accent: 'servers' },
])

const isDiscovering = computed(() => route.path.startsWith('/discover/'))
const projectPathPrefixes: Record<string, string[]> = {
	'/discover/mods': ['/mod/'],
	'/discover/modpacks': ['/modpack/'],
	'/discover/shaders': ['/shader/'],
	'/discover/resourcepacks': ['/resourcepack/'],
	'/discover/datapacks': ['/datapack/'],
	'/discover/plugins': ['/plugin/'],
	'/discover/servers': ['/server/', '/servers/'],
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
			class="mnx-nav__link mnx-nav__discover"
			:class="{ 'is-active': isDiscovering }"
		>
			<span class="mnx-nav__icon"><CompassIcon aria-hidden="true" /></span>
			<span>{{ formatMessage(messages.discover) }}</span>
		</NuxtLink>

		<details ref="categoryMenu" class="mnx-nav__dropdown">
			<summary class="mnx-nav__link" :class="{ 'is-active': isDiscovering }">
				<span>{{ formatMessage(messages.categories) }}</span>
				<DropdownIcon aria-hidden="true" class="mnx-nav__chevron" />
			</summary>
			<div class="mnx-nav__panel">
				<div class="mnx-nav__panel-heading">
					<span class="mnx-nav__eyebrow">{{ formatMessage(messages.menuEyebrow) }}</span>
					<p>{{ formatMessage(messages.menuDescription) }}</p>
				</div>
				<div class="mnx-nav__category-grid">
					<NuxtLink
						v-for="category in categories"
						:key="category.to"
						:to="category.to"
						class="mnx-nav__category"
						:class="[{ 'is-active': isCategoryActive(category.to) }, `mnx-nav__category--${category.accent}`]"
					>
						<span class="mnx-nav__category-icon"><component :is="category.icon" aria-hidden="true" /></span>
						<span class="mnx-nav__category-copy">
							<strong>{{ category.label }}</strong>
							<small>{{ category.description }}</small>
						</span>
						<span class="mnx-nav__category-arrow" aria-hidden="true">↗</span>
					</NuxtLink>
				</div>
			</div>
		</details>

		<NuxtLink
			to="/dashboard/projects"
			class="mnx-nav__link mnx-nav__creators"
			:class="{ 'is-active': route.path.startsWith('/dashboard/projects') }"
		>
			<span>{{ formatMessage(messages.creators) }}</span>
		</NuxtLink>
	</nav>
</template>

<style scoped>
.mnx-nav {
	position: relative;
	z-index: 50;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: .42rem;
	min-width: 0;
	padding: .34rem;
	border: 1px solid color-mix(in srgb, var(--color-brand) 19%, var(--color-button-border));
	border-radius: 1.25rem;
	background:
		linear-gradient(135deg, color-mix(in srgb, var(--color-surface-2) 94%, transparent), color-mix(in srgb, var(--color-surface-1) 90%, transparent));
	box-shadow: 0 10px 32px rgb(0 0 0 / 15%), inset 0 1px 0 rgb(255 255 255 / 5%);
	backdrop-filter: blur(20px) saturate(145%);
	-webkit-backdrop-filter: blur(20px) saturate(145%);
	font-size: .9rem;
}
.mnx-nav__link {
	position: relative;
	display: inline-flex;
	min-height: 2.8rem;
	align-items: center;
	justify-content: center;
	gap: .58rem;
	border: 1px solid transparent;
	border-radius: .92rem;
	padding: .58rem .95rem;
	color: var(--color-secondary);
	font-weight: 720;
	text-decoration: none;
	white-space: nowrap;
	transition: color 180ms ease, background 180ms ease, border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease;
	cursor: pointer;
	list-style: none;
}
.mnx-nav__link :deep(svg) { width: 1.08rem; height: 1.08rem; flex: 0 0 auto; }
.mnx-nav__link:hover, .mnx-nav__link.is-active, .mnx-nav__dropdown[open] > .mnx-nav__link {
	border-color: color-mix(in srgb, var(--color-brand) 34%, transparent);
	background: linear-gradient(135deg, color-mix(in srgb, var(--color-brand) 20%, var(--color-surface-2)), color-mix(in srgb, var(--color-brand) 8%, var(--color-surface-2)));
	color: var(--color-contrast);
	box-shadow: inset 0 1px 0 rgb(255 255 255 / 8%), 0 4px 14px color-mix(in srgb, var(--color-brand) 10%, transparent);
}
.mnx-nav__link:active { transform: scale(.97); }
.mnx-nav__icon {
	display: grid;
	width: 1.75rem;
	height: 1.75rem;
	place-items: center;
	border-radius: .6rem;
	background: color-mix(in srgb, var(--color-brand) 18%, transparent);
	color: var(--color-brand);
}
.mnx-nav__dropdown { position: relative; }
.mnx-nav__dropdown > summary::-webkit-details-marker { display: none; }
.mnx-nav__chevron { opacity: .7; transition: transform 180ms ease; }
.mnx-nav__dropdown[open] .mnx-nav__chevron { transform: rotate(180deg); }
.mnx-nav__panel {
	position: absolute;
	top: calc(100% + .8rem);
	right: 0;
	z-index: 100;
	width: min(39rem, calc(100vw - 2rem));
	padding: .9rem;
	border: 1px solid color-mix(in srgb, var(--color-brand) 25%, var(--color-button-border));
	border-radius: 1.35rem;
	background:
		radial-gradient(ellipse at 100% 0%, color-mix(in srgb, var(--color-brand) 15%, transparent), transparent 55%),
		color-mix(in srgb, var(--color-surface-1) 94%, transparent);
	box-shadow: 0 24px 70px rgb(0 0 0 / 35%), inset 0 1px 0 rgb(255 255 255 / 6%);
	backdrop-filter: blur(28px) saturate(160%);
	-webkit-backdrop-filter: blur(28px) saturate(160%);
	animation: mnx-menu-in 160ms ease-out both;
}
.mnx-nav__panel-heading { padding: .45rem .55rem .85rem; border-bottom: 1px solid var(--color-button-border); }
.mnx-nav__eyebrow { color: var(--color-brand); font-size: .68rem; font-weight: 850; letter-spacing: .13em; }
.mnx-nav__panel-heading p { margin: .35rem 0 0; color: var(--color-secondary); font-size: .82rem; }
.mnx-nav__category-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .45rem; padding-top: .75rem; }
.mnx-nav__category {
	position: relative;
	display: flex;
	min-width: 0;
	min-height: 4.65rem;
	align-items: center;
	gap: .7rem;
	padding: .72rem;
	border: 1px solid transparent;
	border-radius: .95rem;
	color: var(--color-secondary);
	text-decoration: none;
	transition: transform 160ms ease, border-color 160ms ease, background 160ms ease, color 160ms ease;
}
.mnx-nav__category:hover, .mnx-nav__category.is-active {
	transform: translateY(-2px);
	border-color: color-mix(in srgb, var(--color-brand) 30%, transparent);
	background: color-mix(in srgb, var(--color-brand) 11%, var(--color-surface-2));
	color: var(--color-contrast);
}
.mnx-nav__category-icon {
	display: grid;
	width: 2.55rem;
	height: 2.55rem;
	flex: 0 0 auto;
	place-items: center;
	border: 1px solid color-mix(in srgb, var(--color-brand) 22%, transparent);
	border-radius: .8rem;
	background: color-mix(in srgb, var(--color-brand) 12%, var(--color-surface-2));
	color: var(--color-brand);
}
.mnx-nav__category-icon :deep(svg) { width: 1.2rem; height: 1.2rem; }
.mnx-nav__category-copy { display: flex; min-width: 0; flex: 1; flex-direction: column; gap: .22rem; }
.mnx-nav__category-copy strong { color: var(--color-contrast); font-size: .88rem; font-weight: 800; }
.mnx-nav__category-copy small { overflow: hidden; color: var(--color-secondary); font-size: .7rem; line-height: 1.4; text-overflow: ellipsis; }
.mnx-nav__category-arrow { align-self: flex-start; color: var(--color-secondary); font-size: .8rem; opacity: .6; }
@keyframes mnx-menu-in { from { opacity: 0; transform: translateY(-6px) scale(.985); } to { opacity: 1; transform: translateY(0) scale(1); } }
@media (max-width: 640px) {
	.mnx-nav { justify-content: flex-start; max-width: 100%; gap: .2rem; padding: .25rem; }
	.mnx-nav__link { min-height: 2.55rem; padding: .48rem .65rem; font-size: .78rem; }
	.mnx-nav__panel { position: fixed; top: auto; right: 1rem; left: 1rem; width: auto; max-height: min(72vh, 36rem); overflow-y: auto; }
	.mnx-nav__category-grid { grid-template-columns: 1fr; }
	.mnx-nav__category { min-height: 4.1rem; }
}
@media (prefers-reduced-motion: reduce) {
	.mnx-nav *, .mnx-nav *::before, .mnx-nav *::after { animation-duration: .01ms !important; transition-duration: .01ms !important; }
}
</style>
