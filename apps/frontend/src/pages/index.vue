<template>
	<main class="mnx-home">
		<section class="mnx-home__hero">
			<div class="mnx-home__glow mnx-home__glow--one"></div>
			<div class="mnx-home__glow mnx-home__glow--two"></div>
			<div class="mnx-home__hero-card mnx-glass-panel">
				<div class="mnx-home__brand">
					<MODNEXAnimatedLogo class="mnx-home__logo" />
					<span>MODNEX</span>
				</div>
				<span class="mnx-home__eyebrow">{{ formatMessage(messages.eyebrow) }}</span>
				<h1>{{ formatMessage(messages.heading) }}</h1>
				<p class="mnx-home__intro">{{ formatMessage(messages.intro) }}</p>

				<form class="mnx-home__search mnx-glass-panel" role="search" @submit.prevent="runSearch">
					<label class="sr-only" for="mnx-home-search">{{ formatMessage(messages.searchLabel) }}</label>
					<SearchIcon class="mnx-home__search-icon" aria-hidden="true" />
					<input
						id="mnx-home-search"
						v-model="searchQuery"
						type="search"
						autocomplete="off"
						dir="auto"
						:placeholder="formatMessage(messages.searchPlaceholder)"
					/>
					<button type="submit" :disabled="isSearching">
						<SearchIcon aria-hidden="true" />
						{{ isSearching ? formatMessage(messages.searching) : formatMessage(messages.searchButton) }}
					</button>
				</form>

				<div v-if="hasSearched" class="mnx-home__search-state" aria-live="polite">
					<p v-if="searchError" class="mnx-home__error">{{ formatMessage(messages.searchError) }}</p>
					<p v-else-if="isSearching">{{ formatMessage(messages.searching) }}</p>
					<p v-else-if="searchResults.length === 0">{{ formatMessage(messages.noResults) }}</p>
					<div v-else class="mnx-home__search-results">
						<NuxtLink
							v-for="project in searchResults"
							:key="project.project_id"
							class="mnx-home__search-result mnx-glass-panel"
							:to="projectPath(project)"
						>
							<Avatar :src="project.icon_url" :alt="project.title" size="sm" />
							<span class="mnx-home__result-copy">
								<strong>{{ project.title }}</strong>
								<small>{{ project.description }}</small>
							</span>
							<CompassIcon class="mnx-home__result-arrow" aria-hidden="true" />
						</NuxtLink>
						<NuxtLink
							class="mnx-home__all-results"
							:to="{ path: '/discover/mods', query: { query: searchQuery.trim() } }"
						>
							{{ formatMessage(messages.allResults) }}
						</NuxtLink>
					</div>
				</div>

				<div class="mnx-home__categories" :aria-label="formatMessage(messages.categoriesLabel)">
					<NuxtLink
						v-for="category in categories"
						:key="category.key"
						:to="category.to"
						class="mnx-home__category"
					>
						{{ formatMessage(category.label) }}
						<span aria-hidden="true">↗</span>
					</NuxtLink>
				</div>

				<div class="mnx-home__actions">
					<ButtonLink type="colored" color="brand" size="xl" to="/discover/mods">
						<CompassIcon aria-hidden="true" />
						{{ formatMessage(messages.explore) }}
					</ButtonLink>
					<ButtonLink v-if="!auth.user" type="quiet" class="mnx-home__secondary-action" size="xl" to="/auth/sign-in">
						<LogInIcon aria-hidden="true" />
						{{ formatMessage(messages.signIn) }}
					</ButtonLink>
					<ButtonLink v-else type="quiet" class="mnx-home__secondary-action" size="xl" to="/dashboard/projects">
						<DashboardIcon aria-hidden="true" />
						{{ formatMessage(messages.dashboard) }}
					</ButtonLink>
				</div>
			</div>
		</section>

		<section class="mnx-home__featured">
			<div class="mnx-home__section-heading">
				<span>{{ formatMessage(messages.featuredEyebrow) }}</span>
				<h2>{{ formatMessage(messages.featuredTitle) }}</h2>
				<p>{{ formatMessage(messages.featuredIntro) }}</p>
			</div>

			<div v-if="featuredProjects.length" class="mnx-home__project-grid">
				<NuxtLink
					v-for="project in featuredProjects"
					:key="project.id"
					class="mnx-home__project mnx-glass-panel"
					:to="projectPath(project)"
				>
					<Avatar :src="project.icon_url" :alt="project.title" size="sm" />
					<div class="mnx-home__project-copy">
						<strong>{{ project.title }}</strong>
						<p>{{ project.description }}</p>
					</div>
					<span class="mnx-home__project-arrow" aria-hidden="true">↗</span>
				</NuxtLink>
			</div>
			<div v-else class="mnx-home__empty mnx-glass-panel">
				{{ formatMessage(messages.noFeaturedProjects) }}
			</div>
			<div class="mnx-home__browse-link">
				<NuxtLink to="/discover/mods">{{ formatMessage(messages.browseAll) }} <span aria-hidden="true">←</span></NuxtLink>
			</div>
		</section>

		<section class="mnx-home__features">
			<article class="mnx-home__feature mnx-glass-panel">
				<div class="mnx-home__feature-icon"><SearchIcon aria-hidden="true" /></div>
				<h3>{{ formatMessage(messages.featureSearchTitle) }}</h3>
				<p>{{ formatMessage(messages.featureSearchDescription) }}</p>
			</article>
			<article class="mnx-home__feature mnx-glass-panel">
				<div class="mnx-home__feature-icon"><CompassIcon aria-hidden="true" /></div>
				<h3>{{ formatMessage(messages.featureExploreTitle) }}</h3>
				<p>{{ formatMessage(messages.featureExploreDescription) }}</p>
			</article>
			<article class="mnx-home__feature mnx-glass-panel">
				<div class="mnx-home__feature-icon"><DashboardIcon aria-hidden="true" /></div>
				<h3>{{ formatMessage(messages.featureCreatorTitle) }}</h3>
				<p>{{ formatMessage(messages.featureCreatorDescription) }}</p>
			</article>
		</section>
	</main>
</template>

<script setup lang="ts">
import { CompassIcon, DashboardIcon, LogInIcon, SearchIcon } from '@modrinth/assets'
import { Avatar, ButtonLink, defineMessages, injectModrinthClient, useVIntl } from '@modrinth/ui'
import { ref } from 'vue'

import MODNEXAnimatedLogo from '~/components/MODNEXAnimatedLogo.vue'
import { homePageProjects } from '~/generated/state.json'

const { formatMessage } = useVIntl()
const { labrinth } = injectModrinthClient()
const auth = await useAuth()

const searchQuery = ref('')
type SearchResponse = Awaited<ReturnType<typeof labrinth.projects_v2.search>>
type SearchProject = NonNullable<SearchResponse['hits']>[number]
type ProjectRouteData = {
	project_type: string
	slug?: string | null
	project_id?: string | null
	id?: string | null
}

const searchResults = ref<SearchProject[]>([])
const isSearching = ref(false)
const hasSearched = ref(false)
const searchError = ref(false)
const featuredProjects = (homePageProjects ?? []).slice(0, 8)

function projectPath(project: ProjectRouteData) {
	return '/' + project.project_type + '/' + (project.slug || project.project_id || project.id)
}

const categoryLabels = defineMessages({
	mods: { id: 'modnex.home.category.mods', defaultMessage: 'Mods' },
	modpacks: { id: 'modnex.home.category.modpacks', defaultMessage: 'Modpacks' },
	shaders: { id: 'modnex.home.category.shaders', defaultMessage: 'Shaders' },
	resourcepacks: { id: 'modnex.home.category.resourcepacks', defaultMessage: 'Resource packs' },
	datapacks: { id: 'modnex.home.category.datapacks', defaultMessage: 'Datapacks' },
	plugins: { id: 'modnex.home.category.plugins', defaultMessage: 'Plugins' },
	servers: { id: 'modnex.home.category.servers', defaultMessage: 'Servers' },
})

const categories = [
	{ key: 'mods', to: '/discover/mods', label: categoryLabels.mods },
	{ key: 'modpacks', to: '/discover/modpacks', label: categoryLabels.modpacks },
	{ key: 'shaders', to: '/discover/shaders', label: categoryLabels.shaders },
	{ key: 'resourcepacks', to: '/discover/resourcepacks', label: categoryLabels.resourcepacks },
	{ key: 'datapacks', to: '/discover/datapacks', label: categoryLabels.datapacks },
	{ key: 'plugins', to: '/discover/plugins', label: categoryLabels.plugins },
	{ key: 'servers', to: '/discover/servers', label: categoryLabels.servers },
]

const messages = defineMessages({
	eyebrow: { id: 'modnex.home.eyebrow', defaultMessage: 'A new home for Minecraft creators' },
	heading: { id: 'modnex.home.heading', defaultMessage: 'Find your next Minecraft adventure.' },
	intro: {
		id: 'modnex.home.intro',
		defaultMessage: 'Explore trusted mods, modpacks, shaders and community projects — all in one place.',
	},
	searchLabel: { id: 'modnex.home.search.label', defaultMessage: 'Search Minecraft projects' },
	searchPlaceholder: {
		id: 'modnex.home.search.placeholder',
		defaultMessage: 'Search mods, modpacks, shaders and more...',
	},
	searchButton: { id: 'modnex.home.search.button', defaultMessage: 'Search' },
	searching: { id: 'modnex.home.searching', defaultMessage: 'Searching...' },
	searchError: { id: 'modnex.home.search.error', defaultMessage: 'Search failed. Please try again.' },
	noResults: { id: 'modnex.home.search.no-results', defaultMessage: 'No matching projects found.' },
	allResults: { id: 'modnex.home.search.all-results', defaultMessage: 'View all search results' },
	categoriesLabel: { id: 'modnex.home.categories.label', defaultMessage: 'Browse categories' },
	explore: { id: 'modnex.home.explore', defaultMessage: 'Explore projects' },
	signIn: { id: 'modnex.home.sign-in', defaultMessage: 'Sign in' },
	dashboard: { id: 'modnex.home.dashboard', defaultMessage: 'Open dashboard' },
	featuredEyebrow: { id: 'modnex.home.featured.eyebrow', defaultMessage: 'Community picks' },
	featuredTitle: { id: 'modnex.home.featured.title', defaultMessage: 'Projects worth discovering' },
	featuredIntro: {
		id: 'modnex.home.featured.intro',
		defaultMessage: 'A rotating selection of projects from the Minecraft community.',
	},
	noFeaturedProjects: {
		id: 'modnex.home.featured.empty',
		defaultMessage: 'Featured projects will appear here when available.',
	},
	browseAll: { id: 'modnex.home.browse-all', defaultMessage: 'Browse the full library' },
	featureSearchTitle: { id: 'modnex.home.feature.search.title', defaultMessage: 'Search with purpose' },
	featureSearchDescription: {
		id: 'modnex.home.feature.search.description',
		defaultMessage: 'Find projects by name and narrow your choices with real filters.',
	},
	featureExploreTitle: { id: 'modnex.home.feature.explore.title', defaultMessage: 'Explore every category' },
	featureExploreDescription: {
		id: 'modnex.home.feature.explore.description',
		defaultMessage: 'Browse mods, modpacks, shaders, resource packs, datapacks, plugins and servers.',
	},
	featureCreatorTitle: { id: 'modnex.home.feature.creator.title', defaultMessage: 'A place for creators' },
	featureCreatorDescription: {
		id: 'modnex.home.feature.creator.description',
		defaultMessage: 'Publish projects, manage versions and keep your community up to date.',
	},
})

async function runSearch() {
	const query = searchQuery.value.trim()
	if (!query) {
		await navigateTo('/discover/mods')
		return
	}

	hasSearched.value = true
	isSearching.value = true
	searchError.value = false
	try {
		const response = await labrinth.projects_v2.search({
			limit: 6,
			query,
			index: 'relevance',
		})
		searchResults.value = response?.hits ?? []
	} catch {
		searchResults.value = []
		searchError.value = true
	} finally {
		isSearching.value = false
	}
}
</script>

<style lang="scss" scoped>
.mnx-home {
	position: relative;
	isolation: isolate;
	width: min(100% - 2rem, 1440px);
	margin: 0 auto;
	padding-bottom: clamp(4rem, 8vw, 8rem);
}

.mnx-home__hero {
	position: relative;
	isolation: isolate;
	display: grid;
	place-items: center;
	min-height: min(72rem, calc(100vh - 5rem));
	padding: clamp(2.5rem, 8vw, 7rem) 0;
}

.mnx-home__glow {
	position: absolute;
	z-index: -1;
	width: min(55vw, 42rem);
	aspect-ratio: 1;
	border-radius: 50%;
	filter: blur(80px);
	opacity: 0.3;
	pointer-events: none;
}

.mnx-home__glow--one {
	inset: 2% auto auto 4%;
	background: #39b8ff;
}

.mnx-home__glow--two {
	inset: auto 2% 0 auto;
	background: #9b72ff;
}

.mnx-home__hero-card {
	position: relative;
	isolation: isolate;
	width: min(100%, 70rem);
	padding: clamp(2rem, 6vw, 5rem);
	overflow: hidden;
	border-radius: clamp(1.5rem, 3vw, 2.5rem);
	text-align: center;
	background:
		radial-gradient(ellipse at 50% 0%, rgba(80, 190, 255, 0.15), transparent 55%),
		linear-gradient(145deg, rgba(16, 25, 45, 0.84), rgba(8, 13, 26, 0.7));
	border: 1px solid rgba(164, 205, 255, 0.24);
	box-shadow:
		0 2.5rem 7rem rgba(0, 0, 0, 0.28),
		inset 0 1px rgba(255, 255, 255, 0.16),
		inset 0 -1px rgba(100, 180, 255, 0.08);
	backdrop-filter: blur(28px) saturate(170%);
	-webkit-backdrop-filter: blur(28px) saturate(170%);
}

.mnx-home__hero-card::before {
	position: absolute;
	inset: 0;
	z-index: -1;
	content: '';
	border-radius: inherit;
	background: linear-gradient(125deg, rgba(255, 255, 255, 0.12), transparent 30%, transparent 70%, rgba(155, 114, 255, 0.08));
	pointer-events: none;
}

.mnx-home__brand {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 0.8rem;
	margin-bottom: 1.25rem;
	color: #f4f7ff;
	font-size: 0.9rem;
	font-weight: 900;
	letter-spacing: 0.35em;
}

.mnx-home__logo {
	width: 3rem;
	height: 3rem;
	filter: drop-shadow(0 0 1.2rem rgba(57, 184, 255, 0.4));
}

.mnx-home__eyebrow,
.mnx-home__section-heading > span {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	padding: 0.45rem 0.9rem;
	border: 1px solid rgba(66, 231, 213, 0.25);
	border-radius: 999px;
	color: #76eedf;
	background: rgba(66, 231, 213, 0.07);
	font-size: 0.75rem;
	font-weight: 800;
	letter-spacing: 0.06em;
}

.mnx-home__hero h1 {
	max-width: 58rem;
	margin: 1.2rem auto 0.9rem;
	font-size: clamp(2.3rem, 6.5vw, 5.2rem);
	font-weight: 950;
	line-height: 1.18;
	letter-spacing: -0.045em;
	color: #f7f9ff;
	text-wrap: balance;
}

.mnx-home__intro {
	max-width: 47rem;
	margin: 0 auto;
	color: #b7c5dd;
	font-size: clamp(1rem, 1.7vw, 1.2rem);
	line-height: 2;
}

.mnx-home__search {
	display: flex;
	align-items: center;
	gap: 0.75rem;
	width: min(100%, 48rem);
	margin: 2.2rem auto 1.1rem;
	padding: 0.5rem;
	border-radius: 1.25rem;
	border: 1px solid rgba(142, 194, 255, 0.25);
	background: rgba(7, 13, 26, 0.62);
	box-shadow: 0 0.8rem 2.7rem rgba(0, 0, 0, 0.2), inset 0 1px rgba(255, 255, 255, 0.12);
}

.mnx-home__search-icon {
	flex: 0 0 auto;
	width: 1.2rem;
	height: 1.2rem;
	margin-inline-start: 0.8rem;
	color: #7fd8ff;
}

.mnx-home__search input {
	flex: 1 1 auto;
	width: 100%;
	min-width: 0;
	height: 3.2rem;
	border: 0;
	outline: 0;
	background: transparent;
	color: #f4f7ff;
	font: inherit;
	font-size: 1rem;
}

.mnx-home__search input::placeholder {
	color: #8d9bb4;
}

.mnx-home__search button {
	display: inline-flex;
	flex: 0 0 auto;
	align-items: center;
	justify-content: center;
	gap: 0.5rem;
	min-height: 3.1rem;
	padding: 0 1.3rem;
	border: 0;
	border-radius: 0.9rem;
	background: linear-gradient(110deg, #39b8ff, #76d9ff 48%, #9b72ff);
	color: #07111f;
	font-weight: 900;
	cursor: pointer;
	transition: transform 180ms ease, filter 180ms ease, box-shadow 180ms ease;
	box-shadow: 0 0.4rem 1.5rem rgba(57, 184, 255, 0.2);
}

.mnx-home__search button:hover:not(:disabled) {
	transform: translateY(-1px);
	filter: brightness(1.08);
	box-shadow: 0 0.6rem 1.8rem rgba(57, 184, 255, 0.28);
}

.mnx-home__search button:disabled {
	opacity: 0.6;
	cursor: progress;
}

.mnx-home__search button:focus-visible,
.mnx-home__category:focus-visible,
.mnx-home__project:focus-visible,
.mnx-home__search-result:focus-visible {
	outline: 2px solid #42e7d5;
	outline-offset: 3px;
}

.mnx-home__categories {
	display: flex;
	flex-wrap: wrap;
	justify-content: center;
	gap: 0.55rem;
	margin: 1.5rem auto 0;
}

.mnx-home__category {
	display: inline-flex;
	align-items: center;
	gap: 0.45rem;
	padding: 0.6rem 0.95rem;
	border: 1px solid rgba(157, 181, 220, 0.17);
	border-radius: 999px;
	background: rgba(255, 255, 255, 0.045);
	color: #c5d3e8;
	font-size: 0.88rem;
	font-weight: 700;
	text-decoration: none;
	transition: border-color 180ms ease, background 180ms ease, color 180ms ease, transform 180ms ease;
}

.mnx-home__category:hover {
	transform: translateY(-2px);
	border-color: rgba(57, 184, 255, 0.42);
	background: rgba(57, 184, 255, 0.1);
	color: #8bdcff;
}

.mnx-home__category span {
	color: #6bd8ef;
	font-size: 0.8rem;
}

.mnx-home__actions {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
	gap: 0.8rem;
	margin-top: 2rem;
}

.mnx-home__search-state {
	width: min(100%, 48rem);
	margin: 1.1rem auto 0;
	color: #c2d0e6;
	text-align: start;
}

.mnx-home__error {
	color: #ff9aab;
}

.mnx-home__search-results {
	display: grid;
	gap: 0.6rem;
}

.mnx-home__search-result {
	display: flex;
	align-items: center;
	gap: 0.85rem;
	padding: 0.85rem;
	border-radius: 1rem;
	color: #edf5ff;
	text-decoration: none;
	transition: transform 180ms ease, border-color 180ms ease;
}

.mnx-home__search-result:hover {
	transform: translateY(-2px);
	border-color: rgba(57, 184, 255, 0.4);
}

.mnx-home__result-copy {
	display: grid;
	flex: 1 1 auto;
	gap: 0.25rem;
	min-width: 0;
}

.mnx-home__result-copy strong {
	font-size: 0.95rem;
}

.mnx-home__result-copy small {
	overflow: hidden;
	color: #9eacc4;
	font-size: 0.8rem;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.mnx-home__result-arrow {
	width: 1rem;
	height: 1rem;
	color: #7bdcff;
}

.mnx-home__all-results {
	justify-self: center;
	padding: 0.65rem 1rem;
	color: #88d9ff;
	font-weight: 800;
}

.mnx-home__featured {
	padding: clamp(2rem, 5vw, 4rem) 0;
}

.mnx-home__section-heading {
	margin: 0 auto 2rem;
	text-align: center;
}

.mnx-home__section-heading h2 {
	margin: 1rem 0 0.4rem;
	color: #f4f7ff;
	font-size: clamp(1.8rem, 4vw, 3rem);
	font-weight: 900;
	letter-spacing: -0.04em;
}

.mnx-home__section-heading p {
	margin: 0 auto;
	color: #aab8d0;
	font-size: 1rem;
	line-height: 1.8;
}

.mnx-home__project-grid {
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 1rem;
}

.mnx-home__project {
	display: flex;
	align-items: flex-start;
	gap: 0.85rem;
	min-width: 0;
	padding: 1.1rem;
	border-radius: 1.25rem;
	color: #edf5ff;
	text-decoration: none;
	transition: transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease;
}

.mnx-home__project:hover {
	transform: translateY(-4px);
	border-color: rgba(57, 184, 255, 0.42);
	box-shadow: 0 1rem 2.8rem rgba(0, 0, 0, 0.22), 0 0 1.6rem rgba(57, 184, 255, 0.08);
}

.mnx-home__project-copy {
	display: grid;
	gap: 0.35rem;
	min-width: 0;
}

.mnx-home__project-copy strong {
	overflow: hidden;
	font-size: 0.95rem;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.mnx-home__project-copy p {
	display: -webkit-box;
	overflow: hidden;
	margin: 0;
	color: #9eacc4;
	font-size: 0.78rem;
	line-height: 1.55;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 2;
}

.mnx-home__project-arrow {
	margin-inline-start: auto;
	color: #78d9ff;
}

.mnx-home__empty {
	padding: 2rem;
	border-radius: 1.25rem;
	color: #bac8de;
	text-align: center;
}

.mnx-home__browse-link {
	margin-top: 1.5rem;
	text-align: center;
}

.mnx-home__browse-link a {
	color: #85d9ff;
	font-weight: 800;
	text-decoration: none;
}

.mnx-home__features {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 1rem;
	padding-top: 2rem;
}

.mnx-home__feature {
	padding: 1.6rem;
	border-radius: 1.35rem;
	background: linear-gradient(145deg, rgba(20, 32, 54, 0.68), rgba(11, 17, 31, 0.54));
}

.mnx-home__feature-icon {
	display: grid;
	place-items: center;
	width: 2.8rem;
	height: 2.8rem;
	margin-bottom: 1.1rem;
	border: 1px solid rgba(57, 184, 255, 0.25);
	border-radius: 0.9rem;
	background: rgba(57, 184, 255, 0.1);
	color: #8bdcff;
}

.mnx-home__feature-icon svg {
	width: 1.3rem;
	height: 1.3rem;
}

.mnx-home__feature h3 {
	margin: 0 0 0.5rem;
	color: #f2f6ff;
	font-size: 1.1rem;
	font-weight: 850;
}

.mnx-home__feature p {
	margin: 0;
	color: #aab8d0;
	font-size: 0.9rem;
	line-height: 1.8;
}

@media (max-width: 1024px) {
	.mnx-home__project-grid {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}

@media (max-width: 640px) {
	.mnx-home {
		width: min(100% - 1rem, 1440px);
	}

	.mnx-home__hero {
		min-height: unset;
		padding: 2.5rem 0;
	}

	.mnx-home__hero-card {
		padding: 1.5rem 1rem;
		border-radius: 1.35rem;
	}

	.mnx-home__brand {
		font-size: 0.75rem;
		letter-spacing: 0.22em;
	}

	.mnx-home__logo {
		width: 2.4rem;
		height: 2.4rem;
	}

	.mnx-home__search {
		flex-wrap: wrap;
		padding: 0.55rem;
	}

	.mnx-home__search-icon {
		margin-inline-start: 0.3rem;
	}

	.mnx-home__search input {
		flex-basis: calc(100% - 3rem);
		height: 2.8rem;
	}

	.mnx-home__search button {
		width: 100%;
	}

	.mnx-home__project-grid,
	.mnx-home__features {
		grid-template-columns: 1fr;
	}
}

@media (prefers-reduced-motion: reduce) {
	.mnx-home__search button,
	.mnx-home__category,
	.mnx-home__project,
	.mnx-home__search-result {
		transition: none;
	}
}
</style>
