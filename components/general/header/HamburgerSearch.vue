<template>
  <div
    class="hamburger-search-main-wrapper bg-grey_light_secondary"
    :class="{
      'active-search': activeSearch,
    }"
  >
    <div class="hamburger-search-main-inner flex flex-wrap flex-col">
      <div class="hamburger-search-wrapper w-full">
        <h3 class="hamburger-search-title">{{ $t("header.help_title") }}</h3>
        <div class="search-hamburger-wrapper">
          <Search @searching="catchSearchEmit" />
        </div>
      </div>

      <div
        v-if="!searching"
        class="hamburger-contact-person flex flex-wrap flex-row justify-between w-full mt-auto"
      >
        <div
          class="contact-person-desc-main style-text"
          v-if="
            menuContent.hamburger_contact_person_description &&
            menuContent.hamburger_contact_person_description.length > 0
          "
        >
          <prismic-rich-text
            :field="menuContent.hamburger_contact_person_description"
            v-if="
              menuContent.hamburger_contact_person_description &&
              menuContent.hamburger_contact_person_description.length > 0
            "
          ></prismic-rich-text>
        </div>

        <ContactPerson
          v-if="!searching"
          :person="menuContent.hamburger_contact_person"
          :imageSize="'small'"
        />
      </div>
    </div>
  </div>
</template>
<script setup>
import ContactPerson from "~/components/general/ContactPerson.vue";
import Search from "~/components/general/Search.vue";

defineProps(["general", "menuContent", "activeSearch"]);

const searching = ref(false);

const catchSearchEmit = (payload) => {
  searching.value = payload;
};
</script>
<style lang="scss">
.hamburger-search-main-wrapper {
  width: calc(100% - 560px);
  height: 100%;
  padding: 150px 45px;
  overflow: auto;
  @include max-mq(1200px) {
    padding: 45px;
    width: calc(100% - 450px);
  }
  @include max-mq(1024px) {
    padding: 30px;
  }
  @include max-mq(991px) {
    //  padding: 45px;
    width: calc(100% - 320px);
  }
  @include max-mq(700px) {
    width: 100%;
    left: 100%;
    opacity: 1;
    transition: all 0.4s;
    height: calc(100% - 65px);
    position: absolute;
    top: 65px;
    z-index: -1;
    &.active-search {
      left: 0;
      z-index: 10;
    }
  }
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: $black !important;
  }
  .hamburger-search-title {
    font-size: 40px;
    margin-bottom: 90px;
    @include max-mq(1200px) {
      margin-bottom: 45px;
    }
    @include max-mq(991px) {
      font-size: 30px;
    }
  }
  .hamburger-search-main-inner {
    max-width: 1110px;
    width: 100%;
    margin: auto;
    .avatar-holder {
      height: 240px !important;
      background-position-x: left;
    }
  }
  .contact-person-desc-main {
    max-width: 510px;
    width: 100%;
    padding-right: 20px;
    @include max-mq(1700px) {
      max-width: 430px;
    }
    @include max-mq(1600px) {
      max-width: 100%;
    }
    h2 {
      @include max-mq(991px) {
        font-size: 30px;
      }
    }
  }
  .contact-person {
    max-width: 520px;
    width: 100%;
    display: flex;
    justify-content: space-between;
    @include max-mq(1600px) {
      max-width: 100%;
      padding-top: 30px;
    }
    @include max-mq(1024px) {
      max-width: 100%;
      flex-wrap: wrap;
      > div {
        height: auto !important;
      }
    }
    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      font-size: 18px;
      color: $dark_grey_third !important;
      line-height: 1.2;
      margin-bottom: 10px;
    }

    &-description {
      padding-left: 20px;
      display: flex;
      width: 100%;
      height: 100%;
      flex-wrap: wrap;
      flex-direction: column;
      @include max-mq(1024px) {
        padding-left: 0;
        padding-top: 20px;
      }
      > div {
        width: 100%;
      }
    }
    &-links {
      padding-top: 20px;
      margin-top: auto;
    }
  }
  .main-search-wrapper {
    .container {
      padding: 0;
    }
    .ais-Hits ol li {
      width: 100%;
    }
  }
}
</style>
