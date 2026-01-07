<template>
  <section class="big-image-text" :id="'section-' + index">
    <div
      v-if="Object.keys(slice.primary.background_image).length > 0"
      class="bg-desktop lazyload flex min-h-screen md:pt-8 md:pb-10 sm:pt-5 sm:pb-5 pt-4 pb-4 w-full relative bg-no-repeat bg-cover bg-center image-wrapper self-end flex-col"
      :style="{backgroundImage: `url(${slice.primary.background_image.url})`}"
    >
      <div
        class="big-container flex flex-row justify-end items-end sm:mt-auto mt-6"
      >
        <div
          v-if="Object.keys(slice.primary.background_image).length > 0"
          class="bg-mobile lazyload flex min-h-screen md:pt-8 md:pb-10 sm:pt-5 sm:pb-5 pt-4 pb-4 w-full relative bg-no-repeat bg-cover bg-center image-wrapper self-end flex-col"
          :style="{backgroundImage: `url(${slice.primary.background_image.url})`}"
        ></div>
        <div class="intro flex flex-col items-baseline p-6">
          <h6
            class="tagline"
            v-if="
              slice.primary.big_image_tagline &&
              prismic.asText(slice.primary.big_image_tagline) != ''
            "
          >
            {{ prismic.asText(slice.primary.big_image_tagline) }}
          </h6>
          <div class="md:mb-7 mb-4">
            <PrismicRichText
              :field="slice.primary.headline"
              v-if="prismic.asText(slice.primary.headline) != ''"
            />
            <PrismicRichText
              v-if="prismic.asText(slice.primary.body_text) != ''"
              class="text-5xl"
              :field="slice.primary.body_text"
            />
          </div>

          <PrismicLink
            class="link-button md:mb-7 mb-4"
            :field="slice.primary.link"
            :title="prismic.asText(slice.primary.cta_text)"
            v-if="slice.primary.link.id || slice.primary.link.url"
          >
            {{ prismic.asText(slice.primary.cta_text) }}
          </PrismicLink>
          <div class="links-wrapper">
            <ul class="list-none m-0">
              <li v-for="(item, key) in slice.items" :key="key">
                <PrismicLink
                  class="inline-block link-turqoise"
                  v-if="
                    item.big_image_quick_links.data &&
                    item.big_image_quick_links.data.title
                  "
                  :field="item.big_image_quick_links"
                  :title="prismic.asText(item.big_image_quick_links.data.title)"
                >
                  {{ prismic.asText(item.big_image_quick_links.data.title) }}
                  <IconArrowRight :data="{ width: '17px', height: '17px' }" />
                </PrismicLink>
                <PrismicLink
                  v-if="
                    item.big_image_quick_links.data &&
                    item.big_image_quick_links.data.name
                  "
                  :field="item.big_image_quick_links"
                  :title="prismic.asText(item.big_image_quick_links.data.name)"
                >
                  {{ prismic.asText(item.big_image_quick_links.data.name) }}
                  <IconArrowRight :data="{ width: '17px', height: '17px' }" />
                </PrismicLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import IconArrowRight from "../icons/IconArrowRight.vue";
const props = defineProps(["slice", "index"]);
const prismic = usePrismic();
</script>
<style lang="scss">
.big-image-text {
  .big-container {
    @include max-mq($mb) {
      padding-left: 0;
      padding-right: 0;
      margin-left: 0;
      margin-right: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
  }
  .intro {
    bottom: 170px;
    right: 170px;
    width: 572px;
    background-color: white;
    @include max-mq($mb) {
      bottom: unset;
      right: unset;
      width: 100%;
      padding: 0 20px;
    }
    .tagline {
      @include max-mq($mb) {
        margin: 20px 0;
      }
    }
    h2 {
      // font-size: 40px;
      font-weight: normal;
      @include max-mq($sm) {
        font-size: 30px;
      }
    }
    .links-wrapper {
      li {
        //   margin-bottom: 0;
        a {
          font-size: 18px;
          //  padding: 5px 0;
          @include max-mq($sm) {
            // font-size: 14px;
            line-height: 1.2;
          }
        }
      }
    }
  }
  .bg-desktop {
    @include max-mq($mb) {
      background-image: none !important;
    }
  }
  .bg-mobile {
    display: block;
    margin: 0 0 20px;
    padding: 0;
    min-height: 300px;
    height: 300px;
    @include min-mq($mb + 1px) {
      display: none;
    }
  }
}
</style>
