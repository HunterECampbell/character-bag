<!-- <script>
import { mapActions, mapGetters, mapMutations } from 'vuex';
import Loader from '@/components/general/Loader.vue';

export default {
  name: 'Login',
  components: {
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
    ...mapGetters('general', ['isLoading']),
  },
  methods: {
    ...mapActions('users', ['submitUser']),
    ...mapMutations('users', ['setUserData']),
    ...mapMutations('general', ['setIsLoading', 'showAlertError']),
    onFailure() {
      this.showAlertError(this.$t('login.login_error'));
    },
    async signIn() {
      const loginData = await this.$gapi.login();
      const authData = await loginData.currentUser.getAuthResponse();

      this.setIsLoading(true);

      localStorage.setItem('isSignedIn', loginData.currentUser.isSignedIn());
      if (localStorage.getItem('isSignedIn')) {
        const user = await this.$gapi.getCurrentUser();
        const userInfo = await user.getBasicProfile();

        const [username, email, token] = await Promise.all([
          userInfo.getGivenName(),
          userInfo.getEmail(),
          authData.id_token,
        ]);

        const payload = {
          username,
          email,
          token,
        };
        this.setUserData(payload);
        this.$router.push({ name: 'CharacterBag' });
      }

      this.setIsLoading(false);
    },
  },
};
</script> -->

<script lang="ts" setup>
import BagLoader from '@/components/general/BagLoader.vue';

const googleAuthParams = {
  client_id: process.env.VUE_APP_GOOGLE_CLIENT_ID,
};
const googleRenderParams = {
  height: 48,
  width: 250,
};
</script>

<template>
  <div>
    <BagLoader :isLoading="isLoading" />

    <div v-show="!isLoading" id="login-page" class="d-flex flex-column flex-grow-1">
      <section id="login-area">
        <div id="login-card" class="card">
          <BagLogoIcon id="bag-logo-login-icon" />
          <h1 class="card-header">
            {{ $t('login.header') }}
          </h1>
          <p class="subheader">
            {{ $t('login.subheader') }}
          </p>
          <!-- <BagLoginIcon id="bag-login-icon" /> -->
          <button
            id="google-sign-in-button"
            class="primary-button"
            type="button"
            :title="$t('login.buttons.titles.sign_in')"
            @click="signIn"
          >
            <img
              id="google-icon"
              src="@/assets/icons/GeneralIcons/GoogleIcon.png"
              height="24px"
              width="24px"
              alt="Google Icon"
            />
            <div class="button-span-text">
              {{ $t('login.buttons.sign_in') }}
            </div>
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#login-page {
  height: 100vh;
  display: flex;
  justify-content: center;

  #login-area {
    margin-top: 64px;

    #login-card {
      flex-grow: 1;
      padding: 48px 32px;

      #bag-logo-login-icon {
        margin: 8px auto;
        stroke: $global-dark;
        height: 150px;
        width: 150px;
        stroke-width: 2px;
      }

      .card-header {
        padding-bottom: 0;
        margin-bottom: 4px;
      }

      .subheader {
        text-align: center;
        font-size: 24px;
        margin: 8px 0 0 0;
        color: $global-dark;
      }

      #google-sign-in-button {
        margin: 40px auto 0 auto;
        display: flex;
        justify-content: center;
        align-items: center;

        #google-icon {
          border-radius: 50%;
          background: var(--secondary-color);
          padding: 8px;
          margin-right: 24px;
        }

        ::v-deep svg {
          margin-top: -2px;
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
