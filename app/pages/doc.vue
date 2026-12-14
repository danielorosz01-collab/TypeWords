<script setup lang="ts">
import { computed, defineAsyncComponent, ref } from 'vue'
import { BaseButton, BasePage } from '@/base'
import QRCode from 'qrcode'
import ResourceCard from '@/components/ResourceCard.vue'
import { APP_NAME, Origin } from '@/core/config/env.ts'
import type { Resource } from '@/core'

let route = useRoute()
let title = APP_NAME + ' – angol tanulási források'
useSeoMeta({
  title: title,
  description: title,
  ogTitle: title,
  ogDescription: title,
  ogUrl: Origin + route.fullPath,
  twitterTitle: title,
  twitterDescription: title,
})

interface Subcategory {
  name: string
  description?: string
  resources: Resource[]
}

interface Category {
  id: string
  name: string
  icon?: string
  description?: string
  resources?: Resource[]
  subcategories?: Subcategory[]
}

// Erőforrások (magyar tanulóknak)
const categories = ref<Category[]>([
  {
    id: 'dict',
    name: 'Szótárak és kiejtés',
    description: 'Ha egy szót nem értesz, vagy hallani szeretnéd',
    resources: [
      { name: 'SZTAKI szótár', description: 'Gyors angol–magyar és magyar–angol szótár', difficulty: 'Minden szint', link: 'https://szotar.sztaki.hu/' },
      { name: 'Cambridge Dictionary', description: 'Egynyelvű angol szótár példamondatokkal és brit/amerikai kiejtéssel', difficulty: 'Minden szint', link: 'https://dictionary.cambridge.org/' },
      { name: 'YouGlish', description: 'Bármely szó kiejtése valódi YouTube-videókból', difficulty: 'Minden szint', link: 'https://youglish.com/' },
    ],
  },
  {
    id: 'learn',
    name: 'Tanulóoldalak',
    description: 'Ingyenes, rendszerezett leckék angoltanulóknak',
    resources: [
      { name: 'British Council – LearnEnglish', description: 'Leckék, gyakorlatok és tesztek szintenként', difficulty: 'Minden szint', link: 'https://learnenglish.britishcouncil.org/' },
      { name: 'BBC Learning English', description: 'Rövid videós és hanganyagos leckék, kezdőtől haladóig', difficulty: 'Minden szint', link: 'https://www.bbc.co.uk/learningenglish/' },
      { name: 'VOA Learning English', description: 'Lassan, érthetően felolvasott hírek leirattal', difficulty: 'Középhaladó', link: 'https://learningenglish.voanews.com/' },
    ],
  },
  {
    id: 'grammar',
    name: 'Nyelvtan',
    description: 'Magyarázatok és gyakorló feladatok',
    resources: [
      { name: 'Test-English', description: 'Nyelvtani magyarázatok és tesztek A1-től C1-ig', difficulty: 'Minden szint', link: 'https://test-english.com/' },
      { name: 'Perfect English Grammar', description: 'Világos magyarázatok és sok gyakorlófeladat', difficulty: 'Középhaladó', link: 'https://www.perfect-english-grammar.com/' },
    ],
  },
  {
    id: 'listening',
    name: 'Hallás és filmek',
    description: 'Hallgass sokat valódi angol beszédet',
    resources: [
      { name: 'BBC 6 Minute English', description: 'Hatperces beszélgetések hétköznapi témákról, leirattal', difficulty: 'Alap', link: 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english' },
      { name: 'TED', description: 'Előadások angol (és sokszor magyar) felirattal', difficulty: 'Haladó', link: 'https://www.ted.com/talks' },
      { name: 'Language Reactor', description: 'Böngészőbővítmény: kettős felirat (angol + magyar) YouTube-on és Netflixen', difficulty: 'Minden szint', link: 'https://www.languagereactor.com/' },
    ],
  },
  {
    id: 'exam',
    name: 'Nyelvvizsga',
    description: 'Ha nyelvvizsgára készülsz',
    resources: [
      { name: 'Cambridge English vizsgák', description: 'B2 First, C1 Advanced és más vizsgák leírása, mintafeladatok', difficulty: 'Haladó', link: 'https://www.cambridgeenglish.org/' },
      { name: 'Euroexam', description: 'Magyarországon is elismert nyelvvizsga, mintafeladatokkal', difficulty: 'Középhaladó', link: 'https://www.euroexam.org/' },
    ],
  },
])

// 当前选中的分类
const selectedCategory = ref('all')

// 筛选后的资源
const filteredResources = computed(() => {
  if (selectedCategory.value === 'all') {
    return categories.value
  }
  return categories.value.filter(cat => cat.id === selectedCategory.value)
})

const Dialog = defineAsyncComponent(() => import('@/base/dialog/Dialog.vue'))

// QR 弹窗状态
let showQrDialog = $ref(false)
let currentResourceName = $ref('')
let qrDataUrl = $ref('')

// 生成二维码并显示弹窗
async function openLink(url: string, name?: string) {
  window.open(url, '_blank')
  return
  if (url === 'https://v.v8l.cn/s/TG3sgVg') {
    window.open(url, '_blank')
    return
  }
  currentResourceName = name || ''
  try {
    qrDataUrl = await QRCode.toDataURL(url, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    })
  } catch {
    qrDataUrl = ''
  }
  showQrDialog = true
}
</script>

<template>
  <BasePage>
    <div class="flex flex-col items-center justify-center px-4 py-8">
      <!-- 页面标题 -->
      <div class="text-center mb-8">
        <h1 class="text-4xl font-bold mb-4">{{ $t('resource_sharing') }}</h1>
        <p class="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
          Ingyenes, megbízható oldalak, amelyek magyar angoltanulóknak is hasznosak.
        </p>
      </div>

      <!-- 分类筛选 -->
      <div class="card-white flex flex-wrap justify-center gap-2 mb-8 p-4">
        <BaseButton :type="selectedCategory === 'all' ? 'primary' : 'info'" @click="selectedCategory = 'all'">
          {{ $t('all_resources') }}
        </BaseButton>
        <BaseButton
          v-for="category in categories"
          :key="category.id"
          :type="selectedCategory === category.id ? 'primary' : 'info'"
          @click="selectedCategory = category.id"
        >
          {{ category.name }}
        </BaseButton>
      </div>

      <!-- 资源列表 -->
      <div class="w-full">
        <div v-for="category in filteredResources" :key="category.id" class="mb-12">
          <div class="text-center mb-6">
            <h2 class="text-2xl font-bold mb-2">{{ category.icon }} {{ category.name }}</h2>
            <p v-if="category.description" class="text-gray-600 dark:text-gray-300">
              {{ category.description }}
            </p>
          </div>

          <!-- 如果有子分类，显示子分类 -->
          <template v-if="category.subcategories">
            <div v-for="subcategory in category.subcategories" :key="subcategory.name" class="mb-10">
              <div class="text-center mb-4">
                <h3 class="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">
                  {{ subcategory.name }}
                </h3>
                <p v-if="subcategory.description" class="text-gray-600 dark:text-gray-300">
                  {{ subcategory.description }}
                </p>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                <ResourceCard
                  v-for="resource in subcategory.resources"
                  :key="resource.name"
                  :resource="resource"
                  @openLink="(url: string) => openLink(url, resource.name)"
                />
              </div>
            </div>
          </template>

          <!-- 如果没有子分类，直接显示资源 -->
          <template v-else>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <ResourceCard
                v-for="resource in category.resources"
                :key="resource.name"
                :resource="resource"
                @openLink="(url: string) => openLink(url, resource.name)"
              />
            </div>
          </template>
        </div>
      </div>

      <!-- 页面底部 -->
      <div class="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
        <div class="card-white">
          <div class="text-xl font-bold mb-4">Jó tanácsok</div>
          <ul class="space-y-2 text-gray-600 dark:text-gray-300">
            <li>A linkek külső oldalakra visznek, amelyek nem kapcsolódnak a TypeWords-höz.</li>
            <li>Naponta 15–20 perc rendszeres gyakorlás többet ér, mint hetente egy hosszú.</li>
          </ul>
        </div>
      </div>
    </div>

    <Dialog v-model="showQrDialog" title="Forrás">
      <div class="w-90 p-6 pt-0 flex flex-col items-center">
        <p class="text-center text-gray-600 text-xl dark:text-gray-300">
          {{ currentResourceName }}
        </p>
        <div class="text-center">
          <img v-if="qrDataUrl" :src="qrDataUrl" alt="QR Code" class="w-70 rounded-lg shadow-md" />
        </div>
        <p class="text-center text-gray-600 text-xl font-bold dark:text-gray-300">Olvasd be a telefonoddal</p>
      </div>
    </Dialog>
  </BasePage>
</template>
