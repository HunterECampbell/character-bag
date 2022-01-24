<template>
  <div>
    <Loader :isLoading="isLoading" />

    <div v-show="!isLoading" id="login-page" class="view">
      <section id="login-area">
        <div id="login-card" class="card">
          <h1 class="card-header">{{ $t("login.header") }}</h1>
          <p class="subheader">{{ $t("login.subheader") }}</p>
          <BagLoginIcon id="bag-login-icon" />
          <GoogleLogin
            class="g-signin2"
            :onSuccess="onSignIn"
            :onFailure="onFailure"
            :params="googleAuthParams"
            :title="$t('login.buttons.titles.login')"
            :renderParams="googleRenderParams"
          />
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters, mapMutations } from "vuex";
import BagLoginIcon from "@/assets/icons/BagIcons/BagLoginIcon.svg";
import GoogleLogin from "vue-google-login";
import Loader from "@/components/general/Loader.vue";

export default {
  name: "Login",
  components: {
    BagLoginIcon,
    GoogleLogin,
    Loader,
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
  computed: {
    ...mapGetters("general", ["isLoading"]),
  },
  methods: {
    ...mapActions("users", ["submitUser"]),
    ...mapMutations("users", ["setUserData"]),
    ...mapMutations("general", ["setIsLoading", "showAlertError"]),
    onFailure() {
      this.showAlertError(this.$t("login.login_error"));
    },
    async onSignIn(googleUser) {
      this.setIsLoading(true);
      googleUser.getBasicProfile();
      if (googleUser.su && googleUser.vc) {
        let payload = {
          username: googleUser.su.qf,
          email: googleUser.su.ev,
        };

        const userUUID = await this.submitUser(payload);

        payload.uuid = userUUID;
        payload.token = googleUser.vc.id_token;
        localStorage.setItem("isSignedIn", true);

        this.setUserData(payload);
        this.$router.push({ name: "CharacterBag" });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#login-page {
  height: 100vh;
  display: flex;
  justify-content: center;

  #login-area {
    margin-top: 64px;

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
        display: flex;
        justify-content: center;

        .abcRioButton {
          margin: 0 auto;
          border-radius: 8px !important;

          &:hover {
            box-shadow: none;
            background: blue;
          }
        }

        .abcRioButtonContents {
          font-size: 18px !important;

          span:first-child {
            display: inline !important;
          }
          span:nth-child(2) {
            display: none;
          }
        }
      }
    }
  }
}

@media (max-width: $phone) {
  #login-area {
    max-width: 80%;

    .subheader {
      font-size: 20px !important;
    }
  }
}
</style>
