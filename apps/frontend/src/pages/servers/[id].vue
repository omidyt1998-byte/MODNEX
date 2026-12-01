<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { getMCTrackerServer, type TrackerServer } from '~/composables/use-mctracker'
const route = useRoute()
const server = ref<TrackerServer | null>(null)
const loading = ref(true)
const error = ref('')
async function load() {
	loading.value = true; error.value = ''
	try { server.value = await getMCTrackerServer(String(route.params.id)) }
	catch { error.value = 'اطلاعات پروفایل این سرور از MC Tracker دریافت نشد.' }
	finally { loading.value = false }
}
async function copyAddress() { if (server.value?.address) await navigator.clipboard.writeText(server.value.address) }
onMounted(() => { void load() })
</script>

<template>
	<main class="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
		<NuxtLink to="/discover/servers" class="mb-5 inline-flex text-sm font-bold text-brand">→ بازگشت به فهرست سرورها</NuxtLink>
		<div v-if="loading" class="profile-panel">در حال دریافت پروفایل سرور…</div>
		<div v-else-if="error" class="profile-panel text-center">{{ error }} <button class="text-brand" @click="load">تلاش دوباره</button></div>
		<template v-else-if="server">
			<header class="profile-hero">
				<div class="flex flex-wrap items-start justify-between gap-4"><div><div class="mb-2 text-xs font-black tracking-widest text-brand">MODNEX SERVER PROFILE</div><h1 class="text-3xl font-black">{{ server.name }}</h1><p class="mt-2 text-secondary">{{ server.address || 'آدرس ثبت نشده' }}</p></div><span class="status-pill" :class="server.online === true ? 'online' : server.online === false ? 'offline' : 'unknown'">{{ server.online === true ? 'آنلاین' : server.online === false ? 'آفلاین' : 'وضعیت نامشخص' }}</span></div>
				<div class="mt-5 flex flex-wrap gap-2"><button class="profile-button" :disabled="!server.address" @click="copyAddress">کپی آدرس سرور</button><button class="profile-button" @click="load">↻ تازه‌سازی وضعیت</button></div>
			</header>
			<section class="mt-4 grid gap-3 sm:grid-cols-3">
				<div class="stat"><strong>{{ server.playersOnline === null ? '—' : server.playersOnline.toLocaleString('fa-IR') }}</strong><span>بازیکنان آنلاین</span></div>
				<div class="stat"><strong>{{ server.playersMax === null ? '—' : server.playersMax.toLocaleString('fa-IR') }}</strong><span>ظرفیت سرور</span></div>
				<div class="stat"><strong>{{ server.version || '—' }}</strong><span>نسخه ماینکرفت</span></div>
			</section>
			<section class="profile-panel mt-4"><h2>درباره سرور</h2><p>{{ server.description || 'مدیر این سرور هنوز توضیحاتی در منبع اطلاعاتی ثبت نکرده است.' }}</p></section>
			<section class="profile-panel mt-4"><h2>اطلاعات اتصال</h2><dl><div><dt>شناسه MC Tracker</dt><dd>{{ server.id }}</dd></div><div><dt>آدرس</dt><dd dir="ltr">{{ server.address || 'نامشخص' }}</dd></div><div><dt>کشور میزبانی</dt><dd>{{ server.country || 'در منبع مشخص نشده' }}</dd></div><div><dt>وضعیت</dt><dd>{{ server.online === true ? 'آنلاین' : server.online === false ? 'آفلاین' : 'نامشخص' }}</dd></div></dl></section>
			<p class="mt-5 text-xs text-secondary">این پروفایل بر پایه اطلاعات عمومی MC Tracker ساخته شده است. در صورت نبود توضیحات، کشور یا آمار در API، فیلد مربوطه خالی نمایش داده می‌شود.</p>
		</template>
	</main>
</template>

<style scoped>
.profile-hero,.profile-panel,.stat{border:1px solid var(--color-button-border);background:var(--color-surface-2);border-radius:1.15rem;padding:1.35rem}
.profile-hero{background:radial-gradient(ellipse at 0% 0%,color-mix(in srgb,var(--color-brand) 16%,transparent),transparent 65%),var(--color-surface-2)}
.profile-panel h2{font-size:1.1rem;font-weight:900;margin-bottom:.75rem}.profile-panel p{color:var(--color-secondary);line-height:1.9;white-space:pre-wrap}
.profile-button{border:1px solid var(--color-button-border);border-radius:.75rem;padding:.65rem .95rem;font-weight:800}.profile-button:disabled{opacity:.5}
.stat{display:flex;flex-direction:column;gap:.35rem}.stat strong{font-size:1.5rem;font-weight:950}.stat span{font-size:.82rem;color:var(--color-secondary)}
.status-pill{font-size:.75rem;font-weight:900;padding:.4rem .7rem;border-radius:999px}.online{background:#16a34a20;color:#22c55e}.offline{background:#ef444420;color:#ef4444}.unknown{background:var(--color-surface-3);color:var(--color-secondary)}
.profile-panel dl{display:grid;gap:.7rem}.profile-panel dl div{display:flex;justify-content:space-between;gap:1rem;border-bottom:1px solid var(--color-button-border);padding-bottom:.55rem}.profile-panel dt{color:var(--color-secondary)}.profile-panel dd{font-weight:750;text-align:end}
</style>
