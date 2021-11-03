<template>
  <header id="header">
    <div id="header-left">
      <BagLogo v-if="$route.path === '/'" id="header-bag-logo" />
      <button
        v-else
        id="header-logo-button"
        class="icon-button"
        type="button"
        :title="$t('header.buttons.titles.logo')"
        @click="routeTo('Login')"
      >
        <BagLogo id="header-bag-logo" />
      </button>
    </div>

    <div id="header-center"></div>

    <div id="header-right">
      <button
        v-if="$route.path === '/'"
        id="header-sign-up-button"
        class="primary-button"
        type="button"
        @click="routeTo('SignUp')"
      >
        {{ $t("header.buttons.sign_up") }}
      </button>
      <button
        v-if="$route.path === '/SignUp' || $route.path === '/ForgotPassword'"
        id="header-login-button"
        class="primary-button"
        type="button"
        @click="routeTo('Login')"
      >
        {{ $t("header.buttons.login") }}
      </button>
    </div>
  </header>
</template>

<script>
import BagLogo from "@/assets/icons/BagLogo.svg";

export default {
  name: "Header",
  components: {
    BagLogo,
  },
  methods: {
    routeTo(routeName) {
      this.$router.push({ name: routeName });
    },
  },
};
</script>

<style lang="scss">
@import "@/styles/index.scss";

#header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(5px);
  box-shadow: $box-shadow;

  #header-left {
    align-self: flex-start;
    padding: 0 16px;
  }

  #header-center {
    position: absolute;
    width: 100%;
    text-align: center;
  }

  #header-right {
    align-self: flex-end;
    display: flex;
    align-items: center;
    height: inherit;
    padding: 0 16px;

    button {
      height: 32px;
      font-size: 16px;
    }
  }
}
</style>
