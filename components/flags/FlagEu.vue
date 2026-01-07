<template >
  <svg
    v-bind="data"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 810 540"
  >
    <defs>
      <g id="d-eu">
        <g id="b-eu">
          <path id="a-eu" d="M0 0v1h.5z" transform="rotate(18 3.157 -.5)" />
          <use xlink:href="#a-eu" transform="scale(-1 1)" />
        </g>
        <g id="c-eu">
          <use xlink:href="#b-eu" transform="rotate(72)" />
          <use xlink:href="#b-eu" transform="rotate(144)" />
        </g>
        <use xlink:href="#c-eu" transform="scale(-1 1)" />
      </g>
    </defs>
    <path fill="#039" d="M0 0h810v540H0z" />
    <g fill="#fc0" transform="matrix(30 0 0 30 405 270)">
      <use xlink:href="#d-eu" y="-6" />
      <use xlink:href="#d-eu" y="6" />
      <g id="e">
        <use xlink:href="#d-eu" x="-6" />
        <use xlink:href="#d-eu" transform="rotate(-144 -2.344 -2.11)" />
        <use xlink:href="#d-eu" transform="rotate(144 -2.11 -2.344)" />
        <use xlink:href="#d-eu" transform="rotate(72 -4.663 -2.076)" />
        <use xlink:href="#d-eu" transform="rotate(72 -5.076 .534)" />
      </g>
      <use xlink:href="#e" transform="scale(-1 1)" />
    </g>
  </svg>
</template>
<script>
export default {
  props: ["data"],
};
</script>