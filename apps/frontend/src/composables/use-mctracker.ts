import { computed, ref } from 'vue'

const API = 'https://mctracker.ir/api'

export interface TrackerServer {
	id: number | string
	name: string
	address: string
	description: string
	online: boolean | null
	playersOnline: number | null
	playersMax: number | null
	version: string
	country: string
	raw: Record<string, any>
}

function pick(source: Record<string, any>, keys: string[]) {
	for (const key of keys) {
		const value = source?.[key]
		if (value !== undefined && value !== null && value !== '') return value
	}
	return undefined
}

function normalize(raw: Record<string, any>, fallbackId?: number | string): TrackerServer {
	const data = raw?.server ?? raw?.data ?? raw
	const players = data?.players ?? {}
	const host = pick(data, ['address', 'ip', 'host', 'hostname', 'server_ip', 'server_address'])
	const port = pick(data, ['port']) ?? 25565
	const address = typeof host === 'string' ? (host.includes(':') ? host : `${host}:${port}`) : ''
	const status = pick(data, ['online', 'is_online', 'status'])
	const online = typeof status === 'boolean' ? status : typeof status === 'string' ? ['online', 'true', '1'].includes(status.toLowerCase()) : null
	const onlineCount = pick(players, ['online', 'now', 'current']) ?? pick(data, ['players_online', 'online_players', 'player_count'])
	const maxCount = pick(players, ['max', 'maximum', 'slots']) ?? pick(data, ['players_max', 'max_players', 'max'])
	const description = pick(data, ['description', 'about', 'summary', 'motd', 'content']) ?? ''
	return {
		id: pick(data, ['id', 'server_id']) ?? fallbackId ?? 'unknown',
		name: String(pick(data, ['name', 'title', 'server_name']) ?? `Minecraft Server #${fallbackId ?? ''}`),
		address,
		description: typeof description === 'string' ? description : JSON.stringify(description),
		online,
		playersOnline: Number.isFinite(Number(onlineCount)) ? Number(onlineCount) : null,
		playersMax: Number.isFinite(Number(maxCount)) ? Number(maxCount) : null,
		version: String(pick(data, ['version', 'minecraft_version', 'game_version']) ?? ''),
		country: String(pick(data, ['country', 'country_code', 'hosting_country']) ?? ''),
		raw: data,
	}
}

export function useMCTracker() {
	const servers = ref<TrackerServer[]>([])
	const loading = ref(false)
	const error = ref('')
	const lastUpdated = ref<Date | null>(null)

	async function refresh() {
		loading.value = true
		error.value = ''
		try {
			const list = await $fetch<any[]>(`${API}/servers`, { timeout: 15000 })
			const entries = Array.isArray(list) ? list : Array.isArray((list as any)?.servers) ? (list as any).servers : []
			const details = await Promise.allSettled(entries.map(async (entry: any) => {
				const id = typeof entry === 'object' ? entry.id : entry
				const result = await $fetch<Record<string, any>>(`${API}/server/${encodeURIComponent(String(id))}`, { timeout: 12000 })
				return normalize(result, id)
			}))
			servers.value = details.filter((item): item is PromiseFulfilledResult<TrackerServer> => item.status === 'fulfilled').map(item => item.value)
			lastUpdated.value = new Date()
			if (!servers.value.length) error.value = 'اطلاعات سرورها دریافت نشد. ممکن است سرویس MC Tracker موقتاً در دسترس نباشد.'
		} catch {
			error.value = 'اتصال به MC Tracker ناموفق بود. لطفاً بعداً دوباره تلاش کن.'
		} finally {
			loading.value = false
		}
	}

	const iranian = computed(() => servers.value.filter(server => ['ir', 'iran', 'ایران'].includes(server.country.toLowerCase())))
	const international = computed(() => servers.value.filter(server => !!server.country && !['ir', 'iran', 'ایران'].includes(server.country.toLowerCase())))
	const unclassified = computed(() => servers.value.filter(server => !server.country))
	return { servers, iranian, international, unclassified, loading, error, lastUpdated, refresh }
}

export async function getMCTrackerServer(id: string) {
	const result = await $fetch<Record<string, any>>(`${API}/server/${encodeURIComponent(id)}`, { timeout: 12000 })
	return normalize(result, id)
}
