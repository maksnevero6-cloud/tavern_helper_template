<template>
  <section class="incense" :class="state">
    <div class="label">
      <i class="fa-solid fa-fire-flame-simple"></i>
      <span>{{ title }}</span>
    </div>
    <div v-if="active" class="sticks" :title="`距上次温养 ${days} 日`">
      <span v-for="index in 7" :key="index" class="stick" :class="{ burnt: index <= days }"></span>
    </div>
    <p v-if="active" class="note">{{ note }}</p>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ days: number; active: boolean }>();

const state = computed(() => {
  if (!props.active) return 'idle';
  if (props.days >= 10) return 'withered';
  if (props.days > 7) return 'overdue';
  return 'normal';
});

const title = computed(() => {
  if (!props.active) return '无灵胎可温养';
  return `距上次温养 ${props.days} 日`;
});

const note = computed(() => {
  switch (state.value) {
    case 'withered':
      return '灵胎已萎缩';
    case 'overdue':
      return `灵胎不稳，再过 ${10 - props.days} 日萎缩`;
    default:
      return `还剩 ${Math.max(0, 7 - props.days)} 日须温养`;
  }
});
</script>

<style scoped>
.incense {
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
  color: var(--c-text-muted);
  font-size: 12px;
}
.sticks {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
  height: 18px;
}
.stick {
  border-left: 2px solid var(--c-text-muted);
  margin-left: 50%;
  opacity: 0.9;
  transition: opacity 0.6s ease;
}
.stick.burnt {
  opacity: 0.2;
}
.note {
  font-size: 12px;
  color: var(--c-text-muted);
}
.overdue .label i,
.overdue .note {
  color: var(--c-danger);
}
.overdue .stick {
  border-color: var(--c-danger);
  animation: flicker 1.6s ease-in-out infinite;
}
.withered .label,
.withered .note {
  color: var(--c-danger);
}
.withered .stick {
  border-color: var(--c-border);
  opacity: 0.2;
}
.idle .label {
  color: var(--c-text-muted);
}
@keyframes flicker {
  0%,
  100% {
    opacity: 0.9;
  }
  50% {
    opacity: 0.35;
  }
}
</style>
