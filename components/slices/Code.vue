<template>
  <section
    class="code-section"
    :id="'section-' + index"
    v-if="slice.primary.code && prismic.asText(slice.primary.code) != ''"
    :class="{
      'bg-grey_light_six md:pt-7_5 md:pb-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4':
        slice.primary.color_scheme == 'Grey',
      'md:mt-7_5 md:mb-7_5 sm:mt-5 sm:mb-5 mt-4 mb-4':
        slice.primary.color_scheme != 'Grey',
    }"
  >
    <div
      :class="{
        container: slice.primary.show_in_grid,
      }"
    >
      <div v-html="prismic.asText(slice.primary.code)"></div>
    </div>
  </section>
</template>

<script setup>
defineProps(["slice", "index"]);
const prismic = usePrismic();
</script>

<style lang="scss" scoped>
.code-section {
  iframe {
    max-width: 100%;
  }
}
</style>
