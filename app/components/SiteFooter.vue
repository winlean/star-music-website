<script setup lang="ts">
import fontLicenseUrl from '@star/ui/font-license.txt?url&no-inline'
</script>

<template>
  <footer class="border-t border-star-outline/70 py-star-huge">
    <div class="shell flex flex-col gap-star-lg text-star-caption text-star-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
      <div class="space-y-star-xs">
        <p>© 2026 Star Music · 以 Apache-2.0 协议开源</p>
        <p>本网站使用 HarmonyOS Sans 字体 · © Huawei Device Co., Ltd. · <a :href="fontLicenseUrl" target="_blank" rel="noreferrer" class="underline hover:text-star-on-surface">字体许可</a></p>
      </div>
      <div class="flex items-center gap-star-lg">
        <a
          href="https://gitee.com/ZXHHYJ/star_music"
          target="_blank"
          rel="noreferrer"
          class="no-underline hover:text-star-on-surface"
        >仓库</a>
        <a
          href="https://gitee.com/ZXHHYJ/star_music/releases/"
          target="_blank"
          rel="noreferrer"
          class="no-underline hover:text-star-on-surface"
        >发布记录</a>
        <a href="#top" class="no-underline hover:text-star-on-surface">回到顶部</a>
      </div>
    </div>
  </footer>
</template>
