<template>
  <main>
    <ClientOnly>
      <!-- Google Tag Manager (noscript) -->
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-54TMMKX"
          height="0"
          width="0"
          style="display: none; visibility: hidden"
        >
        </iframe
      ></noscript>
      <!-- End Google Tag Manager (noscript) -->
    </ClientOnly>
    <div class="text-slate-700 h-full" id="__layout">
      <slot />
    </div>
  </main>
</template>

