<template>
  <div id="settings-page" class="view">
    <div id="settings-area" class="card">
      <section id="color-picker-area">
        <h1 class="card-header" id="color-picker-header">
          {{ $t("settings.headers.color_picker") }}
        </h1>
        <ColorPicker id="settings-color-picker" />
      </section>
    </div>
  </div>
</template>

<script>
import ColorPicker from "@/components/general/ColorPicker.vue";

export default {
  name: "Settings",
  components: {
    ColorPicker,
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#settings-page {
  height: fit-content;
  padding: 48px 0;
  justify-content: center;
  align-items: center;
  overflow: none;

  .card-header {
    padding-bottom: 0;
  }

  #settings-area {
    display: flex;
    width: 80%;
    height: 80%;
    overflow: auto;
  }
}
</style>
