<template>
  <div id="login-page" class="view">
    <section id="login-card" class="card">
      <h1 class="card-header">{{ $t("login.header") }}</h1>
      <p class="subheader">{{ $t("login.subheader") }}</p>
      <BagLoginIcon id="bag-login-icon" />
      <GoogleLogin
        class="g-signin2"
        :onSuccess="onSignIn"
        :onFailure="onFailure"
        :params="googleAuthParams"
        :renderParams="googleRenderParams"
      />
    </section>
  </div>
</template>

<script>
import BagLoginIcon from "@/assets/icons/BagLoginIcon.svg";
import GoogleLogin from "vue-google-login";

export default {
  name: "Login",
  components: {
    BagLoginIcon,
    GoogleLogin,
  },
  data() {
    return {
      googleAuthParams: {
        client_id: process.env.VUE_APP_GOOGLE_CLIENT_ID,
      },
      googleRenderParams: {
        height: 48,
        width: 250,
      },
    };
  },
  methods: {
    logout() {
      // eslint-disable-next-line no-undef
      var auth2 = gapi.auth2.getAuthInstance();
      auth2.signOut();
    },
    onFailure() {
      // TODO: Snackbar
    },
    onSignIn(googleUser) {
      googleUser.getBasicProfile();
      console.log("GOOD", googleUser);
    },
  },
};
</script>

<style lang="scss">
@import "@/styles/index.scss";

#login-page {
  height: fit-content;
  width: fit-content;
  display: flex;
  justify-content: center;
  margin: 64px auto;

  #login-card {
    flex-grow: 1;
    padding: 48px 32px;

    .card-header {
      padding-bottom: 0;
    }

    .subheader {
      text-align: center;
      font-size: 24px;
      margin: 8px 0 0 0;
    }

    #bag-login-icon {
      margin: 32px auto;
    }

    .g-signin2 {
      font-size: 18px;

      .abcRioButton {
        margin: 0 auto;
        border-radius: 8px;
      }

      .abcRioButtonContents {
        font-size: 18px !important;
      }
    }
  }
}
</style>
