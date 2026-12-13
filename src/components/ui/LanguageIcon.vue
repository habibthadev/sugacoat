<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import IconC from '~icons/devicon/c'
import IconCpp from '~icons/devicon/cplusplus'
import IconCsharp from '~icons/devicon/csharp'
import IconCss from '~icons/devicon/css3'
import IconDocker from '~icons/devicon/docker'
import IconGo from '~icons/devicon/go'
import IconGraphql from '~icons/devicon/apollographql'
import IconHtml from '~icons/devicon/html5'
import IconJava from '~icons/devicon/java'
import IconJs from '~icons/devicon/javascript'
import IconJson from '~icons/devicon/json'
import IconKotlin from '~icons/devicon/kotlin'
import IconLua from '~icons/devicon/lua'
import IconMarkdown from '~icons/devicon/markdown'
import IconPhp from '~icons/devicon/php'
import IconPowershell from '~icons/devicon/powershell'
import IconPython from '~icons/devicon/python'
import IconRuby from '~icons/devicon/ruby'
import IconRust from '~icons/devicon/rust'
import IconSvelte from '~icons/devicon/svelte'
import IconSwift from '~icons/devicon/swift'
import IconToml from '~icons/devicon/toml'
import IconTs from '~icons/devicon/typescript'
import IconVue from '~icons/devicon/vuejs'
import IconYaml from '~icons/devicon/yaml'
import IconZig from '~icons/devicon/zig'
import IconCode from '~icons/solar/code-linear'
import IconDatabase from '~icons/solar/database-linear'
import IconDiff from '~icons/solar/git-diff-linear'
import IconDocument from '~icons/solar/document-text-linear'
import IconLayers from '~icons/solar/layers-linear'
import IconTerminal from '~icons/solar/file-terminal-linear'
import type { LanguageName } from 'sugar-high'

const props = withDefaults(
  defineProps<{
    language: LanguageName
    size?: number
  }>(),
  { size: 20 },
)

const ICONS: Partial<Record<LanguageName, Component>> = {
  javascript: IconJs,
  typescript: IconTs,
  css: IconCss,
  python: IconPython,
  c: IconC,
  go: IconGo,
  glsl: IconCode,
  java: IconJava,
  rust: IconRust,
  json: IconJson,
  diff: IconDiff,
  shell: IconTerminal,
  cpp: IconCpp,
  csharp: IconCsharp,
  sql: IconDatabase,
  html: IconHtml,
  vue: IconVue,
  svelte: IconSvelte,
  yaml: IconYaml,
  markdown: IconMarkdown,
  plaintext: IconDocument,
  ruby: IconRuby,
  kotlin: IconKotlin,
  swift: IconSwift,
  php: IconPhp,
  toml: IconToml,
  powershell: IconPowershell,
  dockerfile: IconDocker,
  graphql: IconGraphql,
  hcl: IconLayers,
  zig: IconZig,
  lua: IconLua,
}

const iconComponent = computed(() => ICONS[props.language] ?? IconCode)
</script>

<template>
  <component
    :is="iconComponent"
    class="language-icon"
    :width="size"
    :height="size"
    aria-hidden="true"
    focusable="false"
  />
</template>

<style lang="scss" scoped>
.language-icon {
  flex: none;
  display: block;
}
</style>
