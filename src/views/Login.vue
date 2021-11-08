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
              class="show-password-button icon-button-no-background icon"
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

          <nav
            id="forgot-password"
            tabindex="0"
            @click="$router.push({ name: 'ForgotPassword' })"
            @keydown.enter="$router.push({ name: 'ForgotPassword' })"
          >
            {{ $t("login.buttons.forgot_password") }}
          </nav>
        </form>

        <section class="card-footer">
          <button
            id="login-page-login-button"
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
      <BagLoginIcon id="bag-login-icon" />
    </div>
  </div>
</template>

<script>
import BagLoginIcon from "@/assets/icons/BagLoginIcon.svg";

export default {
  name: "Login",
  components: {
    BagLoginIcon,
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
          width: 90%;
        }

        #forgot-password {
          margin-top: -16px;
          text-decoration: underline;
          transition-duration: 0.5s;

          &:hover {
            cursor: pointer;
            color: $green;
          }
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

      input {
        width: 80% !important;
      }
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
