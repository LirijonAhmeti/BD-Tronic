<template>
  <div
    :class="[
      'header-wrapper',
      'flex',
      'flex-row',
      'items-center',
      'relative',
      { sticky: isSticky },
    ]"
  >
    <div class="site-header w-full flex flex-row items-center">
      <div
        class="hamburger-menu-wrapper"
        id="hamburger-wrapper"
        :class="{
          'menu-active': store.state.menuActive,
        }"
      >
        <div class="hamburger-menus flex w-full flex-row">
          <div class="hamburger-side-menu">
            <span class="close-icon" @click="switchMenu">
              <IconClose
                :data="{
                  height: '20px',
                  width: '20px',
                }"
              />
              <span class="esc">{{ t("header.esc") }}</span>
            </span>
            <span
              class="search-triggr cursor-pointer"
              @click="activeSearch = !activeSearch"
              >{{
                activeSearch ? t("general.menu") : t("general.search")
              }}</span
            >
            <HamburgerMenu
              :menuContent="menuContent"
              :languages="{ altLangs, lang }"
              :general="general"
            />
          </div>
          <HamburgerSearch
            :general="general"
            :menuContent="menuContent"
            :activeSearch="activeSearch"
          />
        </div>
      </div>
      <nav class="!flex sm:flex-row flex-col justify-start !items-center">
        <span class="hamburger hover:text-turqoise" @click="switchMenu">
          <IconMenu
            :data="{
              height: '26px',
              width: '26px',
            }"
          />
        </span>
        <ul class="desktop-menu">
          <li
            class="inline-block"
            v-for="menuLink in menuContent.top_menu_links"
            :key="menuLink.id"
          >
            <NuxtLink
              v-if="(menuLink.link && menuLink.link.id) || menuLink.link.url"
              :to="linkResolver(menuLink.link)"
              class="hover:text-turqoise"
              :title="prismic.asText(menuLink.label)"
              >{{ prismic.asText(menuLink.label) }}</NuxtLink
            >
            <a class="hover:text-turqoise" href="#" v-else>{{
              prismic.asText(menuLink.label)
            }}</a>
          </li>
        </ul>
      </nav>
      <div class="nav-lang flex flex-row items-center justify-end">
        <nav class="relative lang-menu flex flex-col justify-end">
          <ul class="current-lang flex flex-col jusitfy-center items-center">
            <li>
              <div>
                <span
                  class="globe -top-tiny2 relative text-grey"
                  v-if="lang == 'en-en'"
                >
                  <IconGlobe
                    :data="{
                      height: '22px',
                      width: '22px',
                    }"
                  />
                </span>
                <span
                  v-else
                  :class="'uppercase text-grey flag-icon inline-block'"
                >
                  <component
                    :is="generateFlag(lang.slice(-2))"
                    :data="{
                      class: 'block -bottom-tiny3 relative',
                      width: '26.66px',
                      height: '20px',
                    }"
                  />
                </span>
                <span class="uppercase text-grey">{{
                  lang.substring(0, 2)
                }}</span>
              </div>
              <ul
                class="other-lang absolute flex-col justify-center items-center"
              >
                <li
                  class="w-full inline-block"
                  v-for="altLang in altLangs"
                  :key="altLang.id"
                >
                  <NuxtLink
                    :to="linkResolver(altLang)"
                    :title="altLang.lang.slice(-2)"
                  >
                    <span
                      class="globe text-grey"
                      v-if="altLang.lang == 'en-en'"
                    >
                      <IconGlobe
                        :data="{
                          height: '22px',
                          width: '22px',
                        }"
                      />
                    </span>
                    <span v-else :class="'uppercase inline-block flag-icon'">
                      <component
                        :is="generateFlag(altLang.lang.slice(-2))"
                        :data="{
                          class: 'block -bottom-tiny3 relative',
                          width: '26.66px',
                          height: '22px',
                        }"
                      ></component>
                    </span>
                    <span class="uppercase text-grey">
                      {{ altLang.lang.substring(0, 2) }}
                    </span>
                  </NuxtLink>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
        <div class="search-wrapper relative flex flex-row justify-end">
          <span
            class="search-icon cursor-pointer flex justify-center items-center text-grey"
            @click="switchSearch"
          >
            <IconSearch
              :data="{
                height: '22px',
                width: '22px',
              }"
            />
          </span>
        </div>
        <div class="logo-wrapper flex flex-row justify-end">
          <NuxtLink
            :to="currentLang != defaultLang ? `/${currentLang}/` : '/'"
            class="logo"
            title="bdtronic"
          >
            <IconLogo
              :data="{ width: '143', height: '34', display: 'block' }"
            />
          </NuxtLink>
        </div>
      </div>
    </div>
    <div class="header-search-wrapper">
      <div class="header-search-wrapper-close-logo">
        <div class="close-search-icon cursor-pointer" @click="switchSearch">
          <IconClose
            :data="{
              height: '20px',
              width: '20px',
            }"
          />
          <span>{{ t("header.esc") }}</span>
        </div>
        <NuxtLink :to="'/' + currentLang + '/'" class="logo" title="bdtronic">
          <IconLogo :data="{ width: '143', height: '34', display: 'block' }" />
        </NuxtLink>
      </div>
      <Transition name="slide-top-to-bottom">
        <Search :show-filters="true" />
      </Transition>
    </div>
  </div>
</template>
<script setup>
import defaultValues from "~/app/develop/defaultValues.js";
import { ref, onMounted } from "vue";
import HamburgerMenu from "./header/HamburgerMenu.vue";
import HamburgerSearch from "./header/HamburgerSearch.vue";
import Search from "~/components/general/Search.vue";

import FlagDe from "../flags/FlagDe";
import FlagCn from "../flags/FlagCn";
import FlagEu from "../flags/FlagEu";
import FlagGb from "../flags/FlagGb";
import FlagIt from "../flags/FlagIt";
import FlagKr from "../flags/FlagKr";
import FlagMx from "../flags/FlagMx";
import FlagUs from "../flags/FlagUs";
import store from "~/store";
import linkResolver from "~/app/prismic/linkResolver";
import IconLogo from "../icons/IconLogo.vue";
import IconMenu from "../icons/IconMenu.vue";
import IconGlobe from "../icons/IconGlobe.vue";
import IconSearch from "../icons/IconSearch.vue";
import IconClose from "../icons/IconClose.vue";
// props
const props = defineProps([
  "altLangs",
  "menuContent",
  "lang",
  "logo",
  "general",
]);

const currentLang = ref("de-de");
const activeSearch = ref(false);
const activeAlogila = ref(false);
const menuActive = ref(false);
const defaultLang = ref(defaultValues.language);
const isSticky = ref(false);
const prismic = usePrismic();
const { t } = useI18n();
const generateFlag = (lang) => {
  if (lang === "de") {
    return FlagDe;
  } else if (lang === "en") {
    return FlagEu;
  } else if (lang === "us") {
    return FlagUs;
  } else if (lang === "it") {
    return FlagIt;
  } else if (lang === "cn") {
    return FlagCn;
  } else if (lang === "mx") {
    return FlagMx;
  } else if (lang === "kr") {
    return FlagKr;
  } else {
    return FlagGb;
  }
};

const handleEscapeKey = (evt) => {
  if (evt.key === "Escape" || evt.key === "Esc" || evt.keyCode === 27) {
    activeAlogila.value = false;
    activeSearch.value = false;
    menuActive.value = false;
    document.getElementById("__layout").classList.remove("menu-active");
    document.getElementById("__layout").classList.remove("algolia-active");
  }
};

onMounted(() => {
  if (window) {
    document.addEventListener("keydown", handleEscapeKey);
    window.addEventListener("scroll", handleScroll);
    const body = document.getElementById("__layout");
    let hash = "";
    if (
      window.location.hash &&
      window.location.hash !== "" &&
      window.location.hash === "#search"
    ) {
      hash = "#search";
    }
    if (body && hash !== "#search") {
      body.classList.remove("menu-active");
      body.classList.remove("algolia-active");
    }
  }
});

// cleanup
onUnmounted(() => {
  document.removeEventListener("keydown", handleEscapeKey);
  window.removeEventListener("scroll", handleScroll);
});

// created hook
const handleRouteHash = () => {
  store.state.menuActive = false;
  if (props.lang) {
    currentLang.value = props.lang;
  }
  if (
    window.location.hash &&
    window.location.hash !== "" &&
    window.location.hash === "#search"
  ) {
    switchSearch();
  }
};

onBeforeMount(handleRouteHash);

// methods
const handleScroll = () => {
  isSticky.value = window.scrollY > 0;
};

const switchMenu = () => {
  menuActive.value = !menuActive.value;
  activeSearch.value = false;
  const body = document.getElementById("__layout");
  body.classList.toggle("menu-active");
  store.commit("setAlgolia");
};

const switchSearch = () => {
  activeAlogila.value = !activeAlogila.value;
  const body = document.getElementById("__layout");
  body.classList.toggle("algolia-active");
  store.commit("setAlgolia");
};
</script>

<style lang="scss">
#__layout.menu-active {
  overflow: hidden;
  position: relative;
  height: 80vh;
  .hamburger-menu-wrapper {
    z-index: 99999;
    left: 0;
  }
}
#__layout.algolia-active {
  overflow: hidden;
  position: relative;
  height: 80vh;

  .header-search-wrapper {
    top: 0;
  }
}
.header-search-wrapper {
  position: fixed;
  top: -100vh;
  height: 100vh;
  overflow: auto;
  left: 0;
  right: 0;
  background-color: $button_grey;
  padding: 0 15px 90px;
  transition: all 0.4s;
  z-index: 9999999;
  @include max-mq(991px) {
    padding: 0 0 45px;
  }
  .header-search-wrapper-close-logo {
    background-color: $white;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 90px;
    margin-left: -15px;
    margin-right: -15px;
    padding: 35px 45px;
    @include max-mq(991px) {
      padding: 20px 30px;
      margin-bottom: 45px;
      margin-left: 0;
      margin-right: 0;
    }
    .close-search-icon {
      z-index: 99999;
      cursor: pointer;
      span {
        padding-left: 10px;
        transition: all 0.4s;
      }
      svg {
        display: inline-block;
        //   color: $white;
        transition: all 0.4s;
      }
      &:hover {
        color: $orange;
        svg {
          color: $orange;
        }
      }
    }
  }
}

.hamburger-menu-wrapper {
  position: fixed;
  top: 0;
  bottom: 0;
  transition: all 0.7s;
  left: -100%;
  width: 100%;
  //   z-index: -99999;
  display: flex;
  overflow: hidden;
  background-color: rgba($black, 0.4);
  .search-triggr {
    @include min-mq(701px) {
      display: none !important;
    }
    position: absolute;
    color: $white;
    top: 31px;
    right: 30px;
    z-index: 10;
  }
  a span:first-child {
    padding-left: 0;
  }
  .close-icon {
    margin-left: auto;
    font-size: 14px;
    margin-right: 0;
    cursor: pointer;
    z-index: 99999;
    display: flex;
    color: $dark_grey_third;
    align-items: center;
    transition: all 0.4s;
    background-color: $hamburger_bg;
    padding: 0 45px;
    @include max-mq(991px) {
      padding: 0 30px;
    }
    span {
      padding-left: 10px;
      transition: all 0.4s;
    }
    svg {
      display: block;
      color: $white;
      transition: all 0.4s;
    }
    &:hover {
      color: $orange;
      svg {
        color: $orange;
      }
    }
  }
  .hamburger-side-menu {
    position: relative;
    background-color: $hamburger_bg;
    padding-top: 45px;
    //  overflow: auto;
    overflow-y: auto;
    overflow-x: hidden;
    .esc {
      color: #828a90;
    }
    @include max-mq(991px) {
      padding-top: 30px;
    }
    @include max-mq(700px) {
      width: 100%;
    }
  }

  .primary-menu {
    @include min-mq(1025px) {
      display: none;
    }
  }
}
.desktop-menu {
  @include max-mq(1280px) {
    display: none;
  }

  li {
    @include max-mq(1400px) {
      margin-left: 30px !important;
      a {
        font-size: 22px !important;
      }
    }
  }
}
.header-wrapper {
  padding: 33px 43px 33px 33px;
  z-index: 9999;
  position: sticky;
  top: 0;
  background: $white;
  @include max-mq(1024px) {
    padding: 20px 25px;
  }
  &.sticky {
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    transition: box-shadow 0.3s ease-in-out;
  }
  nav {
    ul {
      margin: 0;
      li {
        display: inline-block;
        margin-left: 40px;
        margin-bottom: 0 !important;
        .nuxt-link-exact-active {
          color: $turqoise;
        }
        a {
          color: $dark_grey;
          font-size: 24px;
          @include max-mq(1200px) {
            font-size: 20px;
          }
          //  text-transform: uppercase;
        }
      }
    }
  }
  .site-header {
    .hamburger {
      cursor: pointer;
      svg {
        &:focus {
          outline: none;
        }
      }
    }
    .nav-lang {
      margin-left: auto;
      span {
        font-size: 20px;
        font-weight: normal;
        @include max-mq(767px) {
          font-size: 14px;
        }
      }
      .flag-icon,
      .globe {
        display: inline-block;
        margin-right: 25px;
        @include max-mq(460px) {
          margin-right: 7px;
        }
      }
      .globe {
        padding-right: 5px;
      }
      .lang-menu {
        padding-right: 30px;
        @include max-mq(767px) {
          padding-right: 20px;
        }
        @include max-mq(460px) {
          padding-right: 15px;
        }
        cursor: pointer;
        li {
          margin-left: 0;
        }
        .current-lang {
          > li {
            padding-left: 10px;
            > div {
              @include max-mq(640px) {
                span {
                  display: inline-block;
                  vertical-align: middle;
                  &.flag-icon {
                    padding-bottom: 5px;
                  }
                }
              }
            }
          }
        }
        .other-lang {
          display: none;
          left: 0;
          top: 100%;
          width: 113px;
          background-color: white;
          color: white;
          padding-top: 5px;
          @include max-mq(460px) {
            width: 80px;
          }
          .globe {
            padding-left: 2px;
            padding-right: 3px;
          }
          .globe,
          .flag-icon {
            margin-right: 23px;
            @include max-mq(460px) {
              margin-right: 6px;
            }
          }
          li {
            border-bottom: 1px solid $grey_light;
            margin: 0;
            padding: 12px 10px;
            text-align: left;
            a {
              color: $grey;
              .flag-icon {
                padding-left: 0;
                //  width: unset;
              }
            }
          }
        }
      }
    }
    .search-wrapper {
      input {
        background-color: $button_grey;
        width: 100%;
        height: 34px;
        display: block;
        transition: width 0.4s;
        padding-left: 40px;
        autocomplete-voice-wrapper &.showInput {
          width: 0px;
        }
      }
      .search-icon {
        text-align: center;
        @include max-mq(640px) {
          padding: 0 10px;
        }
        @include max-mq(460px) {
          padding: 0 5px;
        }
        @include max-mq(350px) {
          padding: 0;
        }
        svg {
          transition: all 0.4s;
        }
        &:hover {
          svg {
            stroke: $orange;
          }
        }
        svg {
          display: block;
          width: 22px !important;
          height: 22px;
        }
      }
    }
    .logo-wrapper {
      padding-left: 77px;
      padding-bottom: 12px;
      @include max-mq(767px) {
        padding-left: 30px;
      }
      @include max-mq(460px) {
        padding-left: 15px;
      }
      a {
        img {
          height: 34px;
          max-width: 150px;
          @include max-mq(767px) {
            max-width: 120px;
          }
        }
      }
    }
  }
}

.current-lang > li:hover .other-lang {
  display: flex !important;
}
</style>
