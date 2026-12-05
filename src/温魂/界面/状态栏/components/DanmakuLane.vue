<template>
  <section class="lane-wrap" :style="{ height: `${lane_count * 22 + 8}px` }">
    <span
      v-for="item in items"
      :key="item.id"
      class="bullet"
      :style="{
        top: `${item.lane * 22 + 4}px`,
        animationDuration: `${item.duration}s`,
        animationDelay: `${item.delay}s`,
      }"
      >{{ item.text }}</span
    >
    <p v-if="items.length === 0" class="empty">庄里静悄悄的</p>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ lines: string[] }>();

const lane_count = 3;

const items = computed(() =>
  props.lines.map((text, index) => ({
    id: `${index}-${text}`,
    text,
    lane: index % lane_count,
    // 同一条轨道上的弹幕错开出场，避免重叠
    delay: Math.floor(index / lane_count) * 3.2 + (index % lane_count) * 0.9,
    duration: 11 + (index % 3) * 1.5,
  })),
);
</script>

<style scoped>
.lane-wrap {
  position: relative;
  overflow: hidden;
  border-top: 1px dashed var(--c-border);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.bullet {
  position: absolute;
  left: 100%;
  white-space: nowrap;
  font-size: 13px;
  color: var(--c-ghost);
  opacity: 0;
  text-shadow: 0 0 6px rgba(169, 186, 178, 0.45);
  animation-name: drift;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  animation-fill-mode: both;
}
.empty {
  padding: 6px 0;
  font-size: 12px;
  color: var(--c-text-muted);
  text-align: center;
}
@keyframes drift {
  0% {
    transform: translateX(0);
    opacity: 0;
  }
  6% {
    opacity: 0.85;
  }
  90% {
    opacity: 0.85;
  }
  100% {
    transform: translateX(calc(-100vw - 100%));
    opacity: 0;
  }
}
</style>
