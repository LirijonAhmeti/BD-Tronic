<template
  v-if="
    form &&
    form.isBroken &&
    form.id &&
    form.data &&
    form.data.hubspot_form_id &&
    form.data.hubspot_portal_id
  "
>
  <div v-if="formLoad">
    <client-only>
      <div class="form-holder" :id="'embedded-form-' + index"></div>
    </client-only>
  </div>
</template>
<script setup>
const props = defineProps(["form", "index"]);
const formLoad = ref(true);

onMounted(() => {
  let formId =
    props.form &&
    props.form.data &&
    props.form.data.hubspot_form_id &&
    props.form.data.hubspot_form_id != ""
      ? props.form.data.hubspot_form_id
      : null;

  let portalId =
    props.form &&
    props.form.data &&
    props.form.data.hubspot_portal_id &&
    props.form.data.hubspot_portal_id != ""
      ? props.form.data.hubspot_portal_id
      : null;
  if (formId && portalId) {
    let formObj = {
      portalId,
      formId,
      target: "#embedded-form-" + props.index,
    };
    window.hbspt.forms.create(formObj);
    formLoad.value = true;
  } else {
    formLoad.value = false;
  }
});
</script>
<style lang="scss"></style>
