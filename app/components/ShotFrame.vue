<script setup lang="ts">
import { StarShapes, vStarShape } from '@star/ui'

defineProps<{
  src: string
  alt: string
  caption?: string
}>()
</script>

<template>
  <figure class="m-0">
    <div v-star-shape="{ shape: StarShapes.rounded(34), clipContent: false }" class="mx-auto w-full max-w-[300px] rounded-[34px] border border-star-outline bg-star-surface p-2 shadow-star-floating">
      <img
        v-star-shape="StarShapes.rounded(27)"
        :src="src"
        :alt="alt"
        width="1080"
        height="2400"
        class="w-full rounded-[27px]"
        loading="lazy"
      >
    </div>
    <figcaption v-if="caption" class="mt-star-md text-center text-star-caption text-star-on-surface-variant">
      {{ caption }}
    </figcaption>
  </figure>
</template>
