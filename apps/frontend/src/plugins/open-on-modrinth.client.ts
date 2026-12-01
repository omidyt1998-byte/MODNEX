import { moderationSettings } from '@modrinth/moderation'
import { isStaff } from '@modrinth/utils'

import {
	notifyCopied,
	useModerationKeybinds,
	useModerationSettings,
} from '~/composables/moderation.ts'

function getAlternativeOrigin(hostname: string | null | undefined): string | null {
	const trimmed = hostname?.trim()
	if (!trimmed) {
		return null
	}

	try {
		const url = trimmed.includes('://') ? new URL(trimmed) : new URL(`http://${trimmed}`)
		if (url.protocol !== 'http:' && url.protocol !== 'https:') {
			return null
		}
		return url.origin
	} catch {
		return null
	}
}

export default defineNuxtPlugin(async () => {
	const config = useRuntimeConfig()
	const keybinds = useModerationKeybinds()
	const settings = useModerationSettings()
	const auth = await useAuth()
	const configuredSiteUrl = String(config.public.siteUrl || window.location.origin)
	let siteOrigin = window.location.origin
	try {
		siteOrigin = new URL(configuredSiteUrl, window.location.origin).origin
	} catch {
		// Fall back to the current MODNEX origin if a custom URL is malformed.
	}

	window.addEventListener('keydown', (event) => {
		if (event.repeat || !isStaff(auth.value.user)) {
			return
		}

		const pathAndSearch = `${window.location.pathname}${window.location.search}`
		const alternativeOrigin = getAlternativeOrigin(
			settings.value.get(moderationSettings.General.AlternativeHostname),
		)

		keybinds.value.handle(event, {
			scope: 'global',
			officialUrl: `${siteOrigin}${pathAndSearch}`,
			alternativeUrl: alternativeOrigin ? `${alternativeOrigin}${pathAndSearch}` : '',
			notifyCopied,
		})
	})
})
