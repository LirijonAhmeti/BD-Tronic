<template>
  <section
    :id="'section-' + index"
    class="news-events-section lg:pb-7_5 lg:pt-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4"
    v-if="results.length > 0"
    :class="{
      'bg-white': slice.primary.color_scheme == 'White',
      'bg-grey_light_six': slice.primary.color_scheme == 'Grey',
    }"
  >
    <div class="medium-container">
      <div
        class="news-events-section-title pl-1 pr-1 pb-3 lg:pb-6"
        v-if="
          slice.primary.news_events_title &&
          slice.primary.news_events_title.length > 0
        "
      >
        <h2>
          {{ prismic.asText(slice.primary.news_events_title) }}
        </h2>
      </div>
      <div class="flex flex-wrap flex-row">
        <div
          v-for="blog in results"
          :key="blog.id"
          class="md:w-1/3 sm:w-1/2 w-full p-1 hover-element"
        >
          <NuxtLink
            :to="linkResolver(blog)"
            :title="prismic.asText(blog.data.title)"
            v-if="blog.id || blog.url"
          >
            <div
              class="h-full"
              :class="{
                'bg-grey_light_fourth': slice.primary.color_scheme == 'White',
                'bg-white': slice.primary.color_scheme == 'Grey',
              }"
            >
              <div class="flex flex-col bg-light_grey h-full">
                <div
                  v-if="
                    blog.data.hero_image &&
                    Object.keys(blog.data.hero_image).length > 0
                  "
                  class="relative w-full bg-no-repeat bg-cover bg-center news-image lazyload"
                  :style="{ backgroundImage: heroStyle(blog.data) }"
                ></div>
                <div
                  v-else-if="
                    blog.data.featured_image &&
                    Object.keys(blog.data.featured_image).length > 0
                  "
                  class="relative w-full bg-no-repeat bg-cover bg-center news-image lazyload"
                  :style="{ backgroundImage: heroStyle(blog.data) }"
                ></div>
                <div v-else class="bg-grey news-image"></div>
                <div class="p-2 news-excerpt-title">
                  <div
                    v-if="slice.primary.type === 'News'"
                    class="news-date-tag"
                  >
                    <span>{{ dateFilter(blog) }}</span> |
                    <span>{{ t("general.news") }}</span>
                  </div>
                  <div class="news-date-tag" v-else>
                    <span>{{ dateFilter(blog) }}</span> |
                    <span
                      v-if="
                        blog.tags.length > 0 &&
                        blog.tags.indexOf('Webiner') > -1
                      "
                      >{{ t("general.webiner") }}</span
                    >
                    <span v-else>{{ t("general.event") }}</span>
                  </div>

                  <h6
                    v-if="
                      blog.data.title &&
                      blog.data.title.length > 0 &&
                      prismic.asText(blog.data.title) != ''
                    "
                  >
                    {{ prismic.asText(blog.data.title) }}
                  </h6>
                  <p v-if="blog.data.excerpt && blog.data.excerpt.length > 0">
                    {{ blog.data.excerpt[0].text }}
                  </p>
                </div>
              </div>
            </div>
          </NuxtLink>
        </div>
        <div
          v-if="resultsSize && totalPages && totalPages > 1"
          class="page flex-100 flex flex-row items-center justify-center pt-5 lg:pt-8"
        >
          <div
            @click="goPrev()"
            class="button-prev button-arrows pagintaion-btn"
            v-if="currentPage > 1"
          >
            <IconArrowLeft
              :data="{
                width: '20px',
                height: '20px',
              }"
            />
          </div>

          <div class="form-group">
            <div class="form-control-wrap flex flex-wrap flex-row">
              <button
                v-for="selectPage in paginationPages"
                :disabled="selectPage === '...'"
                :key="selectPage"
                id="page"
                name="page"
                @click="showResults(selectPage)"
                type="number"
                :min="1"
                :max="totalPages"
                class="pagintaion-btn"
                :class="{
                  'active-pagination': currentPage == selectPage,
                }"
              >
                {{ selectPage }}
              </button>
            </div>
          </div>

          <div
            v-if="currentPage < totalPages"
            @click="goNext"
            class="button-next button-arrows pagintaion-btn"
          >
            <IconArrowRight
              :data="{
                width: '20px',
                height: '20px',
              }"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import linkResolver from "~/app/prismic/linkResolver";
import IconArrowLeft from "../icons/IconArrowLeft.vue";
import IconArrowRight from "../icons/IconArrowRight.vue";
const props = defineProps(["slice", "index"]);
const prismic = usePrismic();
const { locale, t } = useI18n();
const currentPage = ref(
  props.slice?.archive?.page ? props.slice.archive?.page : null
);
const results = ref(
  props.slice?.archive?.results ? props.slice.archive?.results : []
);
const resultsSize = ref(
  props.slice?.archive?.results_size ? props.slice.archive?.results_size : null
);
const totalPages = ref(
  props.slice?.archive?.total_pages ? props.slice.archive?.total_pages : null
);

const paginationPages = computed(() => {
  return pagination(currentPage.value, totalPages.value);
});

function heroStyle(data) {
  let style = {};
  let heroImg = null;
  if (data.hero_image && Object.keys(data.hero_image).length > 0) {
    heroImg = data.hero_image;
  } else if (
    data.featured_image &&
    Object.keys(data.featured_image).length > 0
  ) {
    heroImg = data.hero_image;
  }
  if (heroImg != null) {
    if (heroImg["News"]) {
      return (style.backgroundImage = "url(" + heroImg["News"].url + ")");
    } else {
      return (style.backgroundImage = "url(" + heroImg.url + ")");
    }
  }
  return style;
}

function pagination(c, m) {
  let current = c,
    last = m,
    delta = 1,
    left = current - delta,
    right = current + delta + 1,
    range = [],
    rangeWithDots = [],
    l;

  for (let i = 1; i <= last; i++) {
    if (i == 1 || i == last || (i >= left && i < right)) {
      range.push(i);
    }
  }

  for (let i of range) {
    if (l) {
      if (i - l === 2) {
        rangeWithDots.push(l + 1);
      } else if (i - l !== 1) {
        rangeWithDots.push("...");
      }
    }
    rangeWithDots.push(i);
    l = i;
  }

  return rangeWithDots;
}

function goPrev() {
  currentPage.value = currentPage.value > 1 ? currentPage.value - 1 : 1;
  showResults(currentPage.value);
}

function goNext() {
  currentPage.value =
    currentPage.value < totalPages.value
      ? currentPage.value + 1
      : totalPages.value;
  showResults(currentPage.value);
}

function showResults(pageClicked) {
  currentPage.value = pageClicked;
  const type = props.slice.primary.type === "News" ? "posts" : "event";
  const order =
    props.slice.primary.type === "News"
      ? [{ field: "my.posts.created_at", direction: "desc" }]
      : [{ field: "my.event.date" }];
  let predicates = [prismic.filter.at("document.type", type)];
  if (type == "event") {
    const current = new Date();
    const day =
      current.getDate() >= 10 ? current.getDate() : `0${current.getDate()}`;
    const month =
      current.getMonth() + 1 >= 10
        ? current.getMonth() + 1
        : `0${current.getMonth() + 1}`;
    predicates.push(
      prismic.filter.dateAfter(
        "my.event.date",
        `${current.getFullYear()}-${month}-${day}`
      )
    );
  }

  prismic.client
    .get({
      filters: predicates,
      lang: locale.value,
      pageSize: 6,
      page: currentPage.value,
      orderings: order,
    })
    .then((response) => {
      results.value = response.results;
    });
}

function dateFilter(value) {
  let mydate = null;
  if (value.type == "event") {
    mydate = new Date(value.data.date);
  } else {
    if (value.data && value.data.created_at && value.data.created_at != "") {
      mydate = new Date(value.data.created_at);
    } else {
      mydate = new Date(value.first_publication_date);
    }
  }
  let month = mydate.getUTCMonth() + 1;
  let year = mydate.getFullYear();
  return mydate.getDate() + "." + month + "." + year;
}
</script>

<style lang="scss">
.news-events-section {
  .news-image {
    padding-top: 65%;
  }
  .news-date-tag {
    color: $orange;
    font-size: 14px;
    margin-bottom: 10px;
    span {
      padding: 0;
      color: $orange;
      font-size: 14px;
    }
  }
  .pagintaion-btn {
    cursor: pointer;
    width: 35px;
    height: 35px;
    margin: 5px;
    transition: all 0.4s;

    color: $white;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
    font-size: 18px;
    color: $dark_grey_third;
    background-color: transparent;

    &:not(.button-arrows) {
      border: 2px solid $turqoise;
      background-color: $grey_light;
      border-radius: 50%;
    }
    &:not(.active-pagination) {
      &:hover {
        background-color: $turqoise;
        color: $white;
        &.button-arrows {
          background-color: transparent;
          color: $turqoise;
        }
      }
    }
    &.active-pagination {
      background-color: $turqoise;
      color: $white;
    }
  }
  .hover-element > a > div {
    transition: all 0.4s;
  }
  .hover-element > a:hover > div {
    background-color: $grey_light;
  }
  .news-excerpt-title {
    h6 {
      color: $dark_grey_third;
      margin-top: 0;
      margin-bottom: 15px;
      font-weight: bold;
      font-size: 18px;
      line-height: 28px;
    }
    p {
      color: $dark_grey_third;
      &:last-child {
        margin-bottom: 0;
      }
    }
  }
  .btn {
    &:disabled {
      color: #b2b9bc;
      border-color: #b2b9bc;
    }
  }
}
</style>
