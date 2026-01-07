<template v-if="videoId">
  <div v-bind="data" class="video-yt-wrapper" v-if="videoId != false && !image">
    <iframe
      type="text/html"
      width="720"
      height="405"
      :src="`https://www.youtube.com/embed/${videoId}?rel=0`"
      frameborder="0"
      allow="accelerometer; encrypted-media; gyroscope;"
      allowfullscreen
      loading="lazy"
    >
    </iframe>
  </div>
  <div v-else>
    <img :src="`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`" />
  </div>
</template>
<script setup>
import { onMounted } from "vue";

const props = defineProps(["url", "data", "image"]);
const videoId = ref(false);

const parseQueryString = (query) => {
  if (query && query.indexOf("youtube") > -1 && query.indexOf("?") > -1) {
    let vars = query.split("?");
    vars = vars[1].split("&");
    let query_string = {};
    for (let i = 0; i < vars.length; i++) {
      let pair = vars[i].split("=");
      let key = decodeURIComponent(pair[0]);
      let value = decodeURIComponent(pair[1]);
      if (typeof query_string[key] === "undefined") {
        query_string[key] = decodeURIComponent(value);
      } else if (typeof query_string[key] === "string") {
        let arr = [query_string[key], decodeURIComponent(value)];
        query_string[key] = arr;
      } else {
        query_string[key].push(decodeURIComponent(value));
      }
    }
    return query_string;
  }
  console.log("YouTube URL not valid");
  return null;
};

const getVideoId = () => {
  let urlParams = parseQueryString(props.url);
  if (urlParams && urlParams.v) {
    videoId.value = urlParams.v;
  } else {
    console.log("YouTube URL not valid");
  }
};

onMounted(() => {
  getVideoId();
});
</script>

<style lang="scss">
.video-yt-wrapper {
  position: relative;
  padding-top: 56.25%;
  width: 100%;
  display: block;
  iframe {
    position: absolute;
    left: 0;
    top: 0;
    width: 100% !important;
    height: 100% !important;
  }
}
</style>
