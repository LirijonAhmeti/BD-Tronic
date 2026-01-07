<template comments>
  <section
    class="simple-text lg:pt-7_5 lg:pb-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4"
    :class="{
      'bg-grey_light_six': slice.primary.color_scheme == 'Grey',
      'bg-white': slice.primary.color_scheme == 'White',
      'bg-dark_turqoise text-white': slice.primary.color_scheme == 'BDT Petrol',
    }"
    :id="'section-' + index"
  >
    <div
      class="container flex lg:flex-row flex-col lg:justify-start justify-between md:items-start items-baseline"
      :class="{ 'no-contact-person': !slice.primary.contact_person.data }"
    >
      <div
        class="contact-person lg:pr-4 mr-0 xl:mr-9"
        v-if="slice.primary.contact_person && slice.primary.contact_person.data"
        :class="{
          'mt-tiny2': prismic.asText(slice.primary.body_title) != '',
        }"
      >
        <div
          class="contact-person-desc"
          v-if="
            slice.primary.contact_person_description &&
            Object.keys(slice.primary.contact_person_description).length > 0 &&
            prismic.asText(slice.primary.contact_person_description) != ''
          "
        >
          <PrismicRichText :field="slice.primary.contact_person_description" />
        </div>
        <div class="avatar" v-if="slice.primary.contact_person.data.avatar">
          <img
            :alt="slice.primary.contact_person.data.avatar.alt"
            :src="
              avatarImg(slice.primary.contact_person.data, true) +
              '&blur=400&px=16&auto=format'
            "
            class="lazyload"
            :srcset="avatarImg(slice.primary.contact_person.data, true)"
            :title="
              slice.primary.contact_person.data &&
              slice.primary.contact_person.data.name
                ? prismic.asText(slice.primary.contact_person.data.name)
                : null
            "
            :height="
              slice.primary.contact_person.data.avatar.dimensions &&
              slice.primary.contact_person.data.avatar.dimensions.height
                ? slice.primary.contact_person.data.avatar.dimensions.height
                : null
            "
            :width="
              slice.primary.contact_person.data.avatar.dimensions &&
              slice.primary.contact_person.data.avatar.dimensions.width
                ? slice.primary.contact_person.data.avatar.dimensions.width
                : null
            "
          />
        </div>
        <h6
          class="mb-0"
          v-if="
            slice.primary.contact_person.data.name &&
            prismic.asText(slice.primary.contact_person.data.name) != ''
          "
        >
          {{ prismic.asText(slice.primary.contact_person.data.name) }}
        </h6>
        <div
          class="addition-contact-link"
          v-if="
            slice.primary.contact_person.data['e-mail'] &&
            Object.keys(slice.primary.contact_person.data['e-mail']).length > 0
          "
        >
          {{ $t("contact.email") }}
          <a
            :href="
              'mailto:' +
              prismic.asText(slice.primary.contact_person.data['e-mail'])
            "
            target="_blank"
            >{{
              prismic.asText(slice.primary.contact_person.data["e-mail"])
            }}</a
          >
        </div>
        <div
          class="addition-contact-link pb-1"
          v-if="
            slice.primary.contact_person.data.phone_number &&
            Object.keys(slice.primary.contact_person.data.phone_number).length >
              0
          "
        >
          {{ $t("contact.tel") }}
          <a
            :href="
              'tel:' +
              prismic.asText(slice.primary.contact_person.data.phone_number)
            "
            target="_blank"
            >{{
              prismic.asText(slice.primary.contact_person.data.phone_number)
            }}</a
          >
        </div>
        <div
          class="img-desc"
          v-if="
            slice.primary.contact_person.data.description &&
            prismic.asText(slice.primary.contact_person.data.description) != ''
          "
        >
          <PrismicRichText
            class="img-desc-p"
            :field="slice.primary.contact_person.data.description"
          />
        </div>
        <div class="contact-person-links flex flex-row flex-wrap">
          <div
            class="contact-person-link-email"
            v-if="
              slice.primary.contact_person.data['e-mail'] &&
              Object.keys(slice.primary.contact_person.data['e-mail']).length >
                0
            "
          >
            <a
              :href="
                'mailto:' +
                prismic.asText(slice.primary.contact_person.data['e-mail'])
              "
              target="_blank"
              ><IconMail :width="20" :height="20"
            /></a>
          </div>
          <div
            class="contact-person-link-phone"
            v-if="
              slice.primary.contact_person.data.phone_number &&
              Object.keys(slice.primary.contact_person.data.phone_number)
                .length > 0
            "
          >
            <a
              :href="
                'tel:' +
                prismic.asText(slice.primary.contact_person.data.phone_number)
              "
              target="_blank"
              ><IconPhone :width="20" :height="20"
            /></a>
          </div>
          <div
            class="contact-person-link-chat"
            v-if="
              slice.primary.contact_person.data.linkedin &&
              Object.keys(slice.primary.contact_person.data.linkedin).length > 0
            "
          >
            <a
              :href="linkResolver(slice.primary.contact_person.data.linkedin)"
              target="_blank"
              v-if="
                slice.primary.contact_person.data.linkedin.id ||
                slice.primary.contact_person.data.linkedin.url
              "
              ><IconChat :width="20" :height="20"
            /></a>
          </div>
        </div>
      </div>
      <div class="text-content lg:pl-4 lg:mt-0 mt-4">
        <div
          class="text-content-item style-text"
          :class="{
            'headline-text-turqoise':
              slice.primary.headline_color == 'BDT Petrol',
            'headline-text-dark_turqoise':
              slice.primary.headline_color == 'BDT Petrol dark',
            'headline-text-orange': slice.primary.headline_color == 'Signalrot',
            'headline-text-yellow':
              slice.primary.headline_color == 'Sonnengelb',
          }"
        >
          <h2 v-if="prismic.asText(slice.primary.body_title) != ''">
            {{ prismic.asText(slice.primary.body_title) }}
          </h2>
          <PrismicRichText
            :field="slice.primary.body_text"
            v-if="prismic.asText(slice.primary.body_text) != ''"
          />
          <div
            class="rich-text-link mt-3"
            v-if="
              slice.primary.button_text &&
              slice.primary.button_text != '' &&
              (slice.primary.button_link.id || slice.primary.button_link.url)
            "
          >
            <prismic-link :field="slice.primary.button_link">
              {{ slice.primary.button_text }}
            </prismic-link>
          </div>
          <HubspotForm :form="slice.primary.form" :index="index" />
        </div>
      </div>
    </div>
    <!-- Contact person description -->
  </section>
</template>

<script setup>
import IconChat from "../icons/IconChat.vue";
import IconMail from "../icons/IconMail.vue";
import IconPhone from "../icons/IconPhone.vue";
import linkResolver from "~/app/prismic/linkResolver";
import HubspotForm from "../general/HubspotForm.vue";

defineProps(["slice", "index"]);
const prismic = usePrismic();
function avatarImg(data, src = false) {
  let style = {};
  let returnImg = null;
  let url = null;

  if (data.avatar && Object.keys(data.avatar).length > 0) {
    returnImg = data.avatar;
  }
  if (returnImg != null) {
    if (returnImg["SmallAvatar"]) {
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
</script>
<style lang="scss">
.simple-text {
  $colors: (
    "turqoise": $turqoise,
    "orange": $orange,
    "yellow": $yellow,
    "dark_turqoise": $dark_turqoise,
  );

  @each $name, $color in $colors {
    .headline-text-#{$name} {
      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        color: $color;
      }
      form.hs-form {
        .hs-form-booleancheckbox-display {
          input:checked + span:before {
            // border-color: $color;
            // background-color: $color;
          }
          > span:before {
            // border-color: $color;
          }
        }
      }
    }
  }
  form.hs-form {
    margin-bottom: 20px;
    margin-top: 20px;
  }
  &.bg-dark_turqoise {
    .submitted-message {
      color: $white;
    }
    .contact-person-desc {
      color: $white;
      p {
        color: $white;
      }
      h6 {
        color: $white;
      }
    }
    .style-text {
      color: $white;
      p {
        color: $white;
      }
      h1,
      h2,
      h3,
      h4,
      h5,
      h6 {
        color: $white;
      }
      @each $name, $color in $colors {
        &.headline-text-#{$name} {
          h1,
          h2,
          h3,
          h4,
          h5,
          h6 {
            color: $color;
          }
          form.hs-form {
            .hs-form-booleancheckbox-display {
              input:checked + span:before {
                //  border-color: $color;
                //  background-color: $color;
              }
              > span:before {
                //  border-color: $color;
              }
            }
          }
        }
      }
    }
    .container {
      .img-desc-p {
        p {
          color: $white !important;
        }
      }
      .contact-person {
        h6 {
          color: $white;
        }
      }
    }
  }
  &:not(.bg-dark_turqoise) {
    form.hs-form {
      label,
      legend,
      input[type="file"] {
        color: $dark_grey_third !important;
        span {
          color: $dark_grey_third !important;
        }
      }
      .inputs-list p {
        color: $dark_grey_third !important;
      }
      .hs-form-booleancheckbox-display {
        input:checked + span:after {
          opacity: 1 !important;
        }
        > span {
          &:before {
            border: 1px solid $dark_grey_third;
          }
        }
      }
      .hs-richtext p {
        color: $dark_grey_third !important;
      }
    }
  }
  &.bg-grey_light_six {
    .hs-form {
      input[type="text"],
      input[type="email"],
      input[type="url"],
      input[type="password"],
      input[type="search"],
      input[type="number"],
      input[type="tel"],
      input[type="range"],
      input[type="date"],
      input[type="month"],
      input[type="week"],
      input[type="time"],
      input[type="datetime"],
      input[type="datetime-local"],
      input[type="color"],
      textarea {
        background-color: $white;
      }
    }
    .rich-text-link {
      a {
        @extend .white;
      }
    }
    .contact-person-links {
      margin: 0 -5px;
      > div {
        padding: 5px;
      }
      a {
        background-color: $white;
      }
    }
  }
  .rich-text-link {
    text-align: center;
    a {
      @extend .link-button;
      @extend .link-dark;
    }
  }
  .contact-person-desc {
    //  margin-bottom: 15px;
    font-size: 14px;
    color: #999ea2;
    p {
      font-size: 14px;
      color: #999ea2;
      &:last-child {
        margin-bottom: 20px;
      }
    }
    h6 {
      font-size: 18px;
      color: #46484d;
      margin-top: 0;
      margin-bottom: 15px;
    }
  }
  .addition-contact-link {
    color: #46484d;
    a {
      color: #46484d;
      &:hover {
        color: $orange;
      }
    }
  }
  .contact-person-links {
    margin: 0 -5px;
    > div {
      padding: 5px;
    }
    a {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 70px;
      height: 45px;
      transition: all 0.4s;
      background-color: $button_grey;
      color: $grey;
      path {
        transition: all 0.4s;
      }
      &:hover {
        background-color: $turqoise;
        color: $white;
      }
    }
  }
  div[data-oembed] {
    position: relative;
    width: 100%;
    display: block;
    padding-top: 56.25%;
    margin: 25px 0;
    iframe {
      position: absolute;
      top: 0;
      left: 0;
      width: 100% !important;
      height: 100% !important;
    }
  }
  .container {
    &.no-contact-person {
      .text-content {
        max-width: 100%;
        padding-left: 0;
      }
    }
    .img-desc {
      margin-bottom: 20px;
    }
    .img-desc-p {
      p {
        color: $grey !important;
      }
    }
    .contact-person {
      max-width: 300px;
      width: 100%;
      .avatar {
        padding: 0 0 43px;
        @include max-mq(1024px) {
          padding: 37px 0 43px;
        }

        @include max-mq($sm) {
          padding: 25px 0;
        }
        img {
          display: block;
          //  height: 200px;
        }
      }
      h6 {
        color: $dark_grey_third;
        font-size: 18px;
        font-weight: bold;
      }
    }
    .addition-contact-link {
      color: $dark_grey_third;
      a {
        color: $dark_grey_third;
        &:hover {
          color: $orange;
        }
      }
    }
    .text-content {
      max-width: 695px;
      &-item:not(:last-child) {
        margin-bottom: 25px;
      }
    }
  }
}
</style>
