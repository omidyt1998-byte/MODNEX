<template>
	<div v-if="allTags.length > 0" class="mnx-project-panel mnx-project-panel--tags flex flex-col gap-3">
		<h2 class="mnx-project-panel__title text-lg m-0">{{ formatMessage(messages.title) }}</h2>
		<div class="flex flex-wrap gap-2">
			<TagItem
				v-for="tag in allTags"
				:key="tag"
				:action="props.project.actualProjectType ? () => handleClickTag(tag) : undefined"
			>
				<FormattedTag :tag="tag" />
			</TagItem>
		</div>
	</div>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

import { defineMessages, useVIntl } from '../../composables'
import FormattedTag from '../base/FormattedTag.vue'
import TagItem from '../base/TagItem.vue'

const router = useRouter()

const handleClickTag = (tag: string) => {
	if (!props.project.actualProjectType) return

	const projectType =
		props.project.actualProjectType === 'minecraft_java_server'
			? 'server'
			: props.project.actualProjectType

	const params = projectType === 'server' ? `sc=${tag}` : `f=categories:${tag}`

	router.push(`/discover/${projectType}?${params}`)
}

const props = defineProps<{
	project: {
		categories: string[]
		additional_categories: string[]
		actualProjectType?: string
	}
}>()

const { formatMessage } = useVIntl()

const messages = defineMessages({
	title: {
		id: 'project.about.tags.title',
		defaultMessage: 'Tags',
	},
})

const allTags = computed(() => [
	...props.project.categories,
	...props.project.additional_categories,
])
</script>

<style scoped>
.mnx-project-panel {
	position: relative;
	overflow: hidden;
	padding: 1.15rem !important;
	border: 1px solid color-mix(in srgb, var(--color-brand) 18%, var(--color-button-border)) !important;
	border-radius: 1.15rem !important;
	background:
		radial-gradient(ellipse at 100% 0%, color-mix(in srgb, var(--color-brand) 10%, transparent), transparent 60%),
		linear-gradient(145deg, color-mix(in srgb, var(--color-surface-2) 96%, transparent), var(--color-surface-1)) !important;
	box-shadow: 0 12px 34px rgb(0 0 0 / 10%), inset 0 1px 0 rgb(255 255 255 / 4%);
}
.mnx-project-panel::before {
	position: absolute;
	inset: 0 auto 0 0;
	width: 3px;
	background: linear-gradient(180deg, var(--color-brand), transparent 85%);
	content: '';
}
.mnx-project-panel__title { font-weight: 800 !important; letter-spacing: -.025em; }
.mnx-project-panel :deep(button), .mnx-project-panel :deep(a) {
	border-radius: 999px;
	transition: transform 160ms ease, background 160ms ease;
}
.mnx-project-panel :deep(button:hover), .mnx-project-panel :deep(a:hover) { transform: translateY(-2px); }
</style>
