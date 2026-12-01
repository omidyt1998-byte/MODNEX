<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useMCTracker, type TrackerServer } from '~/composables/use-mctracker'

const { servers, iranian, international, unclassified, loading, error, lastUpdated, refresh } = useMCTracker()
const category = ref<'iran' | 'global'>('iran')
const search = ref('')
const sort = ref<'players' | 'name'>('players')
const visibleServers = computed(() => {
	const source = category.value === 'iran' ? iranian.value : international.value
	const filtered = source.filter(server => `${server.name} ${server.address} ${server.description}`.toLowerCase().includes(search.value.toLowerCase()))
	return [...filtered].sort((a,b) => sort.value === 'name' ? a.name.localeCompare(b.name) : (b.playersOnline ?? -1) - (a.playersOnline ?? -1))
})
function profile(server: TrackerServer) { return navigateTo(`/servers/${server.id}`) }
onMounted(() => { void refresh() })
</script>

<template>
	<main class="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
		<header class="server-hero mb-7">
			<div class="server-kicker">MODNEX NETWORK DIRECTORY</div>
			<h1>سرورهای ماینکرفت</h1>
			<p>سرورهای ایرانی و بین‌المللی را پیدا کن، وضعیت زنده و بازیکنان آنلاین را ببین و پروفایل اختصاصی هر سرور را بررسی کن.</p>
			<div class="mt-5 flex flex-wrap items-center gap-3 text-sm text-secondary">
				<span>{{ servers.length }} سرور دریافت‌شده</span>
				<span v-if="lastUpdated">· آخرین به‌روزرسانی {{ lastUpdated.toLocaleTimeString('fa-IR') }}</span>
				<button class="refresh-button" :disabled="loading" @click="refresh">{{ loading ? 'در حال دریافت…' : '↻ به‌روزرسانی' }}</button>
			</div>
		</header>

		<div class="mb-5 grid grid-cols-2 gap-3">
			<button class="category-tile" :class="{ active: category === 'iran' }" @click="category = 'iran'">
				<span class="text-3xl">🇮🇷</span><strong>سرورهای ایرانی</strong><small>{{ iranian.length }} سرور</small>
			</button>
			<button class="category-tile" :class="{ active: category === 'global' }" @click="category = 'global'">
				<span class="text-3xl">🌍</span><strong>سرورهای خارجی</strong><small>{{ international.length }} سرور</small>
			</button>
		</div>

		<div class="mb-4 flex flex-col gap-3 sm:flex-row">
			<input v-model="search" class="server-input min-w-0 flex-1" placeholder="جست‌وجوی نام یا آدرس سرور…" />
			<select v-model="sort" class="server-input sm:w-56"><option value="players">بیشترین بازیکن آنلاین</option><option value="name">نام سرور</option></select>
		</div>

		<div v-if="error" class="server-message">{{ error }} <button @click="refresh">تلاش دوباره</button></div>
		<div v-else-if="loading && !servers.length" class="server-message">در حال دریافت فهرست و اطلاعات سرورها از MC Tracker…</div>
		<div v-else-if="!visibleServers.length" class="server-message">در این دسته‌بندی سروری پیدا نشد یا اطلاعات کشور هنوز از منبع دریافت نشده است.</div>

		<div v-else class="grid gap-3 md:grid-cols-2">
			<article v-for="server in visibleServers" :key="server.id" class="server-card" role="button" tabindex="0" @click="profile(server)" @keydown.enter="profile(server)">
				<div class="flex items-start justify-between gap-3">
					<div class="min-w-0"><h2 class="truncate text-lg font-extrabold">{{ server.name }}</h2><p class="mt-1 truncate text-sm text-secondary">{{ server.address || 'آدرس در منبع ثبت نشده' }}</p></div>
					<span class="status-pill" :class="server.online === true ? 'online' : server.online === false ? 'offline' : 'unknown'">{{ server.online === true ? 'آنلاین' : server.online === false ? 'آفلاین' : 'نامشخص' }}</span>
				</div>
				<p class="server-description">{{ server.description || 'توضیحی برای این سرور ثبت نشده است.' }}</p>
				<div class="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
					<strong>{{ server.playersOnline === null ? 'بازیکن نامشخص' : server.playersOnline.toLocaleString('fa-IR') + ' بازیکن آنلاین' }}<span v-if="server.playersMax !== null" class="font-normal text-secondary"> / {{ server.playersMax.toLocaleString('fa-IR') }}</span></strong>
					<span class="text-secondary">{{ server.version || 'نسخه نامشخص' }}</span>
				</div>
				<div class="mt-4 flex items-center justify-between border-t border-divider pt-3 text-sm"><span class="text-secondary">{{ category === 'iran' ? '🇮🇷 میزبانی ایران' : '🌍 بین‌المللی' }}</span><strong class="text-brand">مشاهده پروفایل ←</strong></div>
			</article>
		</div>
		<p v-if="unclassified.length" class="mt-6 text-xs text-secondary">{{ unclassified.length }} سرور به‌دلیل مشخص نبودن کشور محل میزبانی، در هیچ‌یک از دو دسته قرار نگرفته‌اند؛ برای جلوگیری از دسته‌بندی اشتباه، کشور آن‌ها حدس زده نمی‌شود.</p><p class="mt-2 text-xs text-secondary">داده‌های وضعیت و بازیکنان از API عمومی MC Tracker دریافت می‌شوند. دسته‌بندی کشور فقط بر اساس کد کشور موجود در اطلاعات منبع انجام می‌شود؛ سرورهای خارجیِ خارج از فهرست MC Tracker تا زمان اتصال منبع بین‌المللی یا ثبت مستقل، در این فهرست ظاهر نمی‌شوند.</p>
	</main>
</template>

<style scoped>
.server-hero,.server-card,.category-tile{border:1px solid var(--color-button-border);background:var(--color-surface-2);border-radius:1.15rem}
.server-hero{padding:clamp(1.25rem,3vw,2rem);background:radial-gradient(ellipse at 5% 0%,color-mix(in srgb,var(--color-brand) 18%,transparent),transparent 65%),var(--color-surface-2)}
.server-kicker{color:var(--color-brand);font-size:.72rem;font-weight:900;letter-spacing:.13em}
.server-hero h1{font-size:clamp(1.8rem,4vw,2.7rem);font-weight:950;margin:.65rem 0}
.server-hero p{color:var(--color-secondary);max-width:52rem;line-height:1.9}
.refresh-button{border:1px solid var(--color-button-border);border-radius:.7rem;padding:.45rem .8rem;color:var(--color-contrast)}
.category-tile{display:flex;align-items:center;gap:.45rem;flex-direction:column;padding:1.1rem;transition:.18s}
.category-tile.active{border-color:var(--color-brand);background:color-mix(in srgb,var(--color-brand) 12%,var(--color-surface-2));box-shadow:0 8px 26px rgb(0 0 0 / 8%)}
.category-tile strong{font-weight:850}.category-tile small{color:var(--color-secondary)}
.server-input{border:1px solid var(--color-button-border);background:var(--color-surface-2);border-radius:.8rem;padding:.75rem 1rem;color:var(--color-contrast);min-height:2.8rem}
.server-card{padding:1.15rem;cursor:pointer;transition:transform .18s,border-color .18s,box-shadow .18s}
.server-card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--color-brand) 55%,var(--color-button-border));box-shadow:0 12px 30px rgb(0 0 0 / 9%)}
.server-description{color:var(--color-secondary);font-size:.86rem;line-height:1.8;margin-top:.85rem;min-height:3rem;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.status-pill{font-size:.72rem;font-weight:850;padding:.3rem .6rem;border-radius:999px;white-space:nowrap}.online{background:#16a34a20;color:#22c55e}.offline{background:#ef444420;color:#ef4444}.unknown{background:var(--color-surface-3);color:var(--color-secondary)}
.server-message{padding:2rem;text-align:center;border:1px dashed var(--color-button-border);border-radius:1rem;color:var(--color-secondary)}
.server-message button{color:var(--color-brand);font-weight:800;margin-inline-start:.5rem}
</style>
