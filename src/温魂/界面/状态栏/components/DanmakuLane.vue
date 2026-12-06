<template>
  <section class="lane-wrap">
    <p v-for="(text, index) in lines" :key="`${index}-${text}`" class="bullet">
      <i class="fa-solid fa-ghost"></i>
      <span>{{ text }}</span>
    </p>
    <p v-if="lines.length === 0" class="empty">庄里静悄悄的</p>
  </section>
</template>

<script setup lang="ts">
defineProps<{ lines: string[] }>();
</script>

<style scoped>
.lane-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  padding: 8px 12px 10px;
  border-top: 1px dashed var(--c-border);
}
.bullet {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 13px;
  color: var(--c-ghost);
  text-shadow: 0 0 6px rgba(169, 186, 178, 0.35);
}
.bullet i {
  font-size: 10px;
  opacity: 0.6;
}
.empty {
  width: 100%;
  font-size: 12px;
  color: var(--c-text-muted);
  text-align: center;
}
</style>
