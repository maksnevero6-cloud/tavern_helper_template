<template>
  <section class="seal-row">
    <div class="label">
      <i class="fa-solid fa-moon"></i>
      <span>{{ stage_name }}</span>
      <span v-if="month > 0" class="month">第{{ to_chinese(month) }}月</span>
    </div>
    <div class="dots" :title="`孕期 ${month} / 10 月`">
      <span
        v-for="index in 10"
        :key="index"
        class="dot"
        :class="{ filled: index <= month, current: index === month }"
      ></span>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ month: number }>();

const stage_name = computed(() => {
  const month = props.month;
  if (month <= 0) return '尚未结胎';
  if (month <= 3) return '孕早期';
  if (month <= 6) return '孕中期';
  if (month <= 9) return '孕晚期';
  return '足月';
});

const numerals = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
function to_chinese(value: number): string {
  return numerals[_.clamp(value, 0, 10)];
}
</script>

<style scoped>
.seal-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.label {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 14px;
  letter-spacing: 0.15em;
}
.label i {
  color: var(--c-accent);
  font-size: 12px;
}
.month {
  color: var(--c-text-muted);
  font-size: 12px;
}
.dots {
  display: grid;
  grid-template-columns: repeat(10, 1fr);
  gap: 6px;
}
.dot {
  aspect-ratio: 1;
  border: 1px solid var(--c-border);
  border-radius: 2px;
  transform: rotate(45deg);
  max-width: 16px;
  justify-self: center;
  width: 100%;
  transition:
    background-color 0.6s ease,
    box-shadow 0.6s ease;
}
.dot.filled {
  background-color: var(--c-accent);
  border-color: var(--c-accent);
}
.dot.current {
  box-shadow: 0 0 8px var(--c-accent-soft);
}
</style>
