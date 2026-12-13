<script setup lang="ts">
defineProps<{ svg: string }>()
</script>

<template>
  <div class="scene-view" v-html="svg" />
</template>

<style lang="scss" scoped>
.scene-view {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 2px 6px rgb(37 35 36 / 0.07)) drop-shadow(0 12px 32px -8px rgb(37 35 36 / 0.12));
}

.scene-view :deep(svg) {
  width: 100%;
  height: 100%;
}
</style>
