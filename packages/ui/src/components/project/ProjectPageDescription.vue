<template>
	<div class="mnx-description">
		<div class="mnx-description__toolbar" dir="rtl">
			<div class="mnx-description__label">
				<span class="mnx-description__sparkle" aria-hidden="true">✦</span>
				<span>{{ formatMessage(messages.languageTools) }}</span>
			</div>
			<div class="mnx-description__actions">
				<button
					v-if="!showTranslation"
					type="button"
					class="mnx-description__button"
					:disabled="isTranslating || !description"
					@click="translateDescription"
				>
					<span aria-hidden="true">文</span>
					{{ formatMessage(isTranslating ? messages.translating : messages.translateToPersian) }}
				</button>
				<button
					v-else
					type="button"
					class="mnx-description__button mnx-description__button--secondary"
					@click="showTranslation = false"
				>
					{{ formatMessage(messages.showOriginal) }}
				</button>
			</div>
		</div>

		<p v-if="translationError" class="mnx-description__error" role="status">
			{{ formatMessage(messages.translationError) }}
		</p>
		<div
			v-if="showTranslation && translatedDescription"
			class="markdown-body mnx-description__content mnx-description__content--translated"
			dir="rtl"
			lang="fa"
			v-html="renderHighlightedString(translatedDescription)"
		/>
		<div
			v-else
			class="markdown-body mnx-description__content"
			:dir="showTranslation ? 'rtl' : 'auto'"
			v-html="renderHighlightedString(description ?? '')"
		/>
	</div>
</template>

<script setup lang="ts">
import { defineMessages, useVIntl } from '../../composables/i18n'
import { renderHighlightedString } from '@modrinth/utils'
import { ref, watch } from 'vue'

const props = withDefaults(
	defineProps<{
		description: string
	}>(),
	{},
)

const { formatMessage } = useVIntl()
const showTranslation = ref(false)
const isTranslating = ref(false)
const translatedDescription = ref('')
const translationError = ref(false)

const messages = defineMessages({
	languageTools: {
		id: 'modnex.description.language-tools',
		defaultMessage: 'Description language',
	},
	translateToPersian: {
		id: 'modnex.description.translate-persian',
		defaultMessage: 'Translate to Persian',
	},
	translating: {
		id: 'modnex.description.translating',
		defaultMessage: 'Translating…',
	},
	showOriginal: {
		id: 'modnex.description.show-original',
		defaultMessage: 'Show original',
	},
	translationError: {
		id: 'modnex.description.translation-error',
		defaultMessage: 'Translation is temporarily unavailable. Please try again.',
	},
})

watch(
	() => props.description,
	() => {
		showTranslation.value = false
		translatedDescription.value = ''
		translationError.value = false
	},
)

function splitIntoChunks(value: string, limit = 1400): string[] {
	const paragraphs = value.split(/(?<=\n)/)
	const chunks: string[] = []
	let current = ''

	for (const paragraph of paragraphs) {
		if (current.length + paragraph.length <= limit) {
			current += paragraph
			continue
		}

		if (current) chunks.push(current)
		if (paragraph.length <= limit) {
			current = paragraph
			continue
		}

		for (let index = 0; index < paragraph.length; index += limit) {
			chunks.push(paragraph.slice(index, index + limit))
		}
		current = ''
	}

	if (current) chunks.push(current)
	return chunks
}

async function translateDescription() {
	if (!props.description || isTranslating.value) return

	isTranslating.value = true
	translationError.value = false

	try {
		const chunks = splitIntoChunks(props.description)
		const translatedChunks: string[] = []

		for (const chunk of chunks) {
			const params = new URLSearchParams({
				client: 'gtx',
				sl: 'auto',
				tl: 'fa',
				dt: 't',
				q: chunk,
			})
			const response = await fetch(
				`https://translate.googleapis.com/translate_a/single?${params.toString()}`,
				{ headers: { Accept: 'application/json' } },
			)

			if (!response.ok) throw new Error('Translation request failed')
			const result = (await response.json()) as [Array<[string, string]>]
			const translated = result[0]?.map((segment) => segment[0] ?? '').join('') ?? ''
			if (!translated) throw new Error('Empty translation')
			translatedChunks.push(translated)
		}

		translatedDescription.value = translatedChunks.join('')
		showTranslation.value = true
	} catch {
		translationError.value = true
	} finally {
		isTranslating.value = false
	}
}
</script>

<style scoped>
.mnx-description { min-width: 0; }
.mnx-description__toolbar {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: .8rem;
	margin: -.15rem 0 1.15rem;
	padding: .7rem .8rem;
	border: 1px solid color-mix(in srgb, var(--color-brand) 20%, var(--color-button-border));
	border-radius: .95rem;
	background: linear-gradient(110deg, color-mix(in srgb, var(--color-brand) 10%, var(--color-surface-2)), var(--color-surface-2));
}
.mnx-description__label { display: inline-flex; align-items: center; gap: .5rem; color: var(--color-secondary); font-size: .82rem; font-weight: 750; }
.mnx-description__sparkle { color: var(--color-brand); font-size: 1.1rem; }
.mnx-description__actions { display: flex; align-items: center; gap: .5rem; }
.mnx-description__button {
	display: inline-flex;
	min-height: 2.25rem;
	align-items: center;
	justify-content: center;
	gap: .45rem;
	padding: .45rem .85rem;
	border: 1px solid color-mix(in srgb, var(--color-brand) 35%, transparent);
	border-radius: .72rem;
	background: linear-gradient(135deg, color-mix(in srgb, var(--color-brand) 22%, var(--color-surface-2)), color-mix(in srgb, var(--color-brand) 10%, var(--color-surface-2)));
	color: var(--color-contrast);
	font-size: .78rem;
	font-weight: 800;
	cursor: pointer;
	transition: transform 160ms ease, filter 160ms ease;
}
.mnx-description__button:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.08); }
.mnx-description__button:disabled { cursor: wait; opacity: .6; }
.mnx-description__button--secondary { border-color: var(--color-button-border); background: var(--color-surface-3); }
.mnx-description__error { margin: 0 0 .8rem; color: var(--color-red); font-size: .82rem; }
.mnx-description__content--translated { text-align: right; }
@media (max-width: 520px) {
	.mnx-description__toolbar { align-items: flex-start; flex-direction: column; }
	.mnx-description__actions, .mnx-description__button { width: 100%; }
}
</style>
