<template>
  <section
    :id="'section-' + index"
    class="info-with-image lg:pt-7_5 lg:pb-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4"
    :class="{ 'bg-grey_light_six': slice.primary.color_scheme == 'Grey' }"
  >
    <div when-idle>
      <div class="container flex flex-col">
        <div
          class="info-with-image-item flex flex-col"
          :class="{
            'full-width': image_side == 'full-width',
            'right-side': image_side == 'right',
            'left-side': image_side == 'left',
          }"
        >
          <YouTubeVideo
            v-if="
              slice.primary.embed_video &&
              slice.primary.youtube_url &&
              slice.primary.youtube_url != ''
            "
            :data="{
              class: 'featured-image embed-video-wrapper mb-2',
            }"
            :url="slice.primary.youtube_url"
          />
          <div
            class="featured-image embed-video-wrapper pb-2"
            v-else-if="
              slice.primary.embed_video &&
              slice.primary.embed_video_url &&
              Object.keys(slice.primary.embed_video_url).length > 0
            "
          >
            <prismic-embed :field="slice.primary.embed_video_url" />
          </div>

          <div
            class="featured-image pb-2"
            v-else-if="
              slice.primary.image && Object.keys(slice.primary.image).length > 0
            "
          >
            <img
              class="w-full lazyload"
              :height="
                slice.primary.image.Side &&
                slice.primary.image.Side.dimensions &&
                slice.primary.image.Side.dimensions.height
                  ? slice.primary.image.Side.dimensions.height
                  : slice.primary.image.image &&
                      slice.primary.image.image.dimensions &&
                      slice.primary.image.image.dimensions.height
                    ? slice.primary.image.image.dimensions.height
                    : null
              "
              :width="
                slice.primary.image.Side &&
                slice.primary.image.Side.dimensions &&
                slice.primary.image.Side.dimensions.width
                  ? slice.primary.image.Side.dimensions.width
                  : slice.primary.image.image &&
                      slice.primary.image.image.dimensions &&
                      slice.primary.image.image.dimensions.width
                    ? slice.primary.image.image.dimensions.width
                    : null
              "
              :srcset="
                image_side != 'full-width' &&
                slice.primary.image.Side &&
                slice.primary.image.Side.url
                  ? slice.primary.image.Side.url
                  : slice.primary.image.url
              "
              :src="
                image_side != 'full-width' &&
                slice.primary.image.Side &&
                slice.primary.image.Side.url
                  ? slice.primary.image.Side.url + '&blur=400&px=16&auto=format'
                  : slice.primary.image.url + '&blur=400&px=16&auto=format'
              "
              :alt="slice.primary.image.alt"
              :title="
                slice.primary.image_title ? slice.primary.image_title : null
              "
            />
          </div>
          <div
            class="text-content flex-5"
            :class="image_side == 'right' ? 'order-1' : ''"
            v-if="prismic.asText(slice.primary.description) != ''"
          >
            <PrismicRichText :field="slice.primary.description" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import YouTubeVideo from "../general/YouTubeVideo.vue";
import { onMounted, ref } from "vue";
const prismic = usePrismic();
const props = defineProps(["slice", "index"]);

const image_side = ref("left");

onMounted(() => {
  image_side.value = props.slice.primary.image_side;
});
</script>

<style lang="scss">
.info-with-image {
  &-item {
    max-width: 768px;
    width: 100%;
    &.left-side {
      align-self: flex-start;
    }
    &.right-side {
      align-self: flex-end;
    }
    &.full-width {
      max-width: unset;
      .text-content {
        max-width: 765px;
        display: flex;
        align-self: flex-end;

        p {
          //  text-align: right;
        }
      }
    }
    .featured-image {
      div[data-oembed] {
        position: relative;
        padding-top: 56.25%;
        width: 100%;
        display: block;
        iframe {
          position: absolute;
          left: 0;
          top: 0;
          width: 100% !important;
          height: 100% !important;
        }
      }
      img {
        display: block;
        width: 100%;
        //   height: 520px;
        @include max-mq($mb) {
          //  height: 350px;
        }
      }
    }
  }
}
</style>
