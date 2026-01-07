<template>
  <section
    class="list-section"
    :id="'section-' + index"
    :class="{
      'bg-white': slice.primary.color_scheme == 'White',
      'bg-grey_light_six': slice.primary.color_scheme == 'Grey',
    }"
  >
    <div
      class="container lg:pt-7_5 lg:pb-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4 flex lg:justify-end justify-start"
    >
      <div class="list-wrapper flex flex-col items-center">
        <div
          class="list-wrapper-intro w-full"
          v-if="
            slice.primary &&
            slice.primary.list_title &&
            prismic.asText(slice.primary.list_title) != ''
          "
        >
          <PrismicRichText
            :field="slice.primary.list_title"
            v-if="slice.primary.list_title"
          />
        </div>
        <div v-if="slice && slice.items" class="list-wrapper-inner w-full">
          <div
            :key="index"
            v-for="(item, index) in slice.items"
            class="list-items"
          >
            <PrismicRichText
              class="list-item"
              :field="item.list_item"
              v-if="item.list_item && prismic.asText(item.list_item) != ''"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps(["slice", "index"]);
const prismic = usePrismic();
</script>

<style lang="scss">
.list-wrapper {
  max-width: 670px;
  width: 100%;
  @include max-mq(1024px) {
    max-width: 1024px;
  }
  &-intro {
    h2 {
      font-size: 30px;
      @include max-mq($sm) {
        font-size: 24px;
      }
    }
  }
  .list-items {
    &:not(:last-child) {
      border-bottom: 1px solid $grey_light;
      padding-bottom: 15px;
    }
    &:not(:first-child) {
      padding-top: 15px;
    }
  }
}
</style>
