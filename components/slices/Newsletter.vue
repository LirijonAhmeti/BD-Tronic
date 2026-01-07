<template>
  <section
    class="newsletter-container bg-dark_turqoise"
    :id="'section-' + index"
  >
    <div
      class="container flex lg:flex-row flex-col justify-between items-center"
    >
      <div class="left-section flex flex-col lg:pb-0 pb-3">
        <div class="left-section-header">
          <h6
            class="text-orange uppercase"
            v-if="
              slice.primary['newsletter-tagline'] &&
              prismic.asText(slice.primary['newsletter-tagline']) != ''
            "
          >
            {{ prismic.asText(slice.primary["newsletter-tagline"]) }}
          </h6>
          <PrismicRichText
            :field="slice.primary.headline"
            v-if="
              slice.primary.headline &&
              prismic.asText(slice.primary.headline) != ''
            "
          />
        </div>
        <div
          class="left-section-text"
          v-if="
            slice.primary.newsletter_body_text &&
            prismic.asText(slice.primary.newsletter_body_text) != ''
          "
        >
          <PrismicRichText :field="slice.primary.newsletter_body_text" />
        </div>
      </div>
      <div class="right-section flex flex-col">
        <HubspotFormVue
          :form="
            slice.primary.form && slice.primary.form.id
              ? slice.primary.form
              : slices && slices.data
              ? slices.data.newsletter_form
              : {}
          "
          :index="index"
        />
      </div>
    </div>
  </section>
</template>
<script setup>
import HubspotFormVue from "../general/HubspotForm.vue";
const prismic = usePrismic();
defineProps(["slice", "index", "general", "slices"]);
</script>
<style lang="scss">
.newsletter-container {
  .form-holder {
    iframe {
      display: none !important;
      &:first-child {
        display: block !important;
      }
    }
  }
  .submitted-message {
    color: $white;
    line-height: 1.3;
  }
  .container {
    padding-top: 60px;
    padding-bottom: 60px;
    @include max-mq($lg) {
      padding-top: 50px;
      padding-bottom: 50px;
    }
    @include max-mq($sm) {
      padding-top: 25px;
      padding-bottom: 25px;
    }
    .left-section {
      max-width: 661px;
      width: 100%;
      margin-right: 25px;
      @include max-mq(1024px) {
        margin-right: 0;
      }
      @include max-mq(1200px) {
        max-width: 500px;
      }
      &-header {
        h6 {
          font-size: 16px;
          font-weight: normal;
          margin-bottom: 0.8em;
        }
        > div {
          h2 {
            color: white;
            // font-size: 40px;
            // margin-bottom: 0.5em;
          }
        }
      }
      &-text {
        > div {
          b,
          strong {
            font-size: 18px;
            color: white;
          }
          > p {
            color: $grey_light_secondary;
            font-size: 14px;
            margin-bottom: 10px;
          }
        }
      }
    }
    .right-section {
      max-width: 376px;
      width: 100%;
      iframe {
        width: 100% !important;
      }
    }
  }
}
</style>
