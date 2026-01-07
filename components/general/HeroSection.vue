<template>
  <section
    id="hero-section"
    class="relative"
    :class="{
      'no-image':
        (data.data.hero_image &&
          (Object.keys(data.data.hero_image).length == 0 ||
            !data.data.hero_image.url)) ||
        (data.data.featured_image &&
          (Object.keys(data.data.featured_image).length == 0 ||
            !data.data.featured_image.url)),
    }"
  >
    <div class="background-color-grad absolute"></div>
    <div class="big-container relative">
      <div
        v-if="
          data.data.hero_image &&
          Object.keys(data.data.hero_image).length > 0 &&
          data.data.hero_image.url
        "
        class="hero-background bg-no-repeat bg-center"
      >
        <img
          :alt="
            data.data.hero_image.alt && data.data.hero_image.alt != ''
              ? data.data.hero_image.alt
              : prismic.asText(data.data.title)
          "
          :height="
            data.data.hero_image.dimensions &&
            data.data.hero_image.dimensions.height
              ? data.data.hero_image.dimensions.height
              : null
          "
          :width="
            data.data.hero_image.dimensions &&
            data.data.hero_image.dimensions.width
              ? data.data.hero_image.dimensions.width
              : null
          "
          :title="
            data.data.hero_image_title ? data.data.hero_image_title : null
          "
          :src="heroStyle(data.data, true) + '&blur=400&px=16&auto=format'"
          :srcset="`${heroStyle(data.data, true, true)} 300w, ${heroStyle(
            data.data,
            true
          )} 720w`"
          class="lazyload"
        />
      </div>

      <div class="big-container relative hero-inner-wrapper">
        <div
          class="scroll absolute flex flex-row items-center cursor-pointer"
          @click="scrollToBottom"
        >
          <p class="flex order-2">{{ $t("general.scroll") }}</p>
          <div class="flex order-1"></div>
        </div>
        <div class="medium-container relative z-20">
          <div
            class="hero-inner mt-auto bg-white sm:p-6 p-3 flex flex-col justify-center items-baseline"
          >
            <div
              class="hero-inner-text flex flex-col items-baseline"
              :class="{
                'no-intro-text':
                  !showLinksWrapper(data.data.quick_links) &&
                  (!data.data.intro_copy ||
                    prismic.asText(data.data.intro_copy) == ''),
              }"
            >
              <h6 v-if="data.data.tagline" class="tagline">
                {{ prismic.asText(data.data.tagline) }}
              </h6>
              <h1 class="inner-fixed text-turqoise" v-if="data.data.title">
                {{ prismic.asText(data.data.title) }}
              </h1>
            </div>
            <div
              class="links-wrapper w-full flex lg:flex-row flex-col"
              v-if="
                showLinksWrapper(data.data.quick_links) ||
                (data.data.intro_copy &&
                  prismic.asText(data.data.intro_copy) != '')
              "
            >
              <p
                v-if="
                  data.data.intro_copy &&
                  prismic.asText(data.data.intro_copy) != ''
                "
                class="inner-fixed"
              >
                {{ prismic.asText(data.data.intro_copy) }}
              </p>
              <ul
                class="list-none mb-0 lg:mt-1 mt-3 ml-0 flex flex-col items-baseline content-center"
                v-if="showLinksWrapper(data.data.quick_links)"
              >
                <li v-for="(item, key) in data.data.quick_links" :key="key">
                  <PrismicLink
                    v-if="item.quick_link_item.id || item.quick_link_item.url"
                    class="inline-block link-turqoise"
                    :field="item.quick_link_item"
                    :title="prismic.asText(item.quick_link_title)"
                  >
                    {{ prismic.asText(item.quick_link_title) }}
                    <IconArrowRight :data="{ width: '17px' }" />
                  </PrismicLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <span ref="heroSection"></span>
  </section>
</template>
<script setup>
import IconArrowRight from "../icons/IconArrowRight.vue";
const props = defineProps(["data"]);
const prismic = usePrismic();
const heroSection = ref(null);
const showLinksWrapper = (links) => {
  let returnCondition = false;
  if (links && links != undefined) {
    links.filter((link) => {
      if (
        !returnCondition &&
        (link.quick_link_item.id || link.quick_link_item.url)
      )
        returnCondition = true;
    });
  }

  return returnCondition;
};

const heroStyle = (data, src = false, mobile = false) => {
  let style = {};
  let heroImg = null;
  let url = null;
  if (data.hero_image && Object.keys(data.hero_image).length > 0) {
    heroImg = data.hero_image;
  }

  if (heroImg != null) {
    if (heroImg["Hero/Desktop"] && mobile == false) {
      style.backgroundImage = `url(${heroImg["Hero/Desktop"].url})`;
      url = heroImg["Hero/Desktop"].url;
    } else if (mobile) {
      style.backgroundImage = heroImg["Hero/Mobile"]
        ? `url(${heroImg["Hero/Mobile"].url})`
        : heroImg.url;
      url = heroImg["Hero/Mobile"] ? heroImg["Hero/Mobile"].url : heroImg.url;
    } else {
      style.backgroundImage = `url(${heroImg.url})`;
      url = heroImg.url;
    }
  }

  if (src) {
    return url;
  }

  return style;
};

const scrollToBottom = () => {
  // window.scrollBy(0, 600);
  // let height = refs.heroSection.clientHeight + 65;
  if (heroSection.value) {
    heroSection.value.scrollIntoView({
      block: "start",
      behavior: "smooth",
    });
  }
};
</script>

<style lang="scss">
#hero-section {
  margin-bottom: 50px;
  @include max-mq(640px) {
    margin-bottom: 0;
  }
  &.no-image {
    .hero-inner-wrapper {
      margin-top: 0 !important;
      padding-top: 150px !important;
      @include max-mq($lg) {
        padding-top: 50px !important;
      }
      .scroll {
        top: 150px !important;
        @include max-mq($lg) {
          top: 50px !important;
        }
      }
    }
  }
  .background-color-grad {
    top: 0;
    left: 0;
    right: 0;
    height: 100%;
    max-height: 800px;
    background: rgb(244, 244, 244);
    background: linear-gradient(
      180deg,
      rgba(244, 244, 244, 1) 0%,
      rgba(244, 244, 244, 1) 90%,
      rgba(255, 255, 255, 1) 100%
    );
  }
  .big-container {
    z-index: 2;
    @include max-mq(640px) {
      padding-left: 0;
      padding-right: 0;
      .medium-container {
        padding-left: 20px;
        padding-right: 20px;
      }
    }
    .hero-background {
      height: 700px;
      @include max-mq($lg) {
        height: 600px;
      }
      @include max-mq($sm) {
        height: 500px;
      }
      @include max-mq(640px) {
        height: 400px;
      }
      img {
        //   display: none;
        object-fit: cover;
        object-position: 50% 50%;
        height: 700px;
        width: 100%;
        @include max-mq($lg) {
          height: 600px;
        }
        @include max-mq($sm) {
          height: 500px;
        }
        @include max-mq(640px) {
          height: 400px;
        }
      }
    }
    h1,
    h6 {
      margin: 0;
      margin-bottom: 35px;
      @include max-mq(640px) {
        margin-bottom: 20px;
      }
    }
    h6.tagline {
      margin-bottom: 0 !important;
      @include max-mq(640px) {
        margin-bottom: 0 !important;
      }
    }
    h1 {
      line-height: 1.4;
      @include min-mq($lg) {
        font-size: 55px;
      }
      @include min-mq($md) {
        font-size: 50px;
      }
      @include max-mq(640px) {
        font-size: 30px;
      }
    }
    .no-intro-text {
      h1 {
        margin-bottom: 0;
      }
    }
    p {
      @include min-mq($lg) {
        font-size: 30px;
      }
      line-height: 1.2;
    }
    .scroll {
      top: 200px;
      right: 20px;
      transform: matrix(0, -1, 1, 0, 0, 0);
      transform-origin: 100% 0;
      cursor: pointer;
      z-index: 5;
      @include max-mq($lg) {
        top: 100px;
      }
      @include max-mq($md) {
        display: none !important;
      }

      P {
        font-size: 16px;
        text-transform: uppercase;
        color: $grey;
      }
      > div {
        width: 184px;
        height: 2px;
        position: relative;
        background-color: $grey;

        margin-right: 20px;
        &::after {
          position: absolute;
          content: "";
          background-color: $orange;
          width: 40%;
          height: 2px;
        }
      }
    }
    .hero-inner-wrapper {
      overflow: hidden;
      padding: 0;
      margin-top: -140px;
      @include max-mq($lg) {
        margin-top: -70px;
      }
    }
    .hero-inner {
      .inner-fixed {
        max-width: 670px;
        width: 100%;
        line-height: 1.5;
        @include min-mq(1025px) {
          padding-right: 20px;
        }
      }
      .links-wrapper {
        ul {
          width: calc(100% - 670px);
          font-size: 18px;
          @include max-mq($lg) {
            width: 100%;
          }
        }
      }
    }
  }
}
</style>
