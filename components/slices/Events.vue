<template>
  <section
    :id="'section-' + index"
    class="events-section"
    :class="{ 'bg-grey_light_six': slice.primary.color_scheme == 'Grey' }"
  >
    <div class="container lg:pt-7_5 lg:pb-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4">
      <div class="events-header">
        <div>
          <div
            class="events-headline"
            v-if="
              slice.primary.headline &&
              prismic.asText(slice.primary.headline) != ''
            "
          >
            <PrismicRichText :field="slice.primary.headline" />
          </div>
          <div
            class="events-intro"
            v-if="
              slice.primary.intro_text &&
              prismic.asText(slice.primary.intro_text) != ''
            "
          >
            <PrismicRichText :field="slice.primary.intro_text" />
          </div>
        </div>
      </div>
      <div
        class="events-wrapper"
        v-if="
          slice.related_events &&
          slice.related_events.results &&
          slice.related_events.results.length
        "
      >
        <div
          class="event-item w-full pb-4 border-b border-solid border-dark_grey_third"
          v-for="(event, key) in slice.related_events.results"
          :key="key"
        >
          <div class="event-item-header flex flex-col" v-if="event.data">
            <div
              class="event-item-type lg:pt-7_5 sm:pt-5 pt-4 flex flex-row justify-start sm:items-center items-baseline"
            >
              <div v-if="event.data.date" class="event-date">
                {{ t("general.events.date") }}:
                {{
                  filterDate(event.data.date)
                    ? filterDate(event.data.date)
                    : event.data.date
                }}
              </div>
              <div class="" v-if="event.data.location">
                {{ prismic.asText(event.data.location) }}
              </div>
              <div class="" v-if="event.data.type">
                {{ prismic.asText(event.data.type) }}
              </div>
            </div>
            <NuxtLink v-if="event.id || event.url" :to="linkResolver(event)">
              <h3 v-if="event.data.title">
                {{ prismic.asText(event.data.title) }}
                <span class="arrow-link"
                  ><IconArrowRight
                    :data="{
                      color: '#46484D',
                      width: '26px',
                    }"
                  />
                </span>
              </h3>
            </NuxtLink>
          </div>
          <div
            class="event-item-desc pt-4 style-text"
            v-if="event.data && event.data.intro_copy"
          >
            {{ prismic.asText(event.data.intro_copy) }}
          </div>
        </div>
      </div>
      <div
        class="all-events-link lg:pt-7_5 pt-4"
        v-if="
          slice.primary.all_events_link &&
          Object.keys(slice.primary.all_events_link)
        "
      >
        <PrismicLink
          class="link-button"
          :field="slice.primary.all_events_link"
          :class="{ 'link-dark white': slice.primary.color_scheme == 'Grey' }"
          :title="t('general.events.allEvents')"
          v-if="
            slice.primary.all_events_link.id ||
            slice.primary.all_events_link.url
          "
        >
          {{ t("general.events.allEvents") }}
        </PrismicLink>
      </div>
    </div>
  </section>
</template>
<script setup>
import linkResolver from "~/app/prismic/linkResolver";
import IconArrowRight from "../icons/IconArrowRight.vue";

defineProps(["slice", "index"]);
const { t, locale } = useI18n();
const prismic = usePrismic();
function filterDate(value) {
  let date = value.toString().split("-");
  let newVal = date.reverse().join(".");
  if (locale && locale == "en-us") {
    newVal = date[1] + "." + date[0] + "." + date[2];
  }
  return newVal;
}
</script>
<style lang="scss">
.event-item-desc {
  max-width: 866px;
  @include max-mq($mb) {
    font-size: 14px;
  }
}

.events-section {
  .events-headline {
    h2 {
      @include max-mq($mb) {
        font-size: 30px;
      }
    }
  }
  .events-intro {
    p {
      padding-top: 25px;
    }
  }
  .all-events-link {
    text-align: center;
  }
  .events-wrapper {
    .event-item {
      border-bottom: 1px solid $dark_grey_third;
      &-header {
        a {
          display: block;
          transition: all 0.4s;
          h3,
          path {
            transition: all 0.4s;
          }
          &:hover {
            color: $orange;
            h3,
            path {
              color: $orange;
            }
          }
        }
      }
      &-type {
        .event-date {
          font-weight: bold;
        }
        @include max-mq(991px) {
          flex-wrap: wrap;
        }
        div {
          color: $orange;
          font-size: 16px;
          text-transform: uppercase;
          @include max-mq(991px) {
            // width: 100%;
            //  margin-bottom: 10px;
            // margin-right: 0 !important;
            // padding-right: 0 !important;
            // border-right: none !important;
            font-size: 12px;
          }
        }
        div:not(:last-child) {
          margin-right: 10px;
          padding-right: 10px;
          border-right: 1px solid $orange;
          @include max-mq(991px) {
            margin-right: 3px;
            padding-right: 3px;
          }
          //  @include max-mq($mb) {
          //    border-right: none;
          //  }
        }
      }
      a {
        padding-top: 25px;
        h3 {
          display: flex;
          flex-direction: row;
          justify-content: space-between;
          margin-bottom: 0;
          font-size: 30px;
          font-weight: normal;
          color: $turqoise;
          @include max-mq($mb) {
            font-size: 20px;
            line-height: 1.3;
          }
          .arrow-link {
            svg {
              // width: 26px !important;
              // height: 23px !important;
              @include max-mq($mb) {
                width: 20px !important;
                height: 18px !important;
              }
            }
          }
        }
      }
    }
  }
}
</style>
