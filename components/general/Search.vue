<template>
  <div class="w-full h-full">
    <ais-instant-search
      :search-client="algoliaClient"
      :index-name="indexName"
      :query-languages="[locale]"
      :search-function="searchFunction"
      class="w-full h-full"
      :class="{ container: showFilters }"
    >
      <ais-configure
        :hits-per-page.camel="distinctCount"
        :facet-filters.camel="`lang:${locale}`"
      />

      <div v-if="showFilters" class="flex flex-col !pb-8">
        <h2>{{ t("general.searchTitle") }}</h2>
        <div
          class="!gap-5 !flex !cursor-pointer !mb-[40px] !flex-wrap"
          :style="{
            borderBottom: '1px solid #fff',
          }"
        >
          <div
            @click="changeCategory(null)"
            class="!text-2xl !pb-3 !text-black"
            :class="{
              '!text-orange': !selectedCategory,
              '!hover:text-dark_turqoise': selectedCategory,
            }"
            :style="{
              borderBottom: !selectedCategory ? '1px solid #DC5F32' : 'none',
            }"
          >
            {{ t("search.mainCategories.all") }}
          </div>
          <div
            v-for="(category, indexcount) in categories"
            :index="indexcount"
            @click="changeCategory(indexcount)"
            class="!cursor-pointer !pb-3 !text-2xl !text-black"
            :class="{
              '!text-orange': selectedCategory === indexcount,
              '!hover:text-dark_turqoise': selectedCategory !== indexcount,
            }"
            :style="{
              borderBottom:
                selectedCategory === indexcount ? '1px solid #DC5F32' : 'none',
            }"
          >
            {{ t("search.mainCategories." + indexcount) }}
          </div>
        </div>
        <div class="search-wrapper relative mb-5">
          <ais-search-box
            :placeholder="t('general.searchPleaceholder')"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="none"
            spellcheck="false"
            class="search-box"
          />
          <ais-voice-search
            button-title="Voice Search"
            class="absolute right-[10px] top-[5px]"
          />
        </div>

        <div class="flex flex-col">
          <div
            class="flex flex-col"
            v-for="(itemIndex, indexcount) in categories"
            :key="indexcount"
          >
            <div
              v-if="
                selectedCategory === indexcount || selectedCategory === null
              "
              class="title-pagination-wrapper"
            >
              <h4
                class="index-search-title !text-dark_grey_third !mt-5 !text-[26px]"
                @click="changeCategory(indexcount)"
              >
                {{ t("search.mainCategories." + indexcount) }}
              </h4>
              <ais-pagination v-if="selectedCategory == indexcount">
                <template
                  #default="{
                    currentRefinement,
                    isFirstPage,
                    isLastPage,
                    refine,
                    createURL,
                    nbHits,
                    nbPages,
                  }"
                >
                  <div class="category-pagination-wrapper">
                    <span>{{ nbHits }} {{ t("search.results") }}</span>
                    <div class="pagination-buttons-wrapper">
                      <div :class="{ 'disable-pagination': isFirstPage }">
                        <a
                          :href="createURL(currentRefinement - 1)"
                          @click.prevent="refine(currentRefinement - 1)"
                        >
                          ‹
                        </a>
                      </div>
                      <div :class="{ 'disable-pagination': isLastPage }">
                        <a
                          :href="createURL(currentRefinement + 1)"
                          @click.prevent="refine(currentRefinement + 1)"
                        >
                          ›
                        </a>
                      </div>
                    </div>
                    <span> {{ currentRefinement + 1 }} - {{ nbPages }} </span>
                  </div>
                </template>
              </ais-pagination>
            </div>
            <ais-index
              :index-name="itemIndex"
              v-if="
                selectedCategory === indexcount || selectedCategory === null
              "
            >
              <ais-hits
                class="flex flex-col lg:flex-row mb-[40px] gap-6 pb-8"
                :class="{
                  'grid grid-cols-1 lg:grid-cols-2': distinctCount === 6,
                }"
              >
                <template #default="{ items }">
                  <div
                    v-for="item in items"
                    :key="item.objectID"
                    class="w-full lg:w-1/2"
                    :class="{ 'lg:w-full': distinctCount === 6 }"
                  >
                    <a class="title cursor-pointer" :href="linkResolver(item)">
                      <h3 class="!mb-2 !text-lg">
                        <ais-highlight :hit="item" attribute="title" />
                      </h3>
                    </a>

                    <div class="description">
                      <p>
                        <ais-highlight :hit="item" attribute="description" />
                      </p>
                    </div>
                  </div>
                  <p v-if="!items.length">
                    {{ t("search.nothingFound") }}
                  </p>
                </template>
              </ais-hits>
            </ais-index>
          </div>
        </div>
      </div>

      <div v-else>
        <div class="search-wrapper relative">
          <ais-search-box
            :placeholder="t('general.searchPleaceholder')"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="none"
            spellcheck="false"
          />
          <ais-voice-search
            button-title="Voice Search"
            class="absolute right-[10px] top-[3px]"
          />
        </div>

        <div
          class="!my-5 !pb-2 !text-dark_grey_third !uppercase !text-base"
          :style="{ borderBottom: '1px solid white' }"
        >
          {{ t("search.searchText") }}
        </div>
        <ais-hits v-if="showResult" class="flex flex-col gap-5 mb-5">
          <template #default="{ items }">
            <div v-for="item in items" :key="item.objectID">
              <a class="title cursor-pointer" :href="linkResolver(item)">
                <h3 class="!mb-2 !text-lg">
                  <ais-highlight :hit="item" attribute="title" />
                </h3>
              </a>

              <div class="description">
                <p>
                  <ais-highlight :hit="item" attribute="description" />
                </p>
              </div>
            </div>
            <ais-state-results v-if="!items.length">
              <p>
                {{ t("search.nothingFound") }}
              </p>
            </ais-state-results>
          </template>
        </ais-hits>
        <ais-pagination v-if="showResult" class="!mt-7 mb-3" />
      </div>
    </ais-instant-search>
  </div>
</template>

<script setup>
import {
  AisInstantSearch,
  AisSearchBox,
  AisHits,
  AisPagination,
  AisHighlight,
  AisConfigure,
  AisStateResults,
  AisVoiceSearch,
  AisIndex,
} from "vue-instantsearch/vue3/es";
import algoliasearch from "algoliasearch/lite";
import linkResolver from "~/app/prismic/linkResolver";
const props = defineProps(["showFilters"]);
const emit = defineEmits(["searching"]);
const algoliaClient = algoliasearch(
  "J2W0VHXNRA",
  "453b88b0fa0b1e3429fda4724cb7142c"
);
const categories = {
  industry_sectors: "industry_sectors",
  products: "Products",
  news: "News",
  career: "Career",
};
const indexName = ref("industry_sectors");
const distinctCount = ref(props.showFilters ? 2 : 3);
const selectedCategory = ref(null);
const { locale, t } = useI18n();
const showResult = ref(props.showFilters ? true : false);

function searchFunction(helper) {
  if (!props.showFilters) {
    if (helper.state.query != "") {
      emit("searching", true);
      showResult.value = true;
    } else {
      emit("searching", false);
      showResult.value = false;
    }
  }
  helper.search();
}

function changeCategory(category) {
  selectedCategory.value = category;
  indexName.value =
    category === null ? "industry_sectors" : categories[category];
  if (category != null) distinctCount.value = 6;
  else distinctCount.value = 2;
}
</script>
<style scoped lang="scss">
:deep(.ais-SearchBox-reset) {
  margin-right: 40px;
}
:deep(.ais-SearchBox-submit) {
  left: 20;
  margin-left: 10px;
}

:deep(.search-wrapper input) {
  background-color: $white !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 70px 0px 50px !important;
  height: 45px !important;
  &::placeholder {
    color: #a1a1aa !important;
  }
}

:deep(.search-wrapper .ais-SearchBox-submitIcon) {
  width: 20px !important;
  height: 20px !important;
}

:deep(.search-wrapper .ais-VoiceSearch-button) {
  svg {
    width: 20px !important;
    height: 20px !important;
    &:hover {
      background-color: transparent !important;
    }
  }
  color: black !important;
  &:hover {
    background-color: white !important;
    color: black !important;
  }
}

.title {
  transition: all 0.4s;
  .ais-Highlight {
    padding: 0;
    font-size: 18px !important;
    color: #006673;
    line-height: 28px;
    font-weight: 700;
    transition: all ease-in-out 200ms;
    :deep(mark) {
      font-size: 18px !important;
    }
    &:hover {
      color: #dc5f35;
    }
  }
}

.ais-Pagination {
  :deep(.ais-Pagination-link) {
    border: none !important;
    color: #006673;
    transition: all 0.4s;
    padding: 10px;
    font-size: 20px;
  }
  :deep(.ais-Pagination-item--selected) {
    a {
      background-color: transparent !important;
      color: #dc5f35;
    }
  }
  :deep(.ais-Pagination-item--lastPage) {
    margin-bottom: 20px;
  }
}

:deep(.ais-VoiceSearch-status) {
  display: none;
}
.description {
  .ais-Highlight {
    color: #46484d !important;
    font-size: 18px !important;
  }
}
:deep(.ais-Highlight-highlighted) {
  color: #dc5f35 !important;
  background-color: transparent !important;
}

.title-pagination-wrapper {
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  h4 {
    max-width: calc(100% - 270px);
    width: 100%;
    @media screen and (max-width: 991px) {
      max-width: calc(100% - 150px);
    }
  }
}

.category-pagination-wrapper {
  display: flex;
  flex-direction: row;
  align-items: center;
  max-width: 270px;
  width: 100%;
  justify-content: flex-end;
  gap: 20px;
  @media screen and (max-width: 991px) {
    order: 2;
    max-width: 150px;
    width: 100%;
    flex-wrap: wrap;
  }
  span {
    &:first-child {
      @media screen and (max-width: 991px) {
        order: 2;
        padding-right: 10px;
      }
    }
    &:last-child {
      @media screen and (max-width: 991px) {
        order: 3;
      }
    }
  }
  .pagination-buttons-wrapper {
    display: flex;
    background-color: #fff;
    border: 1px solid #9a9ea2;
    @media screen and (max-width: 991px) {
      order: 1;
      margin: 0 0 15px;
    }
    div {
      a {
        width: 35px;
        height: 35px;
        display: flex;
        justify-content: center;
        font-size: 30px;
        line-height: 1;
        color: #293f52;
        &:hover {
          color: #000;
        }
      }
      &.disable-pagination {
        a {
          cursor: not-allowed;
          color: #e6e6e6 !important;
        }
      }
    }
  }
}
</style>
