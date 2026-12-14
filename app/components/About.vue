<script setup lang="ts">
import { APP_NAME, GITHUB } from '@/core/config/env.ts'
import ChannelIcons from '@/components/channel-icons/ChannelIcons.vue'
import WeChat from '@/components/channel-icons/WeChat.vue'
</script>

<template>
  <h1>{{ APP_NAME }}</h1>
  <div class="w-120">
    <p class="text-xl">
      {{ $t('about_thanks') }}
    </p>
    <p>
      {{ $t('github_address') }}<a :href="GITHUB" target="_blank">{{ GITHUB }}</a>
    </p>
    <div class="flex flex-col gap-2 mt-20">
      <div class="">Gyakori kérdések: <RouterLink to="/help">Gyakori kérdések</RouterLink></div>
      
      <div>Ez a TypeWords magyarított változata (angol–magyar szótárakkal).</div>
    </div>
  </div>
</template>

<style scoped lang="scss"></style>
