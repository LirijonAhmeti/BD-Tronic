<template>
  <section
    :id="'section-' + index"
    class="accordion-section global-accordion-section"
    :class="{ 'bg-grey_light_six': slice.primary.color_scheme == 'Grey' }"
    v-if="slices.data.accordions.length > 0"
  >
    <div class="container">
      <div class="accordion-section-header flex flex-wrap">
        <div class="md:w-1/2 w-full md:pr-0 pr-3">
          <PrismicRichText
            v-if="
              slices.data.accordion_headline &&
              prismic.asText(slices.data.accordion_headline) != ''
            "
            :field="slices.data.accordion_headline"
          />
        </div>
        <div class="md:w-1/2 w-full md:pt-0 pt-2">
          <PrismicRichText
            v-if="
              slices.data.accordion_intro_text &&
              prismic.asText(slices.data.accordion_intro_text) != ''
            "
            :field="slices.data.accordion_intro_text"
          />
        </div>
      </div>
      <div class="accordion-wrapper">
        <div
          class="accordion-item"
          v-for="(item, key) in slices.data.accordions"
          :key="key"
          :class="{ 'active-accordion': activeAccordion == key }"
        >
          <div
            class="accordion-item-title"
            @click="
              activeAccordion == key
                ? (activeAccordion = null)
                : (activeAccordion = key)
            "
          >
            <span v-if="item.headline1 && prismic.asText(item.headline1) != ''">
              {{ prismic.asText(item.headline1) }}
            </span>
          </div>
          <div class="accordion-item-content">
            <div>
              <PrismicRichText
                v-if="item.body_text && prismic.asText(item.body_text) != ''"
                :field="item.body_text"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
defineProps(["slice", "index", "general", "slices"]);
const prismic = usePrismic();
const activeAccordion = ref(null);
</script>
<style lang="scss">
.accordion-section {
  padding: 60px 0;
  @include max-mq(640px) {
    padding: 50px 0;
  }
  .accordion-section {
    &-header {
      padding-bottom: 60px;
      @include max-mq(767px) {
        padding-bottom: 30px;
      }
      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        margin-bottom: 0.1em;
        margin-top: 0.1em;
        line-height: 1;
      }
      h2 {
        color: $black;
      }
    }
  }

  .accordion-item-content {
    transition: all 0.4s;
    overflow: hidden;
    display: none;
    width: 100%;
  }
  .accordion-item {
    border-bottom: 1px solid $border_silver;
    &:last-child {
      border-bottom: none;
    }
  }
  .accordion-item-content {
    padding: 0 40px 20px 20px;
    @include max-mq(767px) {
      padding: 0 40px 15px 15px;
    }
    div {
      max-width: 750px;
      font-size: 18px;
      line-height: 28px;
      color: $dark_grey_third;
    }
  }
  .accordion-item-title {
    cursor: pointer;
    color: $turqoise;
    padding: 20px 40px 20px 20px;
    font-size: 18px;
    font-weight: bold;
    line-height: 1.1;
    position: relative;
    @include max-mq(767px) {
      padding: 15px 40px 15px 15px;
    }
    &::after {
      content: "";
      position: absolute;
      width: 11px;
      height: 11px;
      border: 2px solid $turqoise;
      border-right: none;
      border-top: none;
      right: 5px;
      top: 20px;
      transform: rotate(-45deg);
    }
  }
  .active-accordion {
    .accordion-item-content {
      height: 100%;
      transition: all 0s;
      display: block;
    }
    .accordion-item-title {
      &::after {
        border-right: 2px solid $turqoise;
        border-top: 2px solid $turqoise;
        border-left: none;
        border-bottom: none;
        top: 25px;
      }
    }
  }
}
</style>
