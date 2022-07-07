<template>
  <section
    v-if="isLoading"
    class="loader-component"
  >
    <BagLogoIcon class="logo-loader" />
    <p class="loading-text">
      {{ calculatedLoadingText }}
    </p>
  </section>
</template>

<script>
export default {
  name: "Loader",
  props: {
    isLoading: {
      type: Boolean,
      required: true,
      default: false,
    },
    loadingText: {
      type: String,
      required: false,
      default: "",
    },
  },
  computed: {
    calculatedLoadingText() {
      return this.loadingText.trim().length > 0
        ? this.loadingText
        : this.$t("loading.default");
    },
  },
};
</script>

<style lang="scss" scoped>
.loader-component {
  height: 100%;
  width: 100%;
  position: absolute;
  z-index: 100;
  background: rgba(black, 0.25);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .logo-loader {
    stroke: white;
    stroke-width: 1.5px;
    height: 64px;
    width: 64px;
    transform-origin: center;
    animation: loader 5s infinite forwards;
  }

  .loading-text {
    font-size: 20px;
  }
}
</style>
