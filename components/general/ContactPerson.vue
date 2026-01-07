<template>
  <div class="contact-person" v-if="person && person.data">
    <div
      class="contact-person-avatar"
      v-if="
        !hideAvatar &&
        person &&
        person.data.avatar &&
        Object.keys(person.data.avatar).length > 0
      "
    >
      <img
        class="avatar-holder bg-cover bg-center lazyload"
        :src="
          person.data.avatar.Small && person.data.avatar.Small.url
            ? person.data.avatar.Small.url
            : imageSize == 'small' &&
                person.data.avatar.SmallAvatar &&
                person.data.avatar.SmallAvatar.url
              ? person.data.avatar.SmallAvatar.url
              : person.data.avatar.url
        "
      />
    </div>
    <div class="contact-person-description">
      <div
        class="contact-person-name"
        v-if="
          person.data &&
          person.data.name &&
          Object.keys(person.data.name).length > 0
        "
      >
        <PrismicRichText :field="person.data.name" />
      </div>
      <div
        class="contact-person-desc style-text"
        v-if="
          !hideDescription &&
          person.data &&
          person.data.description &&
          Object.keys(person.data.description).length > 0
        "
      >
        <PrismicRichText :field="person.data.description" />
      </div>
      <div
        class="contact-person-links flex flex-row flex-wrap"
        v-if="!hideLinks"
      >
        <div
          class="contact-person-link-email"
          v-if="
            person.data['e-mail'] &&
            Object.keys(person.data['e-mail']).length > 0
          "
        >
          <a
            :href="'mailto:' + prismic.asText(person.data['e-mail'])"
            target="_blank"
            ><IconMail
          /></a>
        </div>
        <div
          class="contact-person-link-phone"
          v-if="
            person.data.phone_number &&
            Object.keys(person.data.phone_number).length > 0
          "
        >
          <a
            :href="'tel:' + prismic.asText(person.data.phone_number)"
            target="_blank"
            ><IconPhone
          /></a>
        </div>
        <div
          class="contact-person-link-chat"
          v-if="
            person.data.linkedin && Object.keys(person.data.linkedin).length > 0
          "
        >
          <a :href="linkResolver(person.data.linkedin)" target="_blank"
            ><IconChat
          /></a>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import linkResolver from "~/app/prismic/linkResolver";
import IconChat from "../icons/IconChat.vue";
import IconPhone from "../icons/IconPhone.vue";
import IconMail from "../icons/IconMail.vue";

defineProps<{
  person?: {
    data: {
      "e-mail"?: any;
      phone_number?: any;
      linkedin?: any;
      description?: any;
      name?: any;
      avatar?: {
        url: any;
        SmallAvatar: any;
        Small: {
          url: any;
        };
      };
    };
    type: Object;
  };
  hideDescription?: { type: Boolean; default: false };
  hideLinks?: { type: Boolean; default: false };
  hideAvatar?: { type: Boolean; default: false };
  imageSize?: any;
}>();
const prismic = usePrismic();
</script>
<style lang="scss" scoped>
.contact-person {
  .avatar-holder {
    width: 320px !important;
    height: 200px;
  }
  .contact-person {
    &-description {
      @include max-mq($lg) {
        padding-left: 0;
        margin-top: 20px;
      }
    }
    &-name {
      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        margin-bottom: 10px;
      }
    }
    &-links {
      > div {
        padding-right: 10px;
      }
      a {
        width: 70px;
        height: 45px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.4s;
        background-color: $white;
        color: $grey;
        &:hover {
          color: $white;
          background-color: $turqoise;
        }
        svg {
          display: block;
          width: 20px;
          height: 20px;
        }
      }
    }
  }
}
</style>
