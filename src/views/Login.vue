<template>
  <div id="login-page" class="view">
    <div id="login-left">
      <section id="login-card" class="card">
        <h1 class="card-header">{{ $t("login.header") }}</h1>
        <form id="login-form">
          <label for="login-username-or-email">{{
            $t("login.inputs.username_or_email")
          }}</label
          ><input
            id="login-username-or-email"
            type="text"
            v-model="usernameOrEmail"
          />

          <label for="login-password">{{ $t("login.inputs.password") }}</label>
          <div class="input-with-icon">
            <input
              id="login-password"
              :type="showPassword ? 'text' : 'password'"
              v-model="password"
            />
            <button
              type="button"
              class="icon-button-no-background icon"
              @click="showPassword = !showPassword"
            >
              <mdicon
                :name="showPassword ? 'eye-off' : 'eye'"
                :aria-label="
                  showPassword
                    ? $t('login.buttons.tooltips.hide_password')
                    : $t('login.buttons.tooltips.show_password')
                "
              />
              <div class="tooltip">
                {{
                  showPassword
                    ? $t("login.buttons.tooltips.hide_password")
                    : $t("login.buttons.tooltips.show_password")
                }}
              </div>
            </button>
          </div>

          <router-link id="forgot-password" to="/ForgotPassword">
            {{ $t("login.buttons.forgot_password") }}
          </router-link>
        </form>

        <section class="card-footer">
          <button
            class="primary-button"
            type="button"
            @click="login"
            :disabled="!usernameOrEmail || !password"
          >
            {{ $t("login.buttons.login") }}
          </button>
        </section>
      </section>
    </div>

    <div id="login-right">
      <BagLogin id="bag-login-icon" />
    </div>
  </div>
</template>

<script>
import BagLogin from "@/assets/icons/BagLogin.svg";

export default {
  name: "Login",
  components: {
    BagLogin,
  },
  data() {
    return {
      showPassword: false,
      password: "",
      usernameOrEmail: "",
    };
  },
  methods: {
    login() {
      console.log("LOGIN", this.usernameOrEmail, this.password);
    },
  },
};
</script>

<style lang="scss">
@import "@/styles/index.scss";

#login-page {
  height: fit-content;

  #login-left {
    flex-grow: 3;
    padding: 32px;
    display: flex;

    #login-card {
      flex-grow: 1;

      #login-form {
        display: flex;
        flex-direction: column;

        input {
          width: 90% !important;
        }

        #forgot-password {
          margin-top: -16px;
        }
      }
    }
  }

  #login-right {
    flex-grow: 1;
    justify-content: center;
    align-items: center;
    padding: 32px;
    display: flex;
  }
}

@media (max-width: $phone) {
  #login-page {
    flex-direction: column;

    #login-left {
      order: 1;
      padding: 16px;
    }

    #login-right {
      height: 125px;

      svg {
        transform: scale(0.5);
      }
    }
  }
}
</style>
