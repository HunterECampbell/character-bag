<template>
  <section v-if="isLoading" class="loader-component">
    <BagLogoIcon class="logo-loader" />
    <p class="loading-text">{{ calculatedLoadingText }}</p>
  </section>
</template>

<script>
import BagLogoIcon from "@/assets/icons/BagIcons/BagLogoIcon.svg";

export default {
  name: "Loader",
  components: {
    BagLogoIcon,
  },
  props: {
    isLoading: {
      type: Boolean,
      required: true,
      default: false,
    },
    loadingText: {
      type: String,
      required: false,
    },
  },
  computed: {
    calculatedLoadingText() {
      return this.loadingText ?? this.$t("loading.default");
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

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
    transform: scale(2);
    margin-bottom: 8px;

    path {
      transform: scale(0.9);
      transform-origin: center;
      animation: loader 5s infinite forwards;
    }
  }

  .loading-text {
    font-size: 20px;
  }
}
</style>
