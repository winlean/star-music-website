<script setup lang="ts">
import { StarShapes, vStarShape } from '@star/ui'
import shapeLicenseUrl from '@star/ui/shape-license.txt?url&no-inline'

const repo = 'https://gitee.com/ZXHHYJ/star_music'
const releases = 'https://gitee.com/ZXHHYJ/star_music/releases/'

const swatches = [
  { label: '主色', token: '--color-star-primary' },
  { label: '背景', token: '--color-star-background' },
  { label: '表面', token: '--color-star-surface' },
  { label: '描边', token: '--color-star-outline' },
  { label: '正文', token: '--color-star-on-surface' },
  { label: '错误', token: '--color-star-error' }
]

useSeoMeta({
  title: 'Star Music · 开源本地音乐播放器',
  description: 'Star Music 是用 Kotlin 与 Compose 写的开源本地音乐播放器。曲库来自手机本地，也可以来自你自己的 WebDAV 或 Navidrome。',
  ogTitle: 'Star Music · 开源本地音乐播放器',
  ogDescription: '曲库是你的，播放器也是。'
})
</script>

<template>
  <div id="top">
    <!-- Hero -->
    <section class="relative overflow-hidden border-b border-star-outline/70">
      <div
        class="pointer-events-none absolute -top-star-huge right-0 h-[420px] w-[420px] rounded-full bg-star-primary/5 blur-3xl"
        aria-hidden="true"
      />
      <div class="shell grid items-center gap-star-xxxl py-star-huge lg:grid-cols-[1.05fr_0.95fr] lg:py-[72px]">
        <div>
          <p class="eyebrow">开源 · Kotlin Multiplatform</p>
          <h1 class="mt-star-lg text-star-display text-star-on-surface sm:text-star-hero">
            曲库是你的，<br>播放器也是
          </h1>
          <p class="mt-star-xl max-w-xl prose-copy">
            Star Music 把手机里的歌、你自己搭的 WebDAV 目录、或者一台 Navidrome 服务器接在一起。
            扫描、播放、歌词都在本地完成，不上传，也没有广告。
          </p>
          <div class="mt-star-xxl flex flex-wrap items-center gap-star-md">
            <a v-star-shape="StarShapes.button" class="btn btn-primary" :href="releases" target="_blank" rel="noreferrer">下载 Android 版</a>
            <a v-star-shape="StarShapes.button" class="btn btn-quiet" :href="repo" target="_blank" rel="noreferrer">阅读源码</a>
          </div>
          <p class="mt-star-lg text-star-caption text-star-on-surface-variant">
            Android · HarmonyOS · 浏览器（wasmJs，自行托管） · Apache-2.0
          </p>
        </div>

        <div class="relative mx-auto w-full max-w-[320px]">
          <div v-star-shape="{ shape: StarShapes.rounded(34), clipContent: false }" class="rounded-[34px] border border-star-outline bg-star-surface p-2 shadow-star-raised">
            <img
              v-star-shape="StarShapes.rounded(27)"
              src="/shots/player.jpg"
              alt="Star Music 播放页：模糊的封面背景、专辑封面、歌名与进度条"
              class="w-full rounded-[27px]"
              width="1080"
              height="2400"
            >
          </div>
        </div>
      </div>
    </section>

    <!-- 下载 -->
    <section id="download" class="border-b border-star-outline/70 py-star-huge">
      <div class="shell">
        <div class="flex flex-col gap-star-md sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="eyebrow">下载</p>
            <h2 class="section-title mt-star-sm">在你的设备上听</h2>
          </div>
          <a class="link-arrow" :href="releases" target="_blank" rel="noreferrer">全部版本与更新记录 →</a>
        </div>

        <div class="mt-star-xxl grid gap-star-md md:grid-cols-3">
          <article v-star-shape="StarShapes.input" class="rounded-star-input border border-star-outline bg-star-surface p-star-xxl">
            <p class="text-star-caption text-star-on-surface-variant">手机与平板</p>
            <h3 class="mt-star-xs text-star-detail-title text-star-on-surface">Android</h3>
            <p class="mt-star-sm text-star-body text-star-on-surface-variant">
              主要开发平台，跟随最新版本发布。
            </p>
            <a class="mt-star-lg link-arrow" :href="releases" target="_blank" rel="noreferrer">Gitee Releases →</a>
          </article>

          <article v-star-shape="StarShapes.input" class="rounded-star-input border border-star-outline bg-star-surface p-star-xxl">
            <p class="text-star-caption text-star-on-surface-variant">手机与平板</p>
            <h3 class="mt-star-xs text-star-detail-title text-star-on-surface">HarmonyOS</h3>
            <p class="mt-star-sm text-star-body text-star-on-surface-variant">
              仓库中的 <code class="rounded-star-segment bg-star-surface-container px-star-xs py-[1px] text-star-micro">app-ohos</code> 模块，
              按鸿蒙工具链自行构建。
            </p>
            <a class="mt-star-lg link-arrow" :href="repo" target="_blank" rel="noreferrer">查看模块 →</a>
          </article>

          <article v-star-shape="StarShapes.input" class="rounded-star-input border border-star-outline bg-star-surface p-star-xxl">
            <p class="text-star-caption text-star-on-surface-variant">浏览器</p>
            <h3 class="mt-star-xs text-star-detail-title text-star-on-surface">Web</h3>
            <p class="mt-star-sm text-star-body text-star-on-surface-variant">
              <code class="rounded-star-segment bg-star-surface-container px-star-xs py-[1px] text-star-micro">:app-wasm</code> 的 wasmJs 构建，
              产物是静态文件，托管到你自己的服务器即可。
            </p>
            <a class="mt-star-lg link-arrow" :href="repo" target="_blank" rel="noreferrer">查看构建方式 →</a>
          </article>
        </div>
      </div>
    </section>

    <!-- 功能 -->
    <section id="features" class="py-star-huge">
      <div class="shell space-y-star-xxxl">
        <!-- 播放页 -->
        <div class="grid items-center gap-star-xxl lg:grid-cols-2">
          <div class="order-2 lg:order-1">
            <p class="eyebrow">播放</p>
            <h2 class="section-title mt-star-sm">界面跟着封面走</h2>
            <p class="mt-star-lg max-w-lg prose-copy">
              播放页只放封面、歌名和一条进度条。背景按当前封面取色并模糊铺满，切歌时整页颜色跟着换。
              没有推荐位，没有横幅，也没有需要关掉的弹窗。
            </p>
            <p class="mt-star-md text-star-caption text-star-on-surface-variant">
              动态取色 · 版本里所有页面共用同一份配色
            </p>
          </div>
          <figure class="order-1 m-0 lg:order-2">
            <div v-star-shape="{ shape: StarShapes.input, clipContent: false }" class="rounded-star-input border border-star-outline bg-star-surface p-star-xxl shadow-star-floating">
              <p class="text-star-caption text-star-on-surface-variant">当前封面 →</p>
              <div class="mt-star-md grid grid-cols-3 gap-star-sm">
                <div>
                  <div v-star-shape="StarShapes.card" class="h-star-folder-badge rounded-star-card" style="background: var(--color-star-primary)" />
                  <p class="mt-star-xs font-mono text-star-micro text-star-on-surface-variant">primary</p>
                </div>
                <div>
                  <div v-star-shape="StarShapes.card" class="h-star-folder-badge rounded-star-card" style="background: var(--color-star-selected-container)" />
                  <p class="mt-star-xs font-mono text-star-micro text-star-on-surface-variant">selected</p>
                </div>
                <div>
                  <div v-star-shape="StarShapes.card" class="h-star-folder-badge rounded-star-card border border-star-outline" style="background: var(--color-star-background)" />
                  <p class="mt-star-xs font-mono text-star-micro text-star-on-surface-variant">background</p>
                </div>
              </div>
              <p class="mt-star-lg text-star-caption text-star-on-surface-variant">
                播放页、歌词页、列表页从同一份配色取值：主色跟着封面走，其余角色由它派生。
              </p>
            </div>
            <figcaption class="mt-star-md text-center text-star-caption text-star-on-surface-variant">
              同一套令牌 · 换封面即换配色
            </figcaption>
          </figure>
        </div>

        <!-- 歌词 -->
        <div class="grid items-center gap-star-xxl lg:grid-cols-2">
          <ShotFrame
            src="/shots/lyrics.jpg"
            alt="Star Music 歌词页界面"
            caption="歌词页 · 逐字高亮与翻译行"
          />
          <div>
            <p class="eyebrow">歌词</p>
            <h2 class="section-title mt-star-sm">歌词跟得上长音</h2>
            <p class="mt-star-lg max-w-lg prose-copy">
              带逐字时间戳的 LRC 按字高亮，翻译行与原文共用同一条时间轴。
              歌词整页随播放滚动，背景仍然是当前封面。
            </p>
            <p class="mt-star-md text-star-caption text-star-on-surface-variant">
              逐字段时间 · 翻译行 · 自动定位当前句
            </p>
          </div>
        </div>

        <!-- 曲库 -->
        <div class="grid items-center gap-star-xxl lg:grid-cols-2">
          <div class="order-2 lg:order-1">
            <p class="eyebrow">曲库</p>
            <h2 class="section-title mt-star-sm">曲库从哪来，由你决定</h2>
            <p class="mt-star-lg max-w-lg prose-copy">
              扫描手机本地音乐，或者接上一个 WebDAV 目录、一台 Navidrome 服务器。
              列表里直接标出每首歌的码率档位，播放队列显示当前位置与剩余曲目。
            </p>
            <ul class="mt-star-lg flex flex-wrap gap-star-sm text-star-caption">
              <li class="chip">本地文件</li>
              <li class="chip">WebDAV</li>
              <li class="chip">Navidrome</li>
              <li class="chip">HQ / SQ / HR 标签</li>
            </ul>
          </div>
          <ShotFrame
            class="order-1 lg:order-2"
            src="/shots/queue.jpg"
            alt="Star Music 播放队列界面"
            caption="播放队列 · 码率标签与当前曲目"
          />
        </div>

        <!-- 音效 -->
        <div v-star-shape="StarShapes.input" class="rounded-star-input border border-star-outline bg-star-surface p-star-xxl md:p-star-xxxl">
          <div class="grid gap-star-xl md:grid-cols-[0.4fr_0.6fr] md:items-center">
            <div>
              <p class="eyebrow">声音</p>
              <h2 class="section-title mt-star-sm">均衡器与空间效果</h2>
            </div>
            <div>
              <p class="prose-copy">
                均衡器、限幅器和空间效果都跑在播放链路上，与音源格式解耦：
                本地文件、WebDAV、Navidrome 出来的声音走同一条链路，换音源不用换设置。
              </p>
              <div class="mt-star-lg flex flex-wrap gap-star-sm">
                <span class="chip">均衡器</span>
                <span class="chip">限幅器</span>
                <span class="chip">空间效果</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 设计系统 -->
    <section id="star-ui" class="border-y border-star-outline/70 bg-star-surface py-star-huge">
      <div class="shell">
        <div class="max-w-2xl">
          <p class="eyebrow">设计系统</p>
          <h2 class="section-title mt-star-sm">这一页的颜色，来自 star ui</h2>
          <p class="mt-star-lg prose-copy">
            界面由一套 Compose 组件构成，Android 与鸿蒙共用；颜色、圆角、字号抽成设计令牌，
            Compose 与网页共用同一份令牌及连续曲率圆角算法。你正在看的这页也使用同一套 StarShapes 形状。
          </p>
        </div>

        <div class="mt-star-xxl grid gap-star-xl lg:grid-cols-[1.1fr_0.9fr]">
          <!-- 色板 -->
          <div v-star-shape="StarShapes.input" class="rounded-star-input border border-star-outline p-star-xxl">
            <p class="text-star-label font-medium text-star-on-surface">语义色</p>
            <div class="mt-star-lg grid grid-cols-2 gap-star-md sm:grid-cols-3">
              <div
                v-for="swatch in swatches"
                :key="swatch.token"
              >
                <div
                  v-star-shape="StarShapes.card"
                  class="h-star-folder-badge w-full rounded-star-card border border-star-outline"
                  :style="{ background: `var(${swatch.token})` }"
                />
                <p class="mt-star-xs text-star-caption text-star-on-surface">{{ swatch.label }}</p>
                <p class="font-mono text-star-micro text-star-on-surface-variant">{{ swatch.token }}</p>
              </div>
            </div>
          </div>

          <!-- 字级 -->
          <div v-star-shape="StarShapes.input" class="rounded-star-input border border-star-outline p-star-xxl">
            <p class="text-star-label font-medium text-star-on-surface">字级</p>
            <dl class="mt-star-lg space-y-star-md">
              <div class="flex items-baseline justify-between gap-star-md">
                <dt class="text-star-hero text-star-on-surface">Aa</dt>
                <dd class="font-mono text-star-micro text-star-on-surface-variant">hero · 56 / 700</dd>
              </div>
              <div class="flex items-baseline justify-between gap-star-md">
                <dt class="text-star-display text-star-on-surface">Aa</dt>
                <dd class="font-mono text-star-micro text-star-on-surface-variant">display · 44 / 700</dd>
              </div>
              <div class="flex items-baseline justify-between gap-star-md">
                <dt class="text-star-page-title text-star-on-surface">Aa</dt>
                <dd class="font-mono text-star-micro text-star-on-surface-variant">page-title · 34 / 700</dd>
              </div>
              <div class="flex items-baseline justify-between gap-star-md">
                <dt class="text-star-section-title text-star-on-surface">Aa</dt>
                <dd class="font-mono text-star-micro text-star-on-surface-variant">section-title · 24 / 600</dd>
              </div>
              <div class="flex items-baseline justify-between gap-star-md">
                <dt class="text-star-body text-star-on-surface">Aa</dt>
                <dd class="font-mono text-star-micro text-star-on-surface-variant">body · 16 / 400</dd>
              </div>
              <div class="flex items-baseline justify-between gap-star-md">
                <dt class="text-star-caption text-star-on-surface">Aa</dt>
                <dd class="font-mono text-star-micro text-star-on-surface-variant">caption · 13 / 400</dd>
              </div>
            </dl>
          </div>
        </div>

        <p class="mt-star-lg text-star-caption text-star-on-surface-variant">
          当前品牌色 <code class="font-mono">#e41308</code>，卡片 {{ StarShapes.card.radius }} / 输入框 {{ StarShapes.input.radius }}，采用连续曲率圆角。
          Based on Kyant0/Shapes · <a :href="shapeLicenseUrl" target="_blank" rel="noreferrer" class="underline">Apache-2.0 许可</a>
        </p>
      </div>
    </section>

    <!-- 开源 -->
    <section id="opensource" class="py-star-huge">
      <div class="shell flex flex-col gap-star-xl md:flex-row md:items-end md:justify-between">
        <div class="max-w-xl">
          <p class="eyebrow">开源</p>
          <h2 class="section-title mt-star-sm">Apache-2.0，代码都在仓库里</h2>
          <p class="mt-star-lg prose-copy">
            播放核心、音源适配、曲库与界面全部开源。用之前可以先读代码，发现问题可以直接提 issue 或发 patch。
          </p>
        </div>
        <div class="flex flex-wrap gap-star-md">
          <a v-star-shape="StarShapes.button" class="btn btn-primary" :href="repo" target="_blank" rel="noreferrer">打开仓库</a>
          <a v-star-shape="StarShapes.button" class="btn btn-quiet" :href="releases" target="_blank" rel="noreferrer">发布记录</a>
        </div>
      </div>
    </section>
  </div>
</template>
