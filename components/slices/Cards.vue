<template>
  <section
    :id="'section-' + index"
    class="card-section"
    :class="{
      'bg-white': slice.primary.color_scheme == 'White',
      'bg-grey_light_six': slice.primary.color_scheme == 'Grey',
    }"
  >
    <div class="card-wrapper lg:pb-7_5 lg:pt-7_5 pb-5 pt-5">
      <div class="container">
        <div class="card-inner-wrapper flex flex-wrap">
          <div
            class="page-wrapper w-full lg:w-1/3 md:w-1/2 md:pl-2 md:pr-2 mb-5"
            v-for="(item, index) in slice.items"
          >
            <div
              :key="index"
              v-if="item?.page && item?.page?.id && !item?.page?.isBroken"
            >
              <div
                class="page-inner-wrapper flex items-center justify-center shadow-md hover:shadow-lg p-2 bg-center bg-cover"
                :style="elementStyle(item)"
                :class="{
                  'bg-grey_light_six': slice.primary.color_scheme == 'White',
                  'bg-white': slice.primary.color_scheme == 'Grey',
                }"
              >
                <NuxtLink
                  v-if="item?.page?.id || item?.page?.url"
                  :to="linkResolver(item.page)"
                  :title="
                    item.page.data.title
                      ? prismic.asText(item.page.data.title)
                      : null
                  "
                ></NuxtLink>

                <div class="page-text-wrapper relative">
                  <h3
                    v-if="
                      item.page.data.title &&
                      prismic.asText(item.page.data.title) != ''
                    "
                    class="text-white m-0 text-center cursor-pointer"
                  >
                    {{ prismic.asText(item.page.data.title) }}
                  </h3>
                </div>
              </div>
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
function elementStyle(slide) {
  let style = {};
  if (slide.page && slide.page.data && slide.page.data.hero_image) {
    if (slide.page.data.hero_image.Related) {
      style.backgroundImage =
        "url(" + slide.page.data.hero_image.Related.url + ")";
    } else {
      style.backgroundImage = "url(" + slide.page.data.hero_image.url + ")";
    }
  }
  return style;
}
</script>
<style lang="scss">
.card-section {
  .card-inner-wrapper {
    margin-left: -15px;
    margin-right: -15px;
  }
  .page-inner-wrapper {
    min-height: 300px;
    overflow: hidden;
    position: relative;
    transition: all 0.4s;
    &::before {
      content: "";
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      background: rgba($dark_turqoise, 0.6);
      transition: all 0.4s;
    }
    &:hover {
      &::before {
        background: rgba($dark_turqoise, 0.9);
      }
    }
    > * {
      z-index: 2;
    }
    a {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 5;
    }
  }
}
</style>
