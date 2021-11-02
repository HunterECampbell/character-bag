<template>
  <div id="sign-up-page" class="view">
    <div id="sign-up-left">
      <section id="sign-up-card" class="card">
        <h1 class="card-header">{{ $t("sign_up.header") }}</h1>
        <form id="sign-up-form">
          <label for="sign-up-username">{{
            $t("sign_up.inputs.username")
          }}</label
          ><input id="sign-up-username" type="text" v-model="username" />

          <label for="sign-up-email">{{ $t("sign_up.inputs.email") }}</label
          ><input id="sign-up-email" type="text" v-model="email" />

          <label for="sign-up-password">{{
            $t("sign_up.inputs.password")
          }}</label>
          <div class="input-with-icon">
            <input
              id="sign-up-password"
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
                    ? $t('sign_up.buttons.tooltips.hide_password')
                    : $t('sign_up.buttons.tooltips.show_password')
                "
              />
              <div class="tooltip">
                {{
                  showPassword
                    ? $t("sign_up.buttons.tooltips.hide_password")
                    : $t("sign_up.buttons.tooltips.show_password")
                }}
              </div>
            </button>
          </div>

          <label for="sign-up-confirm-password">{{
            $t("sign_up.inputs.confirm_password")
          }}</label>
          <div class="input-with-icon">
            <input
              id="sign-up-confirm-password"
              :type="showConfirmPassword ? 'text' : 'password'"
              v-model="confirmPassword"
            />
            <button
              type="button"
              class="show-password-button icon-button-no-background icon"
              @click="showConfirmPassword = !showConfirmPassword"
            >
              <mdicon
                :name="showConfirmPassword ? 'eye-off' : 'eye'"
                :aria-label="
                  showConfirmPassword
                    ? $t('sign_up.buttons.tooltips.hide_password')
                    : $t('sign_up.buttons.tooltips.show_password')
                "
              />
              <div class="tooltip">
                {{
                  showConfirmPassword
                    ? $t("sign_up.buttons.tooltips.hide_password")
                    : $t("sign_up.buttons.tooltips.show_password")
                }}
              </div>
            </button>
          </div>
        </form>

        <div id="password-validation">
          <p>{{ $t("sign_up.validation.8_characters") }}</p>
          <p>{{ $t("sign_up.validation.cased") }}</p>
          <p>{{ $t("sign_up.validation.1_number") }}</p>
          <p>{{ $t("sign_up.validation.1_special_character") }}</p>
          <p>
            {{ $t("sign_up.validation.username_and_password_not_matching") }}
          </p>
          <p>{{ $t("sign_up.validation.passwords_match") }}</p>
        </div>

        <section class="card-footer">
          <button
            id="sign-up-page-sign-up-button"
            class="primary-button"
            type="button"
            @click="signUp"
            :disabled="!isValid"
          >
            {{ $t("sign_up.buttons.sign_up") }}
          </button>
        </section>
      </section>
    </div>

    <div id="sign-up-right">
      <BagSignUp id="bag-sign-up-icon" />
    </div>
  </div>
</template>

<script>
import BagSignUp from "@/assets/icons/BagSignUp.svg";

export default {
  name: "SignUp",
  components: {
    BagSignUp,
  },
  data() {
    return {
      email: "",
      confirmPassword: "",
      isValid: false,
      password: "",
      showConfirmPassword: false,
      showPassword: false,
      username: "",
    };
  },
  methods: {
    signUp() {
      console.log("SIGN UP");
    },
  },
};
</script>

<style lang="scss">
@import "@/styles/index.scss";

#sign-up-page {
  height: fit-content;

  #sign-up-left {
    flex-grow: 3;
    padding: 32px;
    display: flex;

    #sign-up-card {
      flex-grow: 1;

      #sign-up-form {
        display: flex;
        flex-direction: column;

        input {
          width: 90%;
        }
      }

      #password-validation {
        margin-top: -16px;

        p {
          margin: 0;
          margin-bottom: 3px;
        }
      }
    }
  }

  #sign-up-right {
    flex-grow: 1;
    justify-content: center;
    align-items: center;
    padding: 32px;
    display: flex;
  }
}

@media (max-width: $phone) {
  #sign-up-page {
    flex-direction: column;

    #sign-up-left {
      order: 1;
      padding: 16px;

      input {
        width: 80% !important;
      }
    }

    #sign-up-right {
      height: 125px;

      svg {
        transform: scale(0.5);
      }
    }
  }
}
</style>
