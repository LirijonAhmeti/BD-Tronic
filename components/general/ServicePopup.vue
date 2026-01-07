<template>
  <div class="service-popup-section">
    <div class="service-tooltip select-none" v-if="tooltip">
      <div class="service-tooltip-desc">
        <h5>{{ t("tooltip.title") }}</h5>
        <div v-html="t('tooltip.description')"></div>
      </div>
      <span class="exit-tooltip cursor-pointer" @click="hideShowTooltip(false)">
        <IconClose
          :data="{
            width: '30px',
            height: '30px',
          }"
        />
      </span>
    </div>
    <div
      @click="switchPopup"
      class="contact-icon"
      :class="{ open: !showPopup }"
      @mouseover="hideShowTooltip(true)"
    >
      <IconUser />
    </div>
    <ClientOnly>
      <div
        :class="{
          active: showPopup,
          'bg-turqoise_light': activeSection == 'sales',
          'bg-dark_turqoise': activeSection != 'sales',
        }"
        class="service-popup-wrapper"
      >
        <div
          class="services-content-wrapper"
          :class="{ 'active-content': activeSection == 'services' }"
        >
          <div
            v-if="data"
            class="container service-popup-wrapper-inner flex flex-col"
          >
            <div
              class="top-wrapper flex lg:flex-row flex-col lg:justify-between items-start"
            >
              <div
                v-if="data && data.service_top_description"
                class="service-top-desc"
              >
                <prismic-rich-text
                  :field="data.service_top_description"
                  v-if="data && data.service_top_description"
                />
              </div>
              <div
                class="contact-person flex sm:flex-row flex-col justify-between sm:mt-0 mt-4 sm:pt-7"
                v-if="
                  data &&
                  data.service_contact_person &&
                  data.service_contact_person.data
                "
              >
                <div
                  class="contact-person-avatar"
                  v-if="
                    data.service_contact_person &&
                    data.service_contact_person.data &&
                    data.service_contact_person.data.avatar &&
                    Object.keys(data.service_contact_person.data.avatar)
                      .length > 0
                  "
                >
                  <div
                    class="avatar-holder bg-cover bg-center lazyload"
                    :data-bg="
                      data.service_contact_person.data.avatar.Small &&
                      data.service_contact_person.data.avatar.Small.url
                        ? data.service_contact_person.data.avatar.Small.url
                        : data.service_contact_person.data.avatar.SmallAvatar &&
                          data.service_contact_person.data.avatar.SmallAvatar
                            .url
                        ? data.service_contact_person.data.avatar.SmallAvatar
                            .url
                        : data.service_contact_person.data.avatar.url
                    "
                  ></div>
                  <img
                    :alt="data.service_contact_person.data.avatar.alt"
                    :src="
                      avatarImg(data.service_contact_person.data, true) +
                      '&blur=400&px=16&auto=format'
                    "
                    class="lazyload"
                    :srcset="avatarImg(data.service_contact_person.data, true)"
                    :title="
                      data.service_contact_person.data &&
                      data.service_contact_person.data.name
                        ? prismic.asText(data.service_contact_person.data.name)
                        : null
                    "
                    :height="
                      data.service_contact_person.data.avatar.dimensions &&
                      data.service_contact_person.data.avatar.dimensions.height
                        ? data.service_contact_person.data.avatar.dimensions
                            .height
                        : null
                    "
                    :width="
                      data.service_contact_person.data.avatar.dimensions &&
                      data.service_contact_person.data.avatar.dimensions.width
                        ? data.service_contact_person.data.avatar.dimensions
                            .width
                        : null
                    "
                  />
                </div>
                <div
                  class="contact-person-description flex flex-col flex-wrap w-full sm:ml-4"
                >
                  <div
                    class="contact-person-name sm:pt-0 pt-4"
                    v-if="
                      data.service_contact_person &&
                      data.service_contact_person.data.name &&
                      Object.keys(data.service_contact_person.data.name)
                        .length > 0
                    "
                  >
                    <prismic-rich-text
                      :field="data.service_contact_person.data.name"
                    ></prismic-rich-text>
                    <div
                      class="addition-contact-link"
                      v-if="
                        data.service_contact_person.data['e-mail'] &&
                        Object.keys(data.service_contact_person.data['e-mail'])
                          .length > 0
                      "
                    >
                      {{ t("contact.email") }}
                      <a
                        :href="
                          'mailto:' +
                          prismic.asText(
                            data.service_contact_person.data['e-mail']
                          )
                        "
                        target="_blank"
                        >{{
                          prismic.asText(
                            data.service_contact_person.data["e-mail"]
                          )
                        }}</a
                      >
                    </div>
                    <div
                      class="addition-contact-link"
                      v-if="
                        data.service_contact_person.data.phone_number &&
                        Object.keys(
                          data.service_contact_person.data.phone_number
                        ).length > 0
                      "
                    >
                      {{ t("contact.tel") }}
                      <a
                        :href="
                          'tel:' +
                          prismic.asText(
                            data.service_contact_person.data.phone_number
                          )
                        "
                        target="_blank"
                        >{{
                          prismic.asText(
                            data.service_contact_person.data.phone_number
                          )
                        }}</a
                      >
                    </div>
                  </div>
                  <div
                    class="contact-person-desc style-text"
                    v-if="
                      data.service_contact_person.data &&
                      data.service_contact_person.data.description &&
                      Object.keys(data.service_contact_person.data.description)
                        .length > 0
                    "
                  >
                    <prismic-rich-text
                      :field="data.service_contact_person.data.description"
                    ></prismic-rich-text>
                  </div>
                  <div
                    class="contact-person-links flex flex-row flex-wrap pt-4 mt-auto"
                  >
                    <div
                      class="contact-person-link-email pr-3"
                      v-if="
                        data.service_contact_person.data['e-mail'] &&
                        Object.keys(data.service_contact_person.data['e-mail'])
                          .length > 0
                      "
                    >
                      <a
                        :href="
                          'mailto:' +
                          prismic.asText(
                            data.service_contact_person.data['e-mail']
                          )
                        "
                        target="_blank"
                        ><IconMail
                      /></a>
                    </div>
                    <div
                      class="contact-person-link-phone pr-3"
                      v-if="
                        data.service_contact_person.data.phone_number &&
                        Object.keys(
                          data.service_contact_person.data.phone_number
                        ).length > 0
                      "
                    >
                      <a
                        :href="
                          'tel:' +
                          prismic.asText(
                            data.service_contact_person.data.phone_number
                          )
                        "
                        target="_blank"
                        ><IconPhone
                      /></a>
                    </div>
                    <div
                      class="contact-person-link-chat"
                      v-if="
                        data.service_contact_person.data.linkedin &&
                        Object.keys(data.service_contact_person.data.linkedin)
                          .length > 0
                      "
                    >
                      <a
                        :href="
                          linkResolver(
                            data.service_contact_person.data.linkedin
                          )
                        "
                        target="_blank"
                        ><IconChat
                      /></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="bottom-wrapper flex lg:flex-row flex-col lg:justify-between lg:pt-8 pt-6"
            >
              <div
                v-if="data && data.service_bottom_description"
                class="service-bottom-section"
              >
                <prismic-rich-text
                  :field="data.service_bottom_description"
                  v-if="data && data.service_bottom_description"
                />
              </div>
              <div class="contact-form sm:mt-0 mt-4">
                <h2>
                  {{ prismic.asText(data.hubspot_form_title) }}
                </h2>
                <HubspotForm
                  :form="data.service_form"
                  :index="'embedded-form-service'"
                />
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="data"
          :class="{ 'active-content': activeSection == 'sales' }"
          class="services-content-wrapper"
        >
          <div class="container service-popup-wrapper-inner flex flex-col">
            <div
              class="top-wrapper flex lg:flex-row flex-col lg:justify-between items-start"
            >
              <div
                v-if="data && data.sales_top_description"
                class="service-top-desc"
              >
                <prismic-rich-text
                  :field="data.sales_top_description"
                  v-if="data && data.sales_top_description"
                />
              </div>
              <div
                class="contact-person flex sm:flex-row flex-col justify-between sm:mt-0 mt-4 sm:pt-7"
                v-if="
                  data &&
                  data.sales_contact_person &&
                  data.sales_contact_person.data
                "
              >
                <div
                  class="contact-person-avatar"
                  v-if="
                    data.sales_contact_person &&
                    data.sales_contact_person.data &&
                    data.sales_contact_person.data.avatar &&
                    Object.keys(data.sales_contact_person.data.avatar).length >
                      0
                  "
                >
                  <div
                    class="avatar-holder bg-cover bg-left lazyload"
                    :data-bg="
                      data.sales_contact_person.data.avatar.Small &&
                      data.sales_contact_person.data.avatar.Small.url
                        ? data.sales_contact_person.data.avatar.Small.url
                        : data.sales_contact_person.data.avatar.SmallAvatar &&
                          data.sales_contact_person.data.avatar.SmallAvatar.url
                        ? data.sales_contact_person.data.avatar.SmallAvatar.url
                        : data.sales_contact_person.data.avatar.url
                    "
                  ></div>
                  <img
                    :alt="data.sales_contact_person.data.avatar.alt"
                    :src="
                      avatarImg(data.sales_contact_person.data, true) +
                      '&blur=400&px=16&auto=format'
                    "
                    class="lazyload"
                    :srcset="avatarImg(data.sales_contact_person.data, true)"
                    :title="
                      data.sales_contact_person.data &&
                      data.sales_contact_person.data.name
                        ? prismic.asText(data.sales_contact_person.data.name)
                        : null
                    "
                    :height="
                      data.sales_contact_person.data.avatar.dimensions &&
                      data.sales_contact_person.data.avatar.dimensions.height
                        ? data.sales_contact_person.data.avatar.dimensions
                            .height
                        : null
                    "
                    :width="
                      data.sales_contact_person.data.avatar.dimensions &&
                      data.sales_contact_person.data.avatar.dimensions.width
                        ? data.sales_contact_person.data.avatar.dimensions.width
                        : null
                    "
                  />
                </div>
                <div
                  class="contact-person-description flex flex-col flex-wrap w-full sm:ml-4"
                >
                  <div
                    class="contact-person-name sm:pt-0 pt-4"
                    v-if="
                      data.sales_contact_person &&
                      data.sales_contact_person.data.name &&
                      Object.keys(data.sales_contact_person.data.name).length >
                        0
                    "
                  >
                    <prismic-rich-text
                      :field="data.sales_contact_person.data.name"
                    ></prismic-rich-text>
                    <div
                      class="addition-contact-link"
                      v-if="
                        data.sales_contact_person.data['e-mail'] &&
                        Object.keys(data.sales_contact_person.data['e-mail'])
                          .length > 0
                      "
                    >
                      {{ t("contact.email") }}
                      <a
                        :href="
                          'mailto:' +
                          prismic.asText(
                            data.sales_contact_person.data['e-mail']
                          )
                        "
                        target="_blank"
                        >{{
                          prismic.asText(
                            data.sales_contact_person.data["e-mail"]
                          )
                        }}</a
                      >
                    </div>
                    <div
                      class="addition-contact-link"
                      v-if="
                        data.sales_contact_person.data.phone_number &&
                        Object.keys(data.sales_contact_person.data.phone_number)
                          .length > 0
                      "
                    >
                      {{ t("contact.tel") }}
                      <a
                        :href="
                          'tel:' +
                          prismic.asText(
                            data.sales_contact_person.data.phone_number
                          )
                        "
                        target="_blank"
                        >{{
                          prismic.asText(
                            data.sales_contact_person.data.phone_number
                          )
                        }}</a
                      >
                    </div>
                  </div>
                  <div
                    class="contact-person-desc style-text"
                    v-if="
                      data.sales_contact_person.data &&
                      data.sales_contact_person.data.description &&
                      Object.keys(data.sales_contact_person.data.description)
                        .length > 0
                    "
                  >
                    <prismic-rich-text
                      :field="data.sales_contact_person.data.description"
                    ></prismic-rich-text>
                  </div>
                  <div
                    class="contact-person-links flex flex-row flex-wrap mt-auto pt-4"
                  >
                    <div
                      class="contact-person-link-email pr-3"
                      v-if="
                        data.sales_contact_person.data['e-mail'] &&
                        Object.keys(data.sales_contact_person.data['e-mail'])
                          .length > 0
                      "
                    >
                      <a
                        :href="
                          'mailto:' +
                          prismic.asText(
                            data.sales_contact_person.data['e-mail']
                          )
                        "
                        ><IconMail
                      /></a>
                    </div>
                    <div
                      class="contact-person-link-phone pr-3"
                      v-if="
                        data.sales_contact_person.data.phone_number &&
                        Object.keys(
                          data.service_contact_person.data.phone_number
                        ).length > 0
                      "
                    >
                      <a
                        :href="
                          'tel:' +
                          prismic.asText(
                            data.sales_contact_person.data.phone_number
                          )
                        "
                        ><IconPhone
                      /></a>
                    </div>
                    <div
                      class="contact-person-link-chat"
                      v-if="
                        data.sales_contact_person.data.linkedin &&
                        Object.keys(data.sales_contact_person.data.linkedin)
                          .length > 0
                      "
                    >
                      <a
                        :href="
                          linkResolver(data.sales_contact_person.data.linkedin)
                        "
                        ><IconChat
                      /></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              class="bottom-wrapper flex lg:flex-row flex-col lg:justify-between lg:pt-8 pt-6"
            >
              <div
                v-if="data && data.sales_bottom_description"
                class="service-bottom-section"
              >
                <prismic-rich-text
                  :field="data.sales_bottom_description"
                  v-if="data && data.sales_bottom_description"
                />
              </div>
              <div class="contact-form sm:mt-0 mt-4">
                <h2>
                  {{ prismic.asText(data.sales_hubspot_form_title) }}
                </h2>
                <HubspotForm
                  :form="data.sales_form"
                  :index="'embedded-form-sales'"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="esc-button flex flex-row items-center space-between">
          <span v-if="showPopup">esc</span>
          <div
            @click.stop="closePopup"
            class="close-icon flex flex-row items-center justify-center"
          >
            <IconClose />
          </div>
        </div>
        <div class="services-sales-button-wrapper">
          <div
            @click="activeSection = 'services'"
            :class="{ 'active-button-item': activeSection == 'services' }"
          >
            <span class="button-item-text">{{ t("general.services") }}</span>
            <span class="button-item-icon"><IconCog /></span>
          </div>
          <div
            @click="activeSection = 'sales'"
            :class="{ 'active-button-item': activeSection == 'sales' }"
          >
            <span class="button-item-text">{{ t("general.sales") }}</span>
            <span class="button-item-icon"><IconUser /></span>
          </div>
        </div>
      </div>
    </ClientOnly>
  </div>
</template>
<script setup>
import linkResolver from "~/app/prismic/linkResolver";
import { ref, onMounted } from "vue";
import IconUser from "../icons/IconUser.vue";
import IconMail from "../icons/IconMail.vue";
import IconPhone from "../icons/IconPhone.vue";
import IconChat from "../icons/IconChat.vue";
import HubspotForm from "./HubspotForm.vue";
import IconCog from "../icons/IconCog.vue";
import store from "~/store";
import IconClose from "../icons/IconClose.vue";

const props = defineProps(["data"]);

const showPopup = ref(false);
const showSales = ref(false);
const activeSection = ref("sales");
const tooltip = ref(false);

const prismic = usePrismic();
const { t } = useI18n();

watch([showPopup], () => {
  let body = document.querySelector("body");
  let element = document.querySelector("#__layout");
  if (!showPopup.value) {
    if (body) {
      body.setAttribute("class", "");
    }
    if (element) {
      element.setAttribute("class", "");
    }
  } else {
    if (body) {
      body.setAttribute("class", "popup-active overflow-hidden");
    }
  }
});

onMounted(() => {
  let showTooltip = localStorage.getItem("serviceTooltip");
  if (showTooltip != 1) {
    setTimeout(() => {
      hideShowTooltip(true);
      localStorage.setItem("serviceTooltip", 1);
    }, 10000);
  }
  document.onkeydown = function (evt) {
    if (evt.key === "Escape" || evt.key === "Esc" || evt.keyCode === 27) {
        closePopup();
    }
  };
});

function avatarImg(data, src = false) {
  let style = {};
  let returnImg = null;
  let url = null;

  if (data.avatar && Object.keys(data.avatar).length > 0) {
    returnImg = data.avatar;
  }
  if (returnImg != null) {
    if (returnImg["Small"]) {
      style.backgroundImage = "url(" + returnImg["Small"].url + ")";
      url = returnImg["Small"].url;
    } else if (returnImg["SmallAvatar"]) {
      style.backgroundImage = "url(" + returnImg["SmallAvatar"].url + ")";
      url = returnImg["SmallAvatar"].url;
    } else {
      style.backgroundImage = "url(" + returnImg.url + ")";
      url = returnImg.url;
    }
  }
  if (src) {
    return url;
  }
  return style;
}

const hideShowTooltip = (state) => {
  tooltip.value = state;
};

const switchPopup = () => {
  store.state.popupActive = !store.state.popupActive;
  showPopup.value = !showPopup.value;
  let elemnt = document.querySelector("#__layout");
  if (elemnt) {
    elemnt.setAttribute("class", "");
  }

  if (showSales.value) {
    activeSection.value = "sales";
  }
};

const closePopup = () => {
  store.state.popupActive = false;
  showPopup.value = false;
};
</script>

<style lang="scss">
body.popup-active {
  overflow: hidden;
  .contact-icon {
    z-index: 2;
    display: none;
  }
  #hubspot-messages-iframe-container.widget-align-right {
    right: 13px !important;
  }
}
body:not(.popup-active) {
  .esc-button {
    display: none;
  }
  .services-sales-button-wrapper {
    display: none;
  }
  .service-popup-wrapper {
    transition: all 0.7s !important;
  }
}
.service-popup-section {
  .service-tooltip {
    background-color: $orange;
    color: $white;
    right: 0;
    position: fixed;
    bottom: 165px;
    right: 16px;
    z-index: 901;
    max-width: 561px;
    width: calc(100% - 60px);
    padding: 30px 40px 30px 30px;
    font-size: 16px;
    line-height: 1.4;
    font-family: $primary-font;
    font-weight: 300;
    box-shadow: 0px 10px 40px #0000005c;
    @include max-mq(640px) {
      padding: 15px 40px 15px 15px;
    }
    .exit-tooltip {
      position: absolute;
      right: 15px;
      top: 15px;
      z-index: 2;
      svg {
        display: block;
        transition: all 0.4s;
        color: $white;
      }
      &:hover {
        svg {
          color: $dark_grey;
        }
      }
    }
    h5 {
      font-size: 29px;
      line-height: 1;
      margin-bottom: 15px;
      margin-top: 0;
      color: $white;
      font-family: $primary-font;
    }
    &::before {
      content: "";
      position: absolute;
      right: 15px;
      border-style: solid;
      border-color: $orange transparent transparent transparent;
      border-width: 16px;
      bottom: -32px;

      @include max-mq(640px) {
        right: 15px;
      }
    }
  }
  h2,
  h3,
  h6,
  p {
    color: white;
  }
  .close-icon {
    width: 60px;
    height: 60px;
    background-color: $orange;
    color: white;
    border-radius: 50%;
    z-index: 9999;
    text-align: center;
    cursor: pointer;
    //   border: 2px solid $orange;
    box-sizing: border-box;
    transition: all 0.4s;
    background-color: white;
    color: $border_grey;
    z-index: 99999;
    margin-left: 20px;
    &:hover {
      background-color: $orange;
      border: none;
      svg {
        color: $white;
      }
    }
    svg {
      height: 37px;
      width: 37px;
    }
  }
  .services-content-wrapper {
    display: none;
    transition: all 0.4s;
    opacity: 0;
    &.active-content {
      display: block;
      opacity: 1;
    }
  }
  .bg-dark_turqoise {
    .submitted-message {
      color: $white;
    }
  }
  .addition-contact-link {
    a {
      font-size: 16px !important;
    }
  }
  .bg-turqoise_light {
    color: $hamburger_bg;
    .submitted-message {
      color: $hamburger_bg;
    }
    input[type="file"] {
      color: $hamburger_bg !important;
    }
    h2,
    h3,
    h6,
    p {
      color: $hamburger_bg;
    }
    .service-popup-wrapper-inner .top-wrapper {
      .contact-person {
        max-width: 512px;
        width: 100%;
        @include max-mq(1300px) {
          max-width: 100%;
        }

        &-desc {
          > div {
            p {
              color: $hamburger_bg;
            }
          }
        }
        &-links {
          a {
            svg {
              color: $hamburger_bg;
            }
          }
        }
        .contact-person-details {
          .contact-personal {
            border-top: 1px solid rgba($hamburger_bg, 0.3);
          }
        }
      }
    }
    .esc-button {
      span {
        color: $hamburger_bg;
      }
    }
    .services-sales-button-wrapper {
      > div:not(.active-button-item) {
        color: $hamburger_bg;
        .button-item-text {
          color: $hamburger_bg;
        }
        .button-item-icon {
          color: $hamburger_bg;
          border-color: $hamburger_bg;
          svg {
            color: $hamburger_bg;
          }
        }
      }
    }
    .addition-contact-link {
      color: $hamburger_bg;

      a {
        color: $hamburger_bg;
        &:hover {
          color: $orange;
        }
      }
    }
  }
  .esc-button {
    position: fixed;
    top: 30px;
    right: 30px;
    span {
      font-size: 14px;
      color: $white;
      opacity: 0.5;
    }
    @include max-mq($sm) {
      span {
        display: none;
      }
    }
  }
  .services-sales-button-wrapper {
    position: fixed;
    bottom: 85px;
    right: 30px;
    > div {
      opacity: 0.5;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      margin-top: 30px;
      @include max-mq(1200px) {
        margin-top: 15px;
      }
    }
    .active-button-item {
      opacity: 1;
      .button-item-icon {
        background-color: $orange;
        border: 2px solid $orange;
        svg {
          color: white;
        }
      }
      .button-item-text {
        color: $orange;
      }
    }
    .button-item-text {
      font-size: 14px;
      transition: all 0.4s;
      display: inline-block;
      color: $white;
      @include max-mq(1200px) {
        display: none;
      }
    }
    .button-item-icon {
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 60px;
      color: white;
      // background-color: white;
      border: 2px solid $border_grey;
      border-radius: 50%;
      z-index: 9999;
      text-align: center;
      cursor: pointer;
      box-sizing: border-box;
      transition: all 0.4s;
      margin-left: 20px;
      @include max-mq(1200px) {
        margin-left: 0;
      }
      svg {
        transition: all 0.4s;
        height: 37px;
        width: 37px;
        color: $border_grey;
      }
    }
  }
}

.contact-icon {
  position: fixed;
  //   bottom: 30px;
  //   right: 30px;
  bottom: 85px;
  right: 16px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  background-color: $orange;
  color: white;
  border-radius: 50%;
  z-index: 9999;
  text-align: center;
  cursor: pointer;
  border: 2px solid $orange;
  box-sizing: border-box;
  transition: all 0.4s;
  &:hover {
    background-color: white;
    border: 2px solid $border_grey;
    svg {
      color: $border_grey;
    }
  }
  svg {
    height: 37px;
    width: 37px;
  }
}
.open {
  z-index: 99999;
}
.closeIcon {
  background-color: white;
  color: $border_grey;
  z-index: 99999;

  &:hover {
    background-color: $orange;
    border: none;
    svg {
      color: $white;
    }
  }
}
.contentIconHide {
  display: none;
}
.service-popup-wrapper {
  width: 100%;
  height: 100vh;
  //   background-color: $dark_turqoise;
  position: fixed;
  top: 0;
  left: 100%;
  //   overflow-x: hidden;
  //   overflow-y: scroll;
  overflow: auto;
  z-index: 9999;
  transition: all 0.7s;
  padding: 200px 0;
  @include min-mq(1300px) {
    //  overflow-x: hidden;
    //  overflow-y: hidden;
    padding: 100px 0;
  }
  @include max-mq(1024px) {
    padding: 50px 0;
  }
  &.active {
    left: 0;
    transition-delay: 0s;
    transition: all 0.3s;
  }
  &-inner {
    .top-wrapper {
      flex-direction: column;

      @include min-mq(1300px) {
        flex-direction: row;
        justify-content: space-between;
      }
      .service-top-desc {
        max-width: 572px;
        width: 100%;
        @include max-mq(1300px) {
          max-width: 100%;
        }
        h6 {
          color: $orange !important;
          text-transform: uppercase;
          font-weight: lighter;
        }
        p {
          opacity: 0.5;
        }
      }

      .avatar-holder {
        width: 240px;
        height: 234px;
      }
      .contact-person-avatar {
        .avatar-holder {
          display: none;
        }
        img {
          max-width: 240px;
        }
      }
      .contact-person {
        max-width: 512px;
        width: 100%;
        @include max-mq(1300px) {
          max-width: 100%;
        }

        &-desc {
          > div {
            p {
              color: white;
            }
          }
        }
        &-links {
          a {
            svg {
              width: 20px;
              height: 27px;
              color: white;
            }
            path {
              transition: all 0.4s;
            }
            &:hover {
              color: $orange;
              path {
                color: $orange;
              }
            }
          }
        }
        .contact-person-details {
          .contact-personal {
            border-top: 1px solid rgba(white, 0.3);
            h6 {
              margin-bottom: 0;
            }
          }
        }
      }
    }
    .bottom-wrapper {
      @include max-mq(1300px) {
        flex-direction: row;
        flex-wrap: wrap;
      }
      .contact-form {
        max-width: 512px;
        width: 100%;
        @include max-mq(1300px) {
          max-width: 100%;
          margin-top: 30px;
        }
      }
      .service-bottom-section {
        max-width: 572px;
        width: 100%;
        @include max-mq(1300px) {
          max-width: 100% !important;
        }
        > div {
          p {
            margin-bottom: 10px;
          }
        }
        p {
          font-size: 14px;
          opacity: 0.5;
        }
      }
    }
  }
}
</style>
