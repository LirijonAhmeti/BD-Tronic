<script setup>
import initialPage from "~/app/develop/pages/child";
import HeaderPrismic from "~/components/general/HeaderPrismic.vue";
import HeroSection from "~/components/general/HeroSection.vue";
import SlicesBlock from "~/components/SlicesBlock.vue";
import FooterPrismic from "~/components/general/FooterPrismic.vue";
import Error from "~/components/general/Error.vue";

const { locale } = useI18n();
const route = useRoute();

const { data } = await useAsyncData(
  `${locale.value}/${route.params.parent}/${route.params.child}`,
  () => initialPage(locale.value, route.params.parent, route.params.child)
);

if (data.value) {
  useHead({
    title: data.value.title,
    meta: data.value.metaData,
    link: data.value.metaLink,
    htmlAttrs: {
      lang: data.value.lang.substring(0, 2),
    },
  });
}
</script>

<template>
  <div v-if="data">
    <HeaderPrismic
      :logo="data.logo"
      :menuContent="data.menuContent"
      :altLangs="data.altLangs"
      :lang="data.lang"
      :general="data.general"
    />

    <HeroSection
      v-if="
        data.result &&
        (data.result.type === 'posts' ||
          data.result.type === 'event' ||
          data.result.type === 'base')
      "
      :data="data.result"
    />

    <SlicesBlock
      :slices="data.slices"
      :data="data.result"
      :general="data.general"
    />

    <FooterPrismic :menuContent="data.menuContent" :general="data.general" />
  </div>
  <div v-else>
    <Error />
  </div>
</template>
