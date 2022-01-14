<template>
  <div id="login-page" class="view">
    <section id="login-card" class="card">
      <h1 class="card-header">{{ $t("login.header") }}</h1>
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
        client_id:
          "593569014044-bdc9pd165l34k0vtgc1qul36ttl7t8q5.apps.googleusercontent.com",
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

    #bag-login-icon {
      margin: 0 auto;
    }

    .g-signin2 {
      margin-top: 32px;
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
