<script setup lang="ts">
let logList = [
  {
    date: '2026/12/14',
    content: 'Magyar változat: magyar felület, angol–magyar szótárak (A1–A2, B1) és magyar fordítású szövegek',
  },
]
</script>

<template>
  <div>
    <div class="log-item" v-for="item in logList" :key="item.date">
      <div class="mb-2">
        <div>
          <div>Dátum: {{ item.date }}</div>
          <div>Tartalom: {{ item.content }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.log-item {
  border-bottom: 1px solid var(--color-input-border);
  margin-bottom: 1rem;
}
</style>
