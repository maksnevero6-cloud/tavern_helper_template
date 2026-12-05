<template>
  <div class="card">
    <header class="header">
      <span class="seal">温魂</span>
      <button class="toggle" :class="{ off: !show_danmaku }" type="button" @click="show_danmaku = !show_danmaku">
        <i class="fa-solid" :class="show_danmaku ? 'fa-ghost' : 'fa-eye-slash'"></i>
        <span>{{ show_danmaku ? '鬼语' : '鬼语已关' }}</span>
      </button>
    </header>
    <div class="body">
      <PregnancySeal :month="month" />
      <IncenseCountdown :days="days" :active="month > 0" />
    </div>
    <DanmakuLane v-if="show_danmaku" :lines="danmaku_lines" />
  </div>
</template>

<script setup lang="ts">
import DanmakuLane from './components/DanmakuLane.vue';
import IncenseCountdown from './components/IncenseCountdown.vue';
import PregnancySeal from './components/PregnancySeal.vue';
import { useDataStore } from './store';

const store = useDataStore();
const month = computed(() => store.data.蓝忘机.孕期月数);
const days = computed(() => store.data.蓝忘机.距上次温养);

const show_danmaku = useLocalStorage<boolean>('温魂:show_danmaku', true);

function read_danmaku(): string[] {
  const message = getChatMessages(getCurrentMessageId())[0]?.message ?? '';
  const matched = message.match(/<danmaku>([\s\S]*?)<\/danmaku>/i);
  if (!matched) return [];
  return matched[1]
    .split('\n')
    .map(line => line.replace(/^[\s\-*·•\d.、]+/, '').trim())
    .filter(line => line.length > 0)
    .slice(0, 8);
}

const danmaku_lines = ref<string[]>(read_danmaku());
</script>

<style scoped>
.card {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  background-color: var(--c-surface);
  background-image:
    radial-gradient(circle at 20% 10%, rgba(221, 211, 191, 0.04), transparent 40%),
    radial-gradient(circle at 80% 90%, rgba(184, 50, 42, 0.05), transparent 45%);
  border: 1px solid var(--c-border);
  color: var(--c-text);
  font-family: var(--font-paper);
  line-height: 1.5;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  border-bottom: 1px solid var(--c-border);
  background-color: var(--c-surface-raised);
}
.seal {
  padding: 2px 6px;
  border: 1.5px solid var(--c-accent);
  color: var(--c-accent);
  font-size: 13px;
  letter-spacing: 0.3em;
  writing-mode: horizontal-tb;
}
.toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 2px 8px;
  border: 1px solid var(--c-border);
  background: transparent;
  color: var(--c-ghost);
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
}
.toggle.off {
  color: var(--c-text-muted);
}
.body {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: 12px;
}
@media (max-width: 480px) {
  .body {
    grid-template-columns: 1fr;
  }
}
</style>
