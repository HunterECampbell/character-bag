<template>
  <header id="header">
    <div id="header-left"></div>

    <div id="header-center">
      <button
        id="header-logo-button"
        class="icon-button"
        type="button"
        :title="$t('header.buttons.titles.logo')"
        @click="calculatedRouteTo"
      >
        <BagLogoIcon id="header-bag-logo-button" />
      </button>
    </div>

    <div id="header-right">
      <button
        v-if="isSignedIn"
        id="header-logout-button"
        class="primary-button"
        type="button"
        @click="logout"
      >
        {{ $t("header.buttons.logout") }}
      </button>
    </div>
  </header>
</template>

<script>
import { mapGetters, mapMutations } from "vuex";
import BagLogoIcon from "@/assets/icons/BagLogoIcon.svg";

export default {
  name: "Header",
  components: {
    BagLogoIcon,
  },
  computed: {
    ...mapGetters("users", ["isSignedIn"]),
  },
  methods: {
    ...mapMutations("users", ["setUserData"]),
    ...mapMutations("general", ["setBackgroundColor"]),
    calculatedRouteTo() {
      if (this.isSignedIn) this.routeTo("CharacterBag");
      else this.routeTo("Login");
    },
    async logout() {
      const auth2 = window.gapi.auth2.getAuthInstance();
      await auth2.signOut();

      localStorage.setItem("isSignedIn", "");
      this.setUserData({});
      this.setBackgroundColor();

      this.routeTo("Login");
    },
    routeTo(routeName) {
      if (this.$route.name !== routeName)
        this.$router.push({ name: routeName });
      else window.location.reload();
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 64px;
  z-index: 1;
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(5px);
  box-shadow: $box-shadow;

  #header-left {
    align-self: flex-start;
    padding: 0 16px;
    z-index: 2;
    height: 64px;
  }

  #header-center {
    position: absolute;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1;
    height: 64px;

    #no-button-bag-logo-area {
      height: 48px;
      width: 48px;
      border-radius: 50%;
      padding: 0;
      background: none;
      display: flex;
      justify-content: center;
      align-items: center;
      margin-left: 1px;
    }
  }

  #header-right {
    align-self: flex-end;
    display: flex;
    align-items: center;
    height: 100%;
    padding: 0 16px;
    z-index: 2;
    height: 64px;

    button {
      height: 32px;
      font-size: 16px;
    }
  }
}
</style>
