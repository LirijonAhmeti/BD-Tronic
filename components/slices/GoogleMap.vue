<template>
  <div
    class="google-map-wrapper lg:mt-7_5 lg:mb-7_5 mt-5 mb-5 container"
    :id="'section-' + index"
  >
    <div class="google-map-holder">
      <div v-html="prismic.asText(slice.primary.map)"></div>
    </div>
  </div>
</template>

<script setup>
defineProps(["slice", "index"]);
const prismic = usePrismic();
</script>

<style lang="scss">
.google-map-holder {
  position: relative;
  padding-top: 56.25%;
  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
  }
}
</style>
