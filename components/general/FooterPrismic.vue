<template>
  <div id="site-footer" class="footer bg-dark_turqoise">
    <span class="back-to-top plus arrow-up hidden" @click="backToTop"
      ><IconChevronUp
        :data="{
          width: '30px',
          height: '30px',
        }"
      />
    </span>
    <div>
      <div class="container footer-grid lg:pt-10 pt-9 pb-7_5 px-5">
        <div class="row primary flex flex-wrap flex-row justify-between">
          <div
            class="footer-menus flex w-full flex-wrap flex-row"
            v-if="
              menuContent.footer_menu_body &&
              menuContent.footer_menu_body.length > 0
            "
          >
            <div
              class="footer-menus-col xl:w-1/4 md:w-1/3 sm:w-1/2 sm:pr-2 !w-full"
              :class="'footer-col-' + key"
              v-for="(menu, key) in menuContent.footer_menu_body"
              :key="key"
            >
              <h4
                v-if="menu.primary.menu_title"
                class="text-sm text-white mt-0 font-medium pb-tiny9 mb-4 border-b border-solid border-white"
              >
                {{ prismic.asText(menu.primary.menu_title) }}
              </h4>
              <nav>
                <ul class="list-none m-0 lg:pb-7_9 pb-6">
                  <li v-for="(menuLink, itemKey) in menu.items" :key="itemKey">
                    <PrismicLink
                      class="text-turqoise_light hover:!text-white"
                      v-if="
                        (menuLink.link && menuLink.link.id) || menuLink.link.url
                      "
                      :field="menuLink.link"
                      :title="prismic.asText(menuLink.label)"
                      >{{ prismic.asText(menuLink.label) }}</PrismicLink
                    >
                    <a
                      class="text-turqoise_light hover:!text-white"
                      href="#"
                      v-else
                    >
                      {{ prismic.asText(menuLink.label) }}
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
          <div class="service-social lg:w-13 w-full">
            <div
              class="services-menu"
              v-if="
                menuContent.service_menu_links &&
                menuContent.service_menu_links.length > 0
              "
            >
              <h4
                v-if="menuContent.service_title"
                class="text-sm text-yellow mt-0 font-medium pb-tiny9 mb-4 border-b border-solid border-yellow"
              >
                {{ prismic.asText(menuContent.service_title) }}
              </h4>
              <nav>
                <ul class="list-none m-0 lg:pb-7_9 pb-6">
                  <li
                    v-for="(
                      menuLink, itemKey
                    ) in menuContent.service_menu_links"
                    :key="itemKey"
                  >
                    <PrismicLink
                      class="text-turqoise_light hover:!text-white"
                      v-if="
                        (menuLink.link && menuLink.link.id) || menuLink.link.url
                      "
                      :field="menuLink.link"
                      :title="prismic.asText(menuLink.label)"
                      >{{ prismic.asText(menuLink.label) }}</PrismicLink
                    >
                    <a
                      class="text-turqoise_light hover:!text-white"
                      href="#"
                      v-else
                    >
                      {{ prismic.asText(menuLink.label) }}
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
            <div
              class="social-media"
              v-if="
                general.social_media_links &&
                general.social_media_links.length > 0
              "
            >
              <h4
                v-if="general.social_media_title"
                class="text-sm text-white mt-0 font-medium pb-tiny9 mb-4 border-b border-solid border-white"
              >
                {{ prismic.asText(general.social_media_title) }}
              </h4>
              <ul class="list-none m-0 lg:pb-7_9 pb-6">
                <li
                  v-for="(socialMedia, itemKey) in general.social_media_links"
                  :key="itemKey"
                >
                  <PrismicLink
                    :field="socialMedia.link"
                    class="social-links"
                    target="_blank"
                  >
                    <span :class="'social-icon-' + socialMedia.icon"
                      ><component :is="icons[socialMedia.icon]" />
                    </span>
                  </PrismicLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div class="row secondary">
          <div
            class="terms-nav"
            v-if="
              menuContent.terms_menu_links &&
              menuContent.terms_menu_links.length > 0
            "
          >
            <div>
              <ul class="list-none m-0">
                <li
                  class="inline-block"
                  v-for="(menuLink, itemKey) in menuContent.terms_menu_links"
                  :key="itemKey"
                  :class="{
                    'pr-1 mr-1 border-r border-solid border-turqoise_light':
                      menuContent.terms_menu_links.length - 1 != itemKey,
                  }"
                >
                  <PrismicLink
                    class="text-turqoise_light hover:!text-white"
                    v-if="
                      (menuLink.link && menuLink.link.id) || menuLink.link.url
                    "
                    :field="menuLink.link"
                    :title="prismic.asText(menuLink.label)"
                    >{{ prismic.asText(menuLink.label) }}</PrismicLink
                  >
                  <a
                    class="text-turqoise_light hover:!text-white"
                    href="#"
                    v-else
                  >
                    {{ prismic.asText(menuLink.label) }}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div
            class="copyright text-grey"
            v-if="prismic.asText(general.copyright) != ''"
          >
            <PrismicRichText :field="general.copyright" />
          </div>
        </div>
      </div>
    </div>
    <ServicePopup :data="general" />
  </div>
</template>

<script setup>
import ServicePopup from "./ServicePopup.vue";
import IconFacebook from "../icons/IconFacebook.vue";
import IconTwitter from "../icons/IconTwitter.vue";
import IconLinkedin from "../icons/IconLinkedin.vue";
import IconInstagram from "../icons/IconInstagram.vue";
import IconYoutube from "../icons/IconYoutube.vue";
import IconChevronUp from "../icons/IconChevronUp.vue";

const props = defineProps(["menuContent", "general"]);
const prismic = usePrismic();

const icons = shallowRef({
  Facebook: IconFacebook,
  Twitter: IconTwitter,
  Linkedin: IconLinkedin,
  Youtube: IconYoutube,
  Instagram: IconInstagram,
});

onMounted(() => {
  const toTopButton = document.querySelector(".back-to-top");
  if (toTopButton) {
    if (window.scrollY > 1000) toTopButton.classList.remove("hidden");
    document.querySelector("body").onscroll = function () {
      //whenever they scroll
      if (window.scrollY > 1000)
        //if scroll is 150px from top
        toTopButton.classList.remove("hidden");
      //if they scroll down, show
      else toTopButton.classList.add("hidden");
    };
  }
});

function backToTop() {
  if (window.scrollY > 0) {
    window.scroll({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }
}
</script>

<style lang="scss">
#site-footer {
  ul li {
    margin-bottom: 10px;
    &:last-child {
      margin-bottom: 0;
    }
  }
  a {
    font-size: 14px;
    line-height: 1.2;
  }
  .copyright {
    p {
      color: $grey;
    }
  }
  .footer-menus {
    @include min-mq(1025px) {
      max-width: 650px;
    }
    @include min-mq(1281px) {
      max-width: 685px;
    }
  }
  .social-media {
    @include max-mq($mb) {
      padding-top: 30px;
    }
    ul {
      list-style: none;
      margin: 0;

      display: grid;
      grid-template-columns: repeat(5, 25px);
      grid-gap: 30px;
      .social-links {
        fill: white !important;
        .social-icon-Facebook {
          svg {
            height: 15px !important;
          }
        }
        .social-icon-Instagram {
          svg {
            width: 21px !important;
            height: 21px !important;
          }
        }
        .social-icon-Youtube {
          svg {
            height: 21px !important;
          }
        }
        svg {
          color: white;
        }
      }
    }
  }
}
.back-to-top {
  position: fixed;
  bottom: 155px;
  right: 16px;
  z-index: 900;
  border: 1px solid $border_grey;
  background-color: $white;
  transition: all 0.4s;
  display: block;
  margin: 0 auto;
  cursor: pointer;
  &.hidden {
    display: none;
  }
  &:hover {
    background-color: $orange !important;
    svg {
      color: white !important;
    }
  }
  svg {
    height: 27px !important;
    width: 27px !important;
    margin-top: -3px;
    position: relative;
    color: $border_grey;
  }
}
</style>
