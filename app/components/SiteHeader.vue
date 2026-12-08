<script setup lang="ts">
import { StarShapes, vStarShape } from '@star/ui'
</script>

<template>
  <header class="border-b border-star-outline/70">
    <div class="shell flex h-star-toolbar-compact items-center justify-between">
      <a href="#top" class="flex items-center gap-star-sm no-underline">
        <img
          v-star-shape="StarShapes.card"
          src="/icon.png"
          alt=""
          class="size-star-action-compact rounded-star-card"
        >
        <span class="text-star-navigation-title font-semibold text-star-on-surface">Star Music</span>
      </a>

      <nav class="flex items-center gap-star-lg text-star-label">
        <a href="#download" class="text-star-on-surface-variant no-underline hover:text-star-on-surface">下载</a>
        <a href="#features" class="hidden text-star-on-surface-variant no-underline hover:text-star-on-surface sm:inline">功能</a>
        <a href="#star-ui" class="hidden text-star-on-surface-variant no-underline hover:text-star-on-surface sm:inline">设计系统</a>
        <a
          href="https://gitee.com/ZXHHYJ/star_music"
          target="_blank"
          rel="noreferrer"
          class="text-star-on-surface-variant no-underline hover:text-star-on-surface"
        >源码</a>
      </nav>
    </div>
  </header>
</template>
