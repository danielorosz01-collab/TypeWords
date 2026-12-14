<script setup lang="ts">
import { APP_NAME, LIB_JS_URL, Origin } from '@/core/config/env.ts'
import { BaseIcon, Progress } from '@/base'
import { usePracticeStore } from '@/core/stores/practice.ts'
import { useBaseStore } from '@/core/stores/base.ts'
import { loadJsLib, msToHourMinute } from '@/core/utils'
import dayjs from 'dayjs'
import { defineAsyncComponent } from 'vue'
import { withAppBaseURL } from '@/core/utils/base-url'

const Dialog = defineAsyncComponent(() => import('@/base/dialog/Dialog.vue'))

const practiceStore = usePracticeStore()
const baseStore = useBaseStore()

let showShareDialog = $ref(false)
let loading1 = $ref(false)
let loading2 = $ref(false)
let posterEl = $ref<HTMLDivElement | null>(null)
let imgIndex = $ref(Math.floor(Math.random() * 10))

// 计算学习统计数据
const studyStats = $computed(() => {
  return {
    total: practiceStore.total,
    newWords: practiceStore.newWordNumber,
    review: practiceStore.reviewWordNumber,
    wrong: practiceStore.wrong,
    correct: practiceStore.total - practiceStore.wrong,
    time: msToHourMinute(practiceStore.spend),
    date: dayjs().format('MM.DD.'),
    dictionary: baseStore.sdict.name || 'Ismeretlen szótár',
  }
})

// 复制图片到剪贴板
async function copyImageToClipboard() {
  try {
    loading1 = true
    const snapdom = await loadJsLib('snapdom', LIB_JS_URL.SNAPDOM)
    const blob = await snapdom.toBlob(posterEl, { scale: 2, type: 'png' })
    if (!blob) throw new Error('capture failed')

    if (navigator.clipboard && (window as any).ClipboardItem) {
      await navigator.clipboard.write([new (window as any).ClipboardItem({ [blob.type || 'image/png']: blob })])
      Toass.success('A kép a vágólapra került!')
    } else {
      await downloadImage()
    }
  } catch (error) {
    Toass.error('A másolás nem sikerült!')
    await downloadImage()
  } finally {
    loading1 = false
  }
}

// 下载图片
async function downloadImage() {
  loading2 = true
  const snapdom = await loadJsLib('snapdom', LIB_JS_URL.SNAPDOM)
  snapdom.download(posterEl, { scale: 2 })
  loading2 = false
}

// 切换背景
function changeBackground() {
  const newIndex = Math.floor(Math.random() * 9) // 0-8
  imgIndex = newIndex >= imgIndex ? newIndex + 1 : newIndex
}

// 计算学习进度百分比
const studyProgress = $computed(() => {
  if (!baseStore.sdict.length) return 0
  return Math.round((baseStore.sdict.lastLearnIndex / baseStore.sdict.length) * 100)
})

const sentence = $computed(() => {
  let list = [
    { en: 'Actions speak louder than words.', cn: 'A tett többet ér a szónál' },
    { en: 'Keep going, never give up!', cn: 'A kitartás győzelemhez vezet' },
    { en: "Where there's a will, there's a way.", cn: 'Akarni annyi, mint tudni' },
    { en: 'Every cloud has a silver lining.', cn: 'A sötétben is van egy kis fény' },
    { en: 'Time heals all wounds.', cn: 'Az idő minden sebet begyógyít' },
    { en: 'Never say die.', cn: 'Soha ne add fel' },
    { en: 'The best is yet to come.', cn: 'A legjobb még hátravan' },
    { en: "Believe you can and you're halfway there.", cn: 'Higgy magadban, és félig már nyertél' },
    { en: 'No pain, no gain.', cn: 'Munka nélkül nincs eredmény' },
    { en: 'Dream big and dare to fail.', cn: 'Álmodj nagyot, merj hibázni' },
    { en: 'Home is where the heart is.', cn: 'Ahol a szív, ott az otthon' },
    { en: 'Knowledge is power.', cn: 'A tudás hatalom' },
    { en: 'Practice makes perfect.', cn: 'Gyakorlat teszi a mestert' },
    { en: 'When in Rome, do as the Romans do.', cn: 'Ahol vagy, ott alkalmazkodj' },
    { en: 'Just do it.', cn: 'Csak csináld' },
    { en: 'So far, so good.', cn: 'Eddig minden rendben' },
    { en: 'The early bird catches the worm.', cn: 'Ki korán kel, aranyat lel' },
    { en: 'Every day is a new beginning.', cn: 'Minden nap új kezdet' },
    { en: 'Success is a journey, not a destination.', cn: 'A siker út, nem cél' },
    { en: 'Your only limit is your mind.', cn: 'Az egyetlen korlát a saját gondolkodásod' },
    { en: 'A friend in need is a friend indeed.', cn: 'Bajban ismerszik meg a barát' },
    { en: 'Silence is golden.', cn: 'Hallgatni arany' },
    { en: 'Let bygones be bygones.', cn: 'Ami elmúlt, elmúlt' },
    { en: 'Keep calm and carry on.', cn: 'Maradj nyugodt, és haladj tovább' },
    { en: 'Live and learn.', cn: 'Sosem késő tanulni' },
    { en: 'Mistakes are proof that you are trying.', cn: 'A hiba azt jelenti, hogy próbálkozol' },
    { en: 'Better late than never.', cn: 'Jobb későn, mint soha' },
    { en: 'Be the change you wish to see in the world.', cn: 'Légy te a változás, amit látni szeretnél' },
    { en: 'The journey of a thousand miles begins with a single step.', cn: 'Minden hosszú út egy lépéssel kezdődik' },
    { en: 'When one door closes, another opens.', cn: 'Ha bezárul egy ajtó, kinyílik egy másik' },
  ]
  return list[Math.floor(Math.random() * list.length)]
})
</script>

<template>
  <!-- 分享学习总结按钮 -->
  <BaseIcon @click="showShareDialog = true" class="bounce">
    <IconFluentShare20Regular class="text-blue-500 hover:text-blue-600" />
  </BaseIcon>

  <!-- 学习总结分享图片生成对话框 -->
  <Dialog v-model="showShareDialog" title="Megosztás">
    <div class="flex min-w-160 max-w-200 p-6 pt-0 gap-space">
      <!-- 左侧：海报预览区域 -->
      <div ref="posterEl" class="flex-1 border-r border-gray-200 bg-gray-100 rounded-xl overflow-hidden relative">
        <div class="flex p-5 gap-space flex-col justify-between relative z-2 color-white h-full box-border">
          <div class="flex flex-col flex-1 space-y-3">
            <!-- 顶部用户信息 -->
            <div class="flex items-center">
              <div class="ml-auto text-xs">Type Words | Angoltanulás</div>
            </div>

            <div class="bg-gray-900/30 py-4 center flex-col rounded-2xl">
              <div class="text-center mb-2 text-xl">我学习了{{ studyStats.time }} {{ baseStore.sdict.name }}</div>
              <!-- Progress Overview -->
              <div class="w-90/100 flex items-center gap-space">
                <div class="shrink-0">Haladás</div>
                <Progress :percentage="studyProgress" size="normal" />
              </div>
            </div>

            <!-- 统计数据 -->
            <div class="grid grid-cols-3 gap-4">
              <div class="stat-card">
                <div class="text-2xl font-bold">{{ studyStats.newWords }}</div>
                <div class="text-base">Új szavak</div>
              </div>
              <div class="stat-card">
                <div class="text-2xl font-bold">{{ studyStats.review }}</div>
                <div class="text-base">Ismétlés</div>
              </div>
              <div class="stat-card">
                <div class="text-2xl font-bold">{{ studyStats.wrong }}</div>
                <div class="text-base">Hibás szavak</div>
              </div>
            </div>

            <!-- 励志语句 -->
            <div class="bg-gray-900/30 py-4 rounded-2xl center flex-col flex-1 p-4">
              <div class="text-3xl text-center italic mb-2 en-article-family">{{ sentence.en }}</div>
              <div class="text-base italic">{{ sentence.cn }}</div>
            </div>
          </div>

          <!-- 底部品牌信息 -->
          <div class="bg-gray-900/30 py-4 rounded-2xl p-4">
            <div class="flex justify-between items-end">
              <div class="space-y-2">
                <div class="font-bold text-2xl">Type Words</div>
                <div class="text-base">{{ Origin }}</div>
                <div class="text-xs">Minden leütés egy kis előrelépés</div>
              </div>
              <img :src="withAppBaseURL('/imgs/share/qr.png')" class="w-20 w-20 rounded-md overflow-hidden" alt="" />
            </div>
          </div>
        </div>

        <img
          :src="withAppBaseURL(`/imgs/share/bg/${imgIndex}.jpg`)"
          class="w-full object-cover object-center absolute top-0"
          alt=""
        />
      </div>

      <!-- 右侧：分享引导区域 -->
      <div class="flex-1 pt-0">
        <div class="">
          <div class="text-2xl font-bold mb-4 flex items-center">
            <span class="mr-2">🎯</span>
            Oszd meg a fejlődésedet
          </div>
          <div class="flex items-start">
            <span class="mr-2">🚀</span>
            在 {{ APP_NAME }}，学习英语也能成为超酷的事情！
          </div>
          <div class="flex items-start">
            <span class="mr-2">📸</span>
            Oszd meg a tanulási képedet a barátaiddal! 😎
          </div>
          <div class="flex items-start">
            <span class="mr-2">💪</span>
            Mutasd meg, mennyit fejlődtél angolból!
          </div>
          <div class="flex items-start">
            <span class="mr-2">🔥</span>
            Oszd meg a tanulási naplódat, és inspiráld a barátaidat is!
          </div>
        </div>

        <div class="space-y-4 mt-24">
          <!-- 个性化装扮 -->
          <div
            @click="changeBackground"
            class="flex items-center justify-start gap-space color-black px-6 py-3 bg-gray-200 rounded-lg cp hover:bg-gray-300 transition-all duration-200"
          >
            <IconMdiSparkles class="w-4 h-4 text-yellow-500" />
            Másik háttér
          </div>

          <!-- 分享战绩 -->
          <div
            @click="copyImageToClipboard"
            class="flex items-center justify-start gap-space px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white cp rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200"
          >
            <IconEosIconsLoading class="text-xl" v-if="loading1" />
            <IconFluentCopy20Regular class="w-5 h-5" v-else />
            <span class="font-medium">Másolás a vágólapra</span>
          </div>

          <div
            @click="downloadImage"
            class="flex items-center justify-start gap-space px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white cp rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200"
          >
            <IconEosIconsLoading class="text-xl" v-if="loading2" />
            <IconFluentArrowDownload20Regular class="w-5 h-5" v-else />
            <span class="font-medium">Kép mentése</span>
          </div>
        </div>
      </div>
    </div>
  </Dialog>
</template>

<style scoped lang="scss">
.stat-card {
  @apply text-center bg-gray-900/30 py-4 rounded-2xl;
}
</style>
