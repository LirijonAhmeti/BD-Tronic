<template>
  <section
    :id="'section-' + index"
    class="logo-section lg:pt-7_5 lg:pb-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4"
    :class="{
      'bg-white': slice.primary.color_scheme == 'White',
      'bg-grey_light_six': slice.primary.color_scheme == 'Grey',
    }"
  >
    <div class="logo-wrapper container">
      <PrismicRichText
        class=""
        v-if="
          slice.primary.description &&
          slice.primary.description &&
          prismic.asText(slice.primary.description) != ''
        "
        :field="slice.primary && slice.primary.description"
      />
      <div
        v-if="slice && slice.items.length"
        class="logo-list flex flex-wrap justify-center lg:mt-8 sm:mt-6 mt-4"
      >
        <div
          :key="index"
          v-for="(item, index) in slice.items"
          class="logo-list-item md:w-1/4 w-1/2"
        >
          <a
            v-if="item.logo_link && (item.logo_link.id || item.logo_link.url)"
            :href="linkResolver(item.logo_link)"
          >
            <div class="logo-wrapper p-1 h-full">
              <div class="bg-grey_light_six h-full">
                <div
                  v-if="item.logo.url && Object.keys(item.logo.url).length > 0"
                  class="relative bg-no-repeat bg-contain bg-center lazyload"
                  :class="{
                    'bg-white': slice.primary.color_scheme == 'Grey',
                    'bg-grey_light_six': slice.primary.color_scheme == 'White',
                  }"
                  :style="{
                    'max-width': '100%',
                    'padding-top': '51%',
                    backgroundImage: item.logo.url,
                  }"
                ></div>
                <div v-else class="bg-grey_light_six h-10 w-full"></div>
              </div>
            </div>
          </a>
          <div class="logo-wrapper p-1 h-full" v-else>
            <div class="bg-grey_light_six h-full">
              <div
                v-if="item.logo.url && Object.keys(item.logo.url).length > 0"
                class="relative bg-no-repeat bg-contain bg-center lazyload"
                :class="{
                  'bg-white': slice.primary.color_scheme == 'Grey',
                  'bg-grey_light_six': slice.primary.color_scheme == 'White',
                }"
                :style="{
                  'max-width': '100%',
                  'padding-top': '51%',
                  backgroundImage: item.logo.url,
                }"
              ></div>
              <div v-else class="bg-grey_light_six h-10 w-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import linkResolver from "~/app/prismic/linkResolver";
defineProps(["slice", "index"]);
const prismic = usePrismic();
</script>
<style lang="scss">
.logo-section {
  .logo-wrapper {
    h2 {
      color: black;
    }
    p {
      color: $grey_blue;
    }
    .logo-list {
      margin-left: -15px;
      margin-right: -15px;
      &-item {
        .logo-wrapper {
        }
      }
    }
  }
}
</style>
