<template >
  <svg
    v-bind="data"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    viewBox="0 0 7410 3900"
  >
    <path fill="#b22234" d="M0 0h7410v3900H0z" />
    <path
      d="M0 450h7410m0 600H0m0 600h7410m0 600H0m0 600h7410m0 600H0"
      stroke="#fff"
      stroke-width="300"
    />
    <path fill="#3c3b6e" d="M0 0h2964v2100H0z" />
    <g fill="#fff">
      <g id="d-us">
        <g id="c-us">
          <g id="e-us">
            <g id="b-us">
              <path
                id="a-us"
                d="M247 90l70.534 217.082-184.66-134.164h228.253L176.466 307.082z"
              />
              <use xlink:href="#a-us" y="420" />
              <use xlink:href="#a-us" y="840" />
              <use xlink:href="#a-us" y="1260" />
            </g>
            <use xlink:href="#a-us" y="1680" />
          </g>
          <use xlink:href="#b-us" x="247" y="210" />
        </g>
        <use xlink:href="#c-us" x="494" />
      </g>
      <use xlink:href="#d-us" x="988" />
      <use xlink:href="#c-us" x="1976" />
      <use xlink:href="#e-us" x="2470" />
    </g>
  </svg>
</template>
<script>
export default {
  props: ["data"],
};
</script>