<template>
  <section
    :id="'section-' + index"
    class="big-list-section"
    :class="{ 'bg-grey_light_six': slice.primary.color_scheme == 'Grey' }"
  >
    <div class="container lg:pt-7_5 lg:pb-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4">
      <div class="section-header">
        <PrismicRichText
          v-if="
            slice.primary.headline &&
            prismic.asText(slice.primary.headline) != ''
          "
          :field="slice.primary.headline"
        />
        <div v-if="prismic.asText(slice.primary.intro_text) != ''">
          <PrismicRichText
            v-if="
              slice.primary.intro_text &&
              prismic.asText(slice.primary.intro_text) != ''
            "
            :field="slice.primary.intro_text"
          />
        </div>
      </div>
      <div
        v-if="slice.primary.big_list_image && slice.primary.big_list_image.url"
        class="big-list-image mt-5"
      >
        <img
          class="w-full lazyload"
          :title="slice.primary.image_title ? slice.primary.image_title : null"
          :srcset="slice.primary.big_list_image.url"
          :src="
            slice.primary.big_list_image.url + '&blur=400&px=16&auto=format'
          "
          :height="
            slice.primary.big_list_image.dimensions &&
            slice.primary.big_list_image.dimensions.height
              ? slice.primary.big_list_image.dimensions.height
              : null
          "
          :width="
            slice.primary.big_list_image.dimensions &&
            slice.primary.big_list_image.dimensions.width
              ? slice.primary.big_list_image.dimensions.width
              : null
          "
          :alt="slice.primary.big_list_image.alt"
        />
      </div>
      <div class="big-list-wrapper flex flex-col">
        <div
          class="big-list-wrapper-item w-full pb-4 border-b border-solid border-dark_grey_third"
          v-for="(item, key) in slice.items"
          :key="key"
        >
          <div class="list-headline">
            <a
              v-if="
                (item.internal_link &&
                  linkResolver(item.internal_link) != '/404/') ||
                (item.external_link &&
                  linkResolver(item.external_link) != '/404/')
              "
              :href="
                item.external_link &&
                linkResolver(item.external_link) != '/404/'
                  ? linkResolver(item.external_link)
                  : linkResolver(item.internal_link)
              "
              :title="
                item?.list_item_title ? prismic.asText(item.list_item_title) : ''
              "
              :class="{
                'hover-turqoise': slice.primary.headline_color == 'Signalrot',
              }"
            >
              <div
                class="list-headline-item flex flex-row justify-between items-center"
              >
                <h2
                  v-if="prismic.asText(item?.list_item_title) != ''"
                  :class="{
                    'text-turqoise':
                      !slice.primary.headline_color ||
                      slice.primary.headline_color === null ||
                      slice.primary.headline_color == 'BDT Petrol',
                    'text-dark_turqoise':
                      slice.primary.headline_color == 'BDT Petrol dark',
                    'text-orange hover:text-turqoise':
                      slice.primary.headline_color == 'Signalrot',
                    'text-yellow': slice.primary.headline_color == 'Sonnengelb',
                  }"
                >
                  {{ prismic.asText(item?.list_item_title) }}
                </h2>

                <span class="arrow-link"
                  ><IconArrowRight
                    :class="{
                      'text-turqoise':
                        !slice.primary.headline_color ||
                        slice.primary.headline_color === null ||
                        slice.primary.headline_color == 'BDT Petrol',
                      'text-dark_turqoise':
                        slice.primary.headline_color == 'BDT Petrol dark',
                      'text-orange hover:text-turqoise':
                        slice.primary.headline_color == 'Signalrot',
                      'text-yellow':
                        slice.primary.headline_color == 'Sonnengelb',
                    }"
                  />
                </span>
              </div>
            </a>
            <div
              v-else
              class="list-headline-item flex flex-row justify-between items-center w-full"
            >
              <h2
                v-if="prismic.asText(item?.list_item_title) != ''"
                :class="{
                  'text-turqoise': slice.primary.headline_color == 'BDT Petrol',
                  'text-dark_turqoise':
                    slice.primary.headline_color == 'BDT Petrol dark',
                  'text-orange': slice.primary.headline_color == 'Signalrot',
                  'text-yellow': slice.primary.headline_color == 'Sonnengelb',
                }"
              >
                {{ prismic.asText(item?.list_item_title) }}
              </h2>
            </div>
          </div>
          <div class="list-text">
            <PrismicRichText
              v-if="
                item.list_item_body_text &&
                prismic.asText(item.list_item_body_text) != ''
              "
              :field="item.list_item_body_text"
            />
          </div>
        </div>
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
.big-list-section {
  .list-text,
  .section-header {
    max-width: 866px;
  }
  .section-header {
    h2 {
      color: $black;
      // font-size: 40px;
      @include max-mq($mb) {
        font-size: 30px;
      }
    }
    p {
      padding-top: 25px;
    }
  }

  .big-list-wrapper {
    > div {
      padding-top: 90px;
      border-bottom: 1px solid $dark_grey_third;
      @include max-mq(1024px) {
        padding-top: 50px;
      }
      @include max-mq(767px) {
        padding-top: 30px;
      }
      .list-headline {
        h2 {
          margin-bottom: 10px;
          font-size: 30px;
          //  color: $turqoise;
          transition: all 0.4s;
          @include max-mq($mb) {
            font-size: 20px;
            line-height: 1.2;
          }
        }
        .arrow-link {
          path {
            transition: all 0.4s;
          }
          svg {
            width: 26px !important;
            height: 23px !important;
            @include max-mq($mb) {
              width: 18px !important;
              height: 14px !important;
            }
          }
        }
        a {
          &:hover {
            color: $orange;
            h2,
            path {
              color: $orange;
              fill: $orange;
            }
          }
          &.hover-turqoise {
            &:hover {
              color: $turqoise;
              h2,
              path {
                color: $turqoise;
                fill: $turqoise;
              }
            }
          }
        }
      }
      .list-text {
        p {
          font-size: 18px;
          @include max-mq($mb) {
            font-size: 14px;
          }
        }
      }
    }
  }
}
</style>
