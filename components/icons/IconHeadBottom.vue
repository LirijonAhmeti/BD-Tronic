<template>
  <svg
    width="800px"
    height="800px"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    v-bind="data"
  >
    <path
      d="M17 9.5L12 14.5L7 9.5"
      stroke="#363853"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
<script>
export default {
  props: ["data"],
};
</script>
<style lang="scss"></style>
