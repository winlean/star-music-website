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
  description: 'Star Music 是用 Kotlin 与 Compose 写的开源本地音乐播放器。曲库只扫描手机本地文件，不上传、没有广告。',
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
            Star Music 直接扫描手机里的音频，按文件夹、专辑与歌手整理成曲库。
            扫描、播放、歌词都在本地完成，不上传，也没有广告。
          </p>
          <div class="mt-star-xxl flex flex-wrap items-center gap-star-md">
            <a v-star-shape="StarShapes.button" class="btn btn-primary" :href="releases" target="_blank" rel="noreferrer">下载 Android 版</a>
            <a v-star-shape="StarShapes.button" class="btn btn-quiet" :href="repo" target="_blank" rel="noreferrer">阅读源码</a>
          </div>
          <p class="mt-star-lg text-star-caption text-star-on-surface-variant">
            Android · MIT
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

        <div class="mt-star-xxl grid gap-star-md md:grid-cols-2">
          <article v-star-shape="StarShapes.input" class="rounded-star-input border border-star-outline bg-star-surface p-star-xxl">
            <p class="text-star-caption text-star-on-surface-variant">手机与平板</p>
            <h3 class="mt-star-xs text-star-detail-title text-star-on-surface">Android</h3>
            <p class="mt-star-sm text-star-body text-star-on-surface-variant">
              主要开发平台，跟随最新版本发布。
            </p>
            <a class="mt-star-lg link-arrow" :href="releases" target="_blank" rel="noreferrer">Gitee Releases →</a>
          </article>

          <article v-star-shape="StarShapes.input" class="rounded-star-input border border-star-outline bg-star-surface p-star-xxl">
            <p class="text-star-caption text-star-on-surface-variant">自行打包</p>
            <h3 class="mt-star-xs text-star-detail-title text-star-on-surface">从源码构建</h3>
            <p class="mt-star-sm text-star-body text-star-on-surface-variant">
              仓库里是 <code class="rounded-star-segment bg-star-surface-container px-star-xs py-[1px] text-star-micro">:app</code>、<code class="rounded-star-segment bg-star-surface-container px-star-xs py-[1px] text-star-micro">:ui</code>、<code class="rounded-star-segment bg-star-surface-container px-star-xs py-[1px] text-star-micro">:ffmpeg</code> 三个模块，
              用自带的 Gradle wrapper 就能打 APK。
            </p>
            <a class="mt-star-lg link-arrow" :href="repo" target="_blank" rel="noreferrer">查看仓库 →</a>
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
            <h2 class="section-title mt-star-sm">播放页只有封面和歌名</h2>
            <p class="mt-star-lg max-w-lg prose-copy">
              播放页只放封面、歌名和一条进度条。背景用当前封面做模糊铺满，切歌时跟着换。
              没有推荐位，没有横幅，也没有需要关掉的弹窗。
            </p>
            <p class="mt-star-md text-star-caption text-star-on-surface-variant">
              动态取色 · 配色可跟随系统壁纸，也可固定为默认的白月朱砂
            </p>
          </div>
          <figure class="order-1 m-0 lg:order-2">
            <div v-star-shape="{ shape: StarShapes.input, clipContent: false }" class="rounded-star-input border border-star-outline bg-star-surface p-star-xxl shadow-star-floating">
              <p class="text-star-caption text-star-on-surface-variant">当前主题 →</p>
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
                播放页、歌词页、列表页从同一份配色取值：主色来自主题，其余角色由它派生。
              </p>
            </div>
            <figcaption class="mt-star-md text-center text-star-caption text-star-on-surface-variant">
              同一套令牌 · 换主题即换配色
            </figcaption>
          </figure>
        </div>

        <!-- 歌词 -->
        <div class="grid items-center gap-star-xxl lg:grid-cols-2">
          <ShotFrame
            src="/shots/lyrics.jpg"
            alt="Star Music 歌词页界面"
            caption="歌词页 · 逐行高亮与翻译行"
          />
          <div>
            <p class="eyebrow">歌词</p>
            <h2 class="section-title mt-star-sm">歌词跟着句子走</h2>
            <p class="mt-star-lg max-w-lg prose-copy">
              歌词来自音频内嵌的 LYRICS 标签，或与音频同名的 .lrc 文件；按时间戳逐行高亮，
              同一时间戳下的第二行作为翻译行。
              歌词页随播放滚动，背景仍然是当前封面。
            </p>
            <p class="mt-star-md text-star-caption text-star-on-surface-variant">
              行级时间轴 · 翻译行 · 点击跳转
            </p>
          </div>
        </div>

        <!-- 曲库 -->
        <div class="grid items-center gap-star-xxl lg:grid-cols-2">
          <div class="order-2 lg:order-1">
            <p class="eyebrow">曲库</p>
            <h2 class="section-title mt-star-sm">曲库就在手机里</h2>
            <p class="mt-star-lg max-w-lg prose-copy">
              只扫描手机本地音频，按文件夹、专辑与歌手归类，支持搜索与自定义排序。
              列表里按码率与位深标出 HR / SQ / HQ 音质标签，播放队列显示当前位置与剩余曲目。
            </p>
            <ul class="mt-star-lg flex flex-wrap gap-star-sm text-star-caption">
              <li class="chip">本地扫描</li>
              <li class="chip">文件夹</li>
              <li class="chip">专辑</li>
              <li class="chip">歌手</li>
              <li class="chip">歌单</li>
              <li class="chip">音质标签</li>
            </ul>
          </div>
          <ShotFrame
            class="order-1 lg:order-2"
            src="/shots/queue.jpg"
            alt="Star Music 播放队列界面"
            caption="播放队列 · 音质标签与当前曲目"
          />
        </div>

        <!-- 音效 -->
        <div v-star-shape="StarShapes.input" class="rounded-star-input border border-star-outline bg-star-surface p-star-xxl md:p-star-xxxl">
          <div class="grid gap-star-xl md:grid-cols-[0.4fr_0.6fr] md:items-center">
            <div>
              <p class="eyebrow">声音</p>
              <h2 class="section-title mt-star-sm">多频段均衡器</h2>
            </div>
            <div>
              <p class="prose-copy">
                均衡器跑在系统音频链路上，频段数量与增益范围由设备实现决定；
                开关状态与每个频段的增益会被记住，下次打开还是这套设置。
              </p>
              <div class="mt-star-lg flex flex-wrap gap-star-sm">
                <span class="chip">均衡器</span>
                <span class="chip">播放记忆</span>
                <span class="chip">耳机拔出暂停</span>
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
            界面由一套 Compose 组件构成；颜色、圆角、字号抽成设计令牌，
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
          <h2 class="section-title mt-star-sm">MIT，代码都在仓库里</h2>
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
