<script setup lang="ts">
import { qrMatrix, qrSvg } from '~/utils/qr'

const { t } = useI18n()
const localePath = useLocalePath()
useHead(() => ({
  title: t('ui.site.donate.metaTitle'),
  meta: [{ name: 'description', content: t('ui.site.donate.metaDesc') }],
}))

// Перенесено с qrafty.cutbg.org/donate — те же кошельки (их балансы смотрит scripts/wallet-balances.mjs).
// USDT TRC20 первым: стабильная цена и копеечная комиссия. В QR — голый адрес без bitcoin:/tron:
// схем: схемы кошельки понимают через раз, а адрес — все; сумму мы всё равно не запрашиваем.
const WALLETS = [
  { name: 'USDT (TRC20)', address: 'TEEjyTXx8x194uEQqtzgsXg9xF44P5LAaW' },
  { name: 'Bitcoin (BTC)', address: 'bc1qug0d0y4mxjcagrfj69dw9f4g7nd6uvu5axkjre' },
  { name: 'Ethereum (ETH, Arbitrum, Base)', address: '0xd05D4DF56A41E129ED77Ab0d60a63957E315A616' },
  { name: 'Litecoin (LTC)', address: 'ltc1qaysnz4tserjcrjfap28ukhn4k7cpw6m45www2k' },
].map((w) => ({ ...w, svg: qrSvg(qrMatrix(w.address, 'M'), { fg: '#000000', bg: '#ffffff', margin: 2 }) }))

const copied = ref<string | null>(null)
async function copy(address: string) {
  try {
    await navigator.clipboard.writeText(address)
    copied.value = address
    setTimeout(() => (copied.value = null), 1500)
  } catch {
    /* clipboard недоступен — адрес виден и выделяется вручную */
  }
}
</script>

<template>
  <section class="mx-auto max-w-2xl px-4 pt-12 pb-8">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('ui.site.donate.h1') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('ui.site.donate.intro') }}</p>

    <div class="mt-8 grid gap-3">
      <div
        v-for="w in WALLETS" :key="w.address"
        class="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 flex items-center gap-4"
        data-testid="donate-wallet"
      >
        <div class="shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden [&>svg]:w-full [&>svg]:h-full" role="img" :aria-label="t('ui.site.donate.qrAlt', { name: w.name })" v-html="w.svg" />
        <div class="min-w-0 flex-1">
          <p class="font-semibold">{{ w.name }}</p>
          <p class="mt-1 mono text-xs break-all text-[color:var(--muted)] select-all">{{ w.address }}</p>
          <button
            type="button" data-track="donate_copy" :data-track-label="w.name" @click="copy(w.address)"
            class="mt-2 text-xs rounded-md border border-[color:var(--border)] px-3 py-1.5 font-semibold hover:border-[color:var(--accent)] transition-colors"
          >{{ copied === w.address ? t('ui.img.common.copied') : t('ui.img.common.copy') }}</button>
        </div>
      </div>
    </div>

    <p class="mt-4 text-sm warn">{{ t('ui.site.donate.network') }}</p>

    <p class="mt-8 text-[color:var(--muted)]">
      <NuxtLink :to="localePath('/')" class="text-[color:var(--accent)]">{{ t('ui.site.browseAll') }} →</NuxtLink>
    </p>
  </section>
</template>
