<template>
  <section
    :id="'section-' + index"
    class="contact-person-section"
    :class="{
      'bg-white': slice.primary.color_scheme == 'White',
      'bg-grey_light_six': slice.primary.color_scheme == 'Grey',
    }"
  >
    <div
      v-if="slice && slice.primary"
      class="container lg:pb-7_5 lg:pt-7_5 sm:pt-5 sm:pb-5 pt-4 pb-4 contact-person-section-wrapper flex md:flex-row flex-col justify-center"
    >
      <div
        v-if="
          slice.primary.person.data &&
          slice.primary.person.data.avatar &&
          slice.primary.person.data.avatar.url
        "
        class="md:w-1/2 w-full bg-dark_turqoise avatar-holder bg-cover bg-center bg-no-repeat"
      >
        <img
          :alt="slice.primary.person.data.avatar.alt"
          :height="
            slice.primary.person.data.avatar.dimensions &&
            slice.primary.person.data.avatar.dimensions.height
              ? slice.primary.person.data.avatar.dimensions.height
              : null
          "
          :width="
            slice.primary.person.data.avatar.dimensions &&
            slice.primary.person.data.avatar.dimensions.width
              ? slice.primary.person.data.avatar.dimensions.width
              : null
          "
          :src="
            avatarImg(slice.primary.person.data, true) +
            '&blur=400&px=16&auto=format'
          "
          class="lazyload"
          :srcset="avatarImg(slice.primary.person.data, true)"
          :title="
            slice.primary.person.data && slice.primary.person.data.name
              ? prismic.asText(slice.primary.person.data.name)
              : null
          "
        />
      </div>
      <div
        v-if="
          slice.primary && slice.primary.person && slice.primary.person.data
        "
        class="contact-person-details bg-dark_turqoise sm:p-6 p-4 md:w-1/2 w-full"
      >
        <div
          class="container-person-details-inner flex flex-col flex-wrap h-full w-full"
        >
          <div class="contact-intro">
            <h6
              v-if="
                slice.primary &&
                slice.primary.contact_person_tagline &&
                prismic.asText(slice.primary.contact_person_tagline) != ''
              "
              class="tagline text0white"
            >
              {{ prismic.asText(slice.primary.contact_person_tagline) }}
            </h6>
            <PrismicRichText
              v-if="
                slice.primary &&
                slice.primary.contact_person_description &&
                prismic.asText(slice.primary.contact_person_description) != ''
              "
              :field="slice.primary.contact_person_description"
            />
          </div>
          <div class="contact-personal pt-4 mt-6">
            <PrismicRichText
              class="name"
              :field="slice.primary.person.data.name"
              v-if="
                slice.primary.person.data &&
                slice.primary.person.data.name &&
                prismic.asText(slice.primary.person.data.name) != ''
              "
            />
            <div
              class="addition-contact-link"
              v-if="
                slice.primary.person.data['e-mail'] &&
                Object.keys(slice.primary.person.data['e-mail']).length > 0
              "
            >
              {{ t("contact.email") }}
              <a
                :href="
                  'mailto:' +
                  prismic.asText(slice.primary.person.data['e-mail'])
                "
                target="_blank"
                >{{ prismic.asText(slice.primary.person.data["e-mail"]) }}</a
              >
            </div>
            <div
              class="addition-contact-link"
              v-if="
                slice.primary.person.data.phone_number &&
                Object.keys(slice.primary.person.data.phone_number).length > 0
              "
            >
              {{ t("contact.tel") }}
              <a
                :href="
                  'tel:' +
                  prismic.asText(slice.primary.person.data.phone_number)
                "
                target="_blank"
                >{{ prismic.asText(slice.primary.person.data.phone_number) }}</a
              >
            </div>
            <PrismicRichText
              class="desc"
              :field="slice.primary.person.data.description"
              v-if="
                slice.primary.person.data &&
                slice.primary.person.data.description &&
                prismic.asText(slice.primary.person.data.description) != ''
              "
            />
          </div>
          <div
            class="contact-person-links flex flex-row flex-wrap w-full sm:pt-7 pt-4"
          >
            <div
              class="contact-person-link-email pr-3"
              v-if="
                slice.primary.person.data['e-mail'] &&
                Object.keys(slice.primary.person.data['e-mail']).length > 0
              "
            >
              <a
                :href="
                  'mailto:' +
                  prismic.asText(slice.primary.person.data['e-mail'])
                "
                target="_blank"
                ><IconMail :data="{ width: '20px', color: '#fff' }"
              /></a>
            </div>
            <div
              class="contact-person-link-phone pr-3"
              v-if="
                slice.primary.person.data.phone_number &&
                Object.keys(slice.primary.person.data.phone_number).length > 0
              "
            >
              <a
                :href="
                  'tel:' +
                  prismic.asText(slice.primary.person.data.phone_number)
                "
                target="_blank"
                ><IconPhone :data="{ width: '20px', color: '#fff' }"
              /></a>
            </div>
            <div
              class="contact-person-link-chat"
              v-if="
                slice.primary.person.data.linkedin &&
                Object.keys(slice.primary.person.data.linkedin).length > 0
              "
            >
              <a
                :href="linkResolver(slice.primary.person.data.linkedin)"
                target="_blank"
                v-if="
                  slice.primary.person.data.linkedin.id ||
                  slice.primary.person.data.linkedin.url
                "
                ><IconChat :data="{ width: '20px', color: '#fff' }"
              /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import linkResolver from '~/app/prismic/linkResolver';
import IconMail from '../icons/IconMail.vue';
import IconPhone from '../icons/IconPhone.vue';
import IconChat from '../icons/IconChat.vue'
defineProps(["slice", "index"]);
const prismic = usePrismic();
const { t } = useI18n();
function avatarImg(data, src = false) {
  let style = {};
  let returnImg = null;
  let url = null;

  if (data.avatar && Object.keys(data.avatar).length > 0) {
    returnImg = data.avatar;
  }
  if (returnImg != null) {
    if (returnImg["Big"]) {
      style.backgroundImage = "url(" + returnImg["Big"].url + ")";
      url = returnImg["Big"].url;
    } else if (returnImg["BigAvatar"]) {
      style.backgroundImage = "url(" + returnImg["BigAvatar"].url + ")";
      url = returnImg["BigAvatar"].url;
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
.contact-person-section {
  .contact-person-section-wrapper {
    h2,
    h6,
    p {
      color: white;
    }
    .tagline {
      color: $orange !important;
    }
    p {
      margin-bottom: 1em;
      &:last-child {
        margin-bottom: 0;
      }
    }
    .avatar-holder {
      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }
    .contact-person-links {
      a {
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
</style>
