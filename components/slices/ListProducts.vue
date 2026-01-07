<template>
  <section
    class="list-products-section"
    :id="'section-' + index"
    :class="{ 'bg-grey_light_six': slice.primary.color_scheme == 'Grey' }"
    v-if="slice.products && Object.keys(slice.products).length > 0"
  >
    <div class="container lg:pt-7_5 lg:pb-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4">
      <div class="section-header flex flex-wrap flex-row pb-4 lg:pb-8">
        <div class="lg:w-1/2 w-full pb-0 pr-0 lg:pr-8">
          <PrismicRichText
            v-if="
              slice.primary.list_products_title &&
              prismic.asText(slice.primary.list_products_title) != ''
            "
            :field="slice.primary.list_products_title"
          />
        </div>
        <div class="lg:w-1/2 w-full">
          <PrismicRichText
            v-if="
              slice.primary.list_products_description &&
              prismic.asText(slice.primary.list_products_description) != ''
            "
            :field="slice.primary.list_products_description"
          />
        </div>
      </div>
      <div class="section-items flex flex-wrap">
        <div
          class="section-item w-full md:w-1/2 p-1"
          v-for="(item, index) in slice.items"
          :key="index"
        >
          <div
            class="section-item-inner md:p-4 p-2 h-full flex flex-wrap flex-col justify-between"
            :class="{
              'bg-grey_light_six': slice.primary.color_scheme == 'White',
              'bg-white': slice.primary.color_scheme == 'Grey',
            }"
          >
            <div class="section-item-header w-full mb-3">
              <h6
                class="tagline"
                v-if="prismic.asText(item?.product_tagline) != ''"
              >
                {{ prismic.asText(item.product_tagline) }}
              </h6>
              <h2 v-if="prismic.asText(item?.product_title) != ''">
                {{ prismic.asText(item.product_title) }}
              </h2>
              <div
                v-if="item?.product_image.url"
                class="relative bg-no-repeat bg-cover bg-center"
                :class="{
                  'bg-white': slice.primary.color_scheme == 'Grey',
                  'bg-grey_light_six': slice.primary.color_scheme == 'White',
                }"
              >
                <img
                  class="lazyload"
                  :src="item.product_image.url + '&blur=400&px=16&auto=format'"
                  :srcset="`${item.product_image.url}&fit=clip&max-h=315&max-w=200 300w, ${item.product_image.url} 720w`"
                  :alt="
                    item?.product_image?.alt && item.product_image.alt != ''
                      ? item.product_image.alt
                      : prismic.asText(item.product_title)
                  "
                  :title="item?.image_title ? item.image_title : null"
                  :height="
                    item?.product_image.dimensions &&
                    item.product_image.dimensions?.height
                      ? item.product_image.dimensions.height
                      : null
                  "
                  :width="
                    item?.product_image.dimensions &&
                    item.product_image.dimensions?.width
                      ? item.product_image.dimensions.width
                      : null
                  "
                />
              </div>
            </div>
            <div
              class="section-item-links mt-auto w-full"
              v-if="
                slice?.products[item.product_tag] &&
                slice.products[item.product_tag]?.results
              "
            >
              <NuxtLink
                :to="linkResolver(link)"
                v-for="(link, linkIndex) in slice.products[item.product_tag]
                  .results"
                :key="linkIndex"
                :title="prismic.asText(link?.data?.title)"
              >
                <span v-if="link?.data?.title">
                  {{ prismic.asText(link.data.title) }}
                </span>

                <span class="arrow-link"
                  ><IconArrowRight :data="{ width: '17px', height: '17px' }" />
                </span>
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
      <div
        class="all-products-link lg:pt-7 pt-4"
        v-if="slice.primary.list_products_link"
      >
        <NuxtLink
          v-if="
            slice.primary.list_products_link?.id ||
            slice.primary.list_products_link?.url
          "
          :to="linkResolver(slice.primary.list_products_link)"
          :class="{
            'link-dark white': slice.primary.color_scheme == 'Grey',
          }"
          class="link-button"
          :title="prismic.asText(slice.primary.list_products_link_text)"
        >
          <span>
            {{ prismic.asText(slice.primary.list_products_link_text) }}
          </span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
import linkResolver from "~/app/prismic/linkResolver";
import IconArrowRight from "../icons/IconArrowRight.vue";
const prismic = usePrismic();
defineProps(["slice", "index"]);
</script>

<style lang="scss">
.list-products-section {
  h2 {
    color: $black;
    @include max-mq($mb) {
      font-size: 24px;
    }
  }
  .section-header {
    p {
      font-size: 30px;
      line-height: 1.5;
      @include max-mq($mb) {
        font-size: 20px;
      }
    }
  }
  .section-items {
    margin-left: -10px;
    margin-right: -10px;
  }
  .section-item {
    h2 {
      margin-bottom: 40px;
      @include max-mq(1024px) {
        margin-bottom: 30px;
      }
      @include max-mq($mb) {
        font-size: 30px;
      }
    }
    &-links {
      margin-top: 1.5em;
      a {
        display: block;
        margin-bottom: 1em;
        font-size: 18px;
        line-height: 1.2;
        @include max-mq(640px) {
          margin-bottom: 10px;
        }
        &:last-child {
          margin-bottom: 0;
        }
        &:hover {
          span {
            color: black;
          }
        }
        span {
          color: $turqoise;

          padding: 0;
        }
      }
    }
  }
  .all-products-link {
    text-align: center;
    span {
      color: $turqoise !important;
    }
    .link-dark {
      &:hover {
        span {
          color: $white !important;
        }
      }
    }
    a {
      color: $turqoise !important;
    }
  }
}
</style>
