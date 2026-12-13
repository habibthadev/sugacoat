<script setup lang="ts">
import { computed } from 'vue'
import { copy } from '../../content/copy'
import { useLayoutMode } from '../../composables/useLayoutMode'
import { useAppearanceStore } from '../../stores/appearance'
import BackgroundPicker from './BackgroundPicker.vue'
import FontSizeControl from './FontSizeControl.vue'
import FormatControl from './FormatControl.vue'
import LanguagePicker from './LanguagePicker.vue'
import PaddingControl from './PaddingControl.vue'
import ThemePicker from './ThemePicker.vue'
import ToggleControl from './ToggleControl.vue'
import WindowControl from './WindowControl.vue'

const { isDesktop } = useLayoutMode()
const appearance = useAppearanceStore()

const linesOn = computed({
  get: () => appearance.lineNumbers,
  set: (v: boolean) => { appearance.lineNumbers = v },
})
const darkOn = computed({
  get: () => appearance.darkMode,
  set: (v: boolean) => { appearance.setDarkMode(v) },
})
</script>

<template>
  <section class="control-bar-wrap" :aria-label="copy.controls.region">
    <div v-if="isDesktop" class="control-bar desktop-bar">
      <ThemePicker />
      <BackgroundPicker />
      <span class="bar-divider" aria-hidden="true" />
      <PaddingControl />
      <FontSizeControl />
      <span class="bar-divider" aria-hidden="true" />
      <ToggleControl v-model="darkOn" :label="copy.controls.darkMode" />
      <ToggleControl v-model="linesOn" :label="copy.controls.lineNumbers" />
      <WindowControl />
      <LanguagePicker />
      <FormatControl />
    </div>
    <div v-else class="mobile-bar">
      <div class="mobile-bar-inner">
        <div class="mobile-pickers">
          <div class="mobile-tile-group">
            <ThemePicker compact />
            <span class="mobile-tile-label">{{ copy.controls.theme }}</span>
          </div>
          <div class="mobile-tile-group">
            <BackgroundPicker compact />
            <span class="mobile-tile-label">{{ copy.controls.background }}</span>
          </div>
          <div class="mobile-tile-group">
            <WindowControl compact />
            <span class="mobile-tile-label">{{ copy.controls.chrome }}</span>
          </div>
          <div class="mobile-tile-group">
            <LanguagePicker compact />
            <span class="mobile-tile-label">{{ copy.controls.language }}</span>
          </div>
        </div>
        <div class="mobile-inline-row">
          <div class="mobile-inline-group">
            <PaddingControl compact />
            <span class="mobile-tile-label">{{ copy.controls.padding }}</span>
          </div>
          <div class="mobile-inline-group">
            <FontSizeControl compact />
            <span class="mobile-tile-label">{{ copy.controls.fontSize }}</span>
          </div>
          <div class="mobile-inline-group">
            <ToggleControl v-model="darkOn" :label="copy.controls.darkMode" />
            <span class="mobile-tile-label">{{ copy.controls.darkShort }}</span>
          </div>
          <div class="mobile-inline-group">
            <ToggleControl v-model="linesOn" :label="copy.controls.lineNumbers" />
            <span class="mobile-tile-label">{{ copy.controls.linesShort }}</span>
          </div>
          <div class="mobile-inline-group mobile-format-group">
            <FormatControl compact />
            <span class="mobile-tile-label">{{ copy.controls.format }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style lang="scss" src="./ControlBar.scss" />
