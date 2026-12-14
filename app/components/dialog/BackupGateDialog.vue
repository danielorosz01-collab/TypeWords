<script setup lang="ts">
import { watch } from 'vue'
import { BaseButton, Dialog } from '@/base'
import { useExport } from '@/core/hooks/export'
import { IS_DEV } from '@/core/config/env.ts'
import { Toast } from '~/base'

const model = defineModel()

const { loading: backupLoading, exportData } = useExport()

let backupTriggered = $ref(false)

watch(model, visible => {
  if (!visible) backupTriggered = false
})

async function onBackup() {
  backupTriggered = true
  let disabled = localStorage.getItem('disable360')
  if (disabled) {
    return Toast.success('Exportálás kihagyva')
  }
  await exportData('Az adatokról automatikus mentés készült', 'TypeWords-mentes.zip')
}
</script>

<template>
  <Dialog v-model="model" title="Biztonsági mentés">
    <div class="flex flex-col gap-3 p-4 w-100">
      <div>
        进行下一步操作前，请先点击<span class="text-red font-bold"> Biztonsági mentés </span
        >按钮备份当前数据，避免误操作导致数据无法恢复
      </div>

      <div class="flex justify-end mt-4">
        <BaseButton size="large" :loading="backupLoading" @click="onBackup">Biztonsági mentés</BaseButton>
        <slot :disabled="!backupTriggered"></slot>
      </div>
    </div>
  </Dialog>
</template>
