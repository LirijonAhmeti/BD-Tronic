<template>
  <div class="hamburger-main-wrapper flex flex-col items-start">
    <div class="languages w-full">
      <ul class="!p-0 !m-0">
        <li class="mb-3 inline-block current-lang">
          <span
            class="uppercase text-orange"
            v-if="languages.lang.slice(-2) == 'it'"
            >{{ languages.lang }}</span
          >
          <span class="uppercase text-orange" v-else>{{
            languages.lang.slice(-2)
          }}</span>
        </li>
        <li
          class="mb-0 inline-block"
          v-for="altLang in languages.altLangs"
          :key="altLang.id"
        >
          <NuxtLink :to="linkResolver(altLang)" :title="altLang.lang.slice(-2)">
            <span class="uppercase" v-if="altLang.lang.slice(-2) == 'it'">{{
              altLang.lang
            }}</span>
            <span class="uppercase" v-else>{{ altLang.lang.slice(-2) }}</span>
          </NuxtLink>
        </li>
      </ul>
    </div>
    <nav class="w-full">
      <ul class="main-hamburegr-nav">
        <li
          v-for="(menuLink, key) in menuContent.hamburger_slices"
          :key="key"
          :class="{
            'active-menu': activeSubmenu == key,
            'active-link':
              menuLink.primary.item_link &&
              menuLink.primary.item_link.id &&
              linkResolver(menuLink.primary.item_link) == $route.path,
          }"
        >
          <NuxtLink
            v-if="
              (menuLink.primary.item_link && menuLink.primary.item_link.id) ||
              menuLink.primary.item_link.url
            "
            :to="linkResolver(menuLink.primary.item_link)"
            :title="prismic.asText(menuLink.primary.item_label)"
            >{{ prismic.asText(menuLink.primary.item_label) }}</NuxtLink
          >
          <a href="#" v-else>{{
            prismic.asText(menuLink.primary.item_label)
          }}</a>
          <div
            class="submenu-icon"
            v-if="menuLink.items && Object.keys(menuLink.items).length > 0"
            @click="openSubmenu(key)"
          ></div>
          <ul
            class="sub-menu"
            v-if="menuLink.items && Object.keys(menuLink.items).length > 0"
          >
            <li
              v-for="(subItem, index) in menuLink.items"
              :key="index"
              :class="{
                'active-link':
                  subItem.sub_item_link &&
                  subItem.sub_item_link.id &&
                  linkResolver(subItem.sub_item_link) == $route.path,
              }"
            >
              <NuxtLink
                v-if="
                  (subItem?.sub_item_link && subItem?.sub_item_link?.id) ||
                  subItem?.sub_item_link.url
                "
                :to="linkResolver(subItem.sub_item_link)"
                :title="prismic.asText(subItem.sub_item_label)"
              >
                {{ prismic.asText(subItem.sub_item_label) }}</NuxtLink
              >
              <a href="#" v-else>{{
                prismic.asText(subItem.sub_item_label)
              }}</a>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
    <div class="social-media mt-auto social-media-hambuerger-menu">
      <ul class="p-0 m-0">
        <li
          v-for="(socialMedia, itemKey) in general.social_media_links"
          :key="itemKey"
          class="inline-block"
        >
          <PrismicLink
            :field="socialMedia.link"
            class="social-links p-3"
            target="_blank"
            :title="socialMedia.icon"
          >
            <span :class="'social-icon-' + socialMedia.icon"
              ><component
                :is="icons[socialMedia.icon]"
                :data="{
                  height: '21px',
                  width: '25px',
                }"
              />
            </span>
          </PrismicLink>
        </li>
      </ul>
    </div>
  </div>
</template>
<script setup>
import linkResolver from "~/app/prismic/linkResolver";
import IconFacebook from "../../icons/IconFacebook.vue";
import IconTwitter from "../../icons/IconTwitter.vue";
import IconLinkedin from "../../icons/IconLinkedin.vue";
import IconYoutube from "../../icons/IconYoutube.vue";
import IconInstagram from "../../icons/IconInstagram.vue";

const props = defineProps(["menuContent", "languages", "general"]);
const prismic = usePrismic();
const activeSubmenu = ref();

const icons = shallowRef({
  Facebook: IconFacebook,
  Twitter: IconTwitter,
  Linkedin: IconLinkedin,
  Youtube: IconYoutube,
  Instagram: IconInstagram,
});

onMounted(() => {
  activeSubmenu.value = null;
});

const openSubmenu = (newMenu) => {
  if (activeSubmenu.value === newMenu) {
    activeSubmenu.value = null;
  } else {
    activeSubmenu.value = newMenu;
  }
};
</script>

<style scoped lang="scss">
.hamburger-main-wrapper {
  height: calc(100% - 65px);
  background-color: $hamburger_bg;
  position: relative;
  z-index: 2;
  width: 560px;
  //   overflow: auto;
  padding: 30px;
  padding: 120px 45px 150px;
  color: $white;
  @include max-mq(1200px) {
    width: 450px;
    padding: 100px 45px 45px;
  }
  @include max-mq(1024px) {
    padding-top: 50px;
  }
  @include max-mq(991px) {
    width: 320px;
    padding: 50px 30px 30px;
  }
  @include max-mq(700px) {
    max-width: 450px;
    width: 100%;
    margin-left: auto;
    margin-right: auto;
  }
  a,
  span {
    color: $white;
  }
  a {
    transition: all 0.4s;
    font-weight: 400;
    &:hover {
      color: $orange !important;
      > span {
        color: $orange !important;
      }
    }
  }
  .languages {
    font-size: 14px;
    li {
      margin-bottom: 20px !important;
    }
    a {
      padding: 10px;
      font-size: 14px;
    }
    .current-lang {
      span {
        padding-right: 10px;
        color: $orange;
      }
    }
  }
  .sub-menu {
    display: none;
  }
  .social-links {
    path {
      fill: $hamburger_grey2;
    }
  }
  .active-menu {
    .sub-menu {
      display: block;
    }
    .submenu-icon {
      &::after {
        transform: rotate(0) !important;
      }
    }
  }
  .social-media {
    width: 100%;
    ul {
      margin-left: -20px;
      margin-right: -20px;
      padding-bottom: 70px;
      width: 100%;
      li {
        padding: 20px;
      }
    }

    a {
      fill: white !important;
      display: block;
      &:hover {
        fill: $orange !important;
        path {
          fill: $orange !important;
        }
      }
    }
  }
  .social-media-hambuerger-menu {
    a {
      fill: $grey !important;
      display: block;
    }
    li {
      padding-top: 10px!important;
      &:first-child {
        padding-left: 12px!important;
      }
    }
  }
  .main-hamburegr-nav {
    .submenu-icon {
      height: 12px;
      width: 12px;
      position: absolute;
      top: 30px;
      right: 0;
      cursor: pointer;
      @include max-mq(991px) {
        top: 25px;
      }
      &::before,
      &:after {
        content: "";
        width: 12px;
        height: 2px;
        background-color: $hamburger_grey2;
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        margin: auto;
        //   transition: all 0.4s;
      }
      &::after {
        transform: rotate(90deg);
      }
      &:hover {
        &::before,
        &::after {
          background-color: $orange;
        }
      }
    }
    li {
      margin: 0;
      padding: 0 25px 0 0;
      width: 100%;
      display: block;
      position: relative;
      border-top: 1px solid $hamburger_grey2;
      &:last-child {
        border-bottom: 1px solid $hamburger_grey2;
      }
      a {
        font-size: 24px;
        padding: 25px 0;
        display: block;
        color: $grey_light;
        &:hover {
          color: $orange;
        }
        @include max-mq(991px) {
          font-size: 18px;
          padding: 20px 0;
        }
      }
    }
    .sub-menu {
      margin-right: -25px;
      a {
        &:not(.nuxt-link-exact-active) {
          color: $submenu_grey;
          &:hover {
            color: $yellow !important;
          }
        }
      }
      li {
        &:last-child {
          border-bottom: none;
        }
      }
    }
    .nuxt-link-exact-active {
      color: $orange !important;
    }
    .active-link {
      > a {
        color: $orange !important;
      }
    }
  }
}
</style>
