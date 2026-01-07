<template>
  <section
    class="latest-news-section"
    :id="'section-' + index"
    :class="{
      'bg-white': slice.primary.color_scheme == 'White',
      'bg-grey_light_six': slice.primary.color_scheme == 'Grey',
    }"
  >
    <div
      class="latest-news-wrapper container lg:pb-7_5 lg:pt-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4"
    >
      <div
        v-if="
          slice.primary &&
          slice.primary.latest_news_title &&
          prismic.asText(slice.primary.latest_news_title) != ''
        "
        class="latest-news-wrapper-intro"
      >
        <prismic-rich-text
          :field="slice.primary.latest_news_title"
          v-if="slice.primary.latest_news_title"
        />
      </div>
      <div when-idle>
        <div class="latest-news-wrapper-inner lg:mt-8 sm:mt-6 mt-4">
          <div
            v-if="slice.latest_news && slice.latest_news.legth != 0"
            class="news-wrapper flex flex-row flex-wrap"
          >
            <div
              :key="index"
              v-for="(result, index) in slice.latest_news.results"
              class="news-inner w-full"
              :class="{
                'lg:w-1/2': index != 0,
              }"
            >
              <div v-if="index == 0" class="news-item-wrapper w-full overlay">
                <div
                  class="news-item sm:p-5 p-2 flex flex-col align-baseline bg-cover bg-center lazyload"
                  :style="heroStyle(result.data)"
                >
                  <div :class="{ first: index == 0 }">
                    <NuxtLink
                      :to="linkResolver(result)"
                      :title="prismic.asText(result.data.title)"
                    >
                      <h2
                        class="text-white hover:text-black duration-400"
                        v-if="prismic.asText(result.data.title) != ''"
                      >
                        {{ prismic.asText(result.data.title) }}
                      </h2>
                    </NuxtLink>
                    <p
                      class="text-white"
                      v-if="prismic.asText(result.data.excerpt) != ''"
                    >
                      {{ prismic.asText(result.data.excerpt) }}
                    </p>
                    <NuxtLink
                      class="link-button block lg:mt-9 sm:mt-6 mt-4 white"
                      :to="linkResolver(result)"
                      :title="t('general.moreAbout')"
                      v-if="result.id || result.url"
                    >
                      {{ t("general.moreAbout") }}
                    </NuxtLink>
                  </div>
                </div>
              </div>
              <div
                v-else
                class="news-item-wrapper w-full lg:p-1 pb-1 pt-1 h-full news-item-second"
                :class="{
                  'lg:pl-0': slice.latest_news.results.length <= 2,
                }"
              >
                <div
                  class="news-item sm:p-6 p-4 h-full flex flex-col"
                  :class="{
                    'bg-white': slice.primary.color_scheme == 'Grey',
                    'bg-grey_light_six': slice.primary.color_scheme == 'White',
                  }"
                >
                  <NuxtLink
                    :to="linkResolver(result)"
                    :title="prismic.asText(result.data.title)"
                  >
                    <h2 class="text-black hover:text-turqoise duration-400">
                      {{ prismic.asText(result.data.title) }}
                    </h2>
                  </NuxtLink>
                  <p>
                    {{ prismic.asText(result.data.excerpt) }}
                  </p>
                  <NuxtLink
                    class="inline-block link-turqoise mt-auto pt-5 lg:pt-8"
                    :to="linkResolver(result)"
                    :title="t('general.moreAbout')"
                    v-if="result.id || result.url"
                  >
                    {{ t("general.moreAbout") }}
                    <IconArrowRight
                      :data="{
                        width: '16px',
                        height: '16px',
                      }"
                    />
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="latest-news-wrapper-link text-center sm:pt-0 pt-1">
        <NuxtLink
          :title="prismic.asText(slice.primary.latest_news_link_text)"
          class="link-button block sm:mt-6 mt-4"
          :class="{
            'link-dark white': slice.primary.color_scheme == 'Grey',
          }"
          :to="linkResolver(slice.primary.latest_news_link)"
          v-if="
            slice.primary.latest_news_link.id ||
            slice.primary.latest_news_link.url
          "
        >
          {{ prismic.asText(slice.primary.latest_news_link_text) }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
<script setup>
import IconArrowRight from '../icons/IconArrowRight.vue';
import linkResolver from '~/app/prismic/linkResolver';
const props = defineProps(["slice", "data", "index"]);
const prismic = usePrismic();
const { t } = useI18n();

function heroStyle(data) {
  let style = {};
  let heroImg = null;

  if (data.hero_image && Object.keys(data.hero_image).length > 0) {
    heroImg = data.hero_image;
  } else if (
    data.featured_image &&
    Object.keys(data.featured_image).length > 0
  ) {
    heroImg = data.featured_image;
  }

  if (heroImg != null) {
    // Check if "Hero/Desktop" key exists in heroImg
    if (heroImg["Hero/Desktop"]) {
      style.backgroundImage = "url(" + heroImg["Hero/Desktop"].url + ")";
    } else {
      style.backgroundImage = "url(" + heroImg.url + ")";
    }
    // Return the style object after setting backgroundImage
    return style;
  }

  // Return the empty style object if no hero image is found
  return style;
}
</script>
<style lang="scss">
.latest-news-section {
  .latest-news-wrapper-intro {
    max-width: 790px;
    width: 100%;
  }
  .latest-news-wrapper {
    &-inner {
      .news-wrapper {
        a {
          font-size: 18px;
        }
        .news-inner {
          &[class*="lg:w-1/2"] {
            @include min-mq(1025px) {
              &:not(:last-child) {
                .news-item-second {
                  padding-left: 0;
                }
              }
              &:last-child {
                .news-item-second {
                  padding-right: 0;
                }
              }
            }
          }

          .news-item-wrapper {
            &:first-child {
              margin-bottom: 10px;
            }
            .news-item {
              h2 {
                @include max-mq($mb) {
                  font-size: 30px;
                }
              }
              p {
                @include max-mq($mb) {
                  font-size: 14px;
                }
              }
            }

            &.overlay {
              .news-item {
                position: relative;
                > * {
                  position: relative;
                  z-index: 2;
                }
                &::before {
                  position: absolute;
                  content: "";
                  top: 0;
                  left: 0;
                  bottom: 0;
                  right: 0;
                  background-color: rgba($turqoise, 0.4);
                }
              }

              .first {
                max-width: 780px;
                width: 100%;
              }
            }
          }
        }
      }
    }
    &-link {
      @include max-mq($mb) {
        a {
          width: 100%;
        }
      }
    }
  }
}
</style>
