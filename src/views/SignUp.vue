<template>
  <div id="sign-up-page" class="view">
    <div id="sign-up-left">
      <section id="sign-up-card" class="card">
        <h1 class="card-header">{{ $t("sign_up.header") }}</h1>
        <form id="sign-up-form">
          <label
            for="sign-up-username"
            :class="{ 'error-state': valid.username === false }"
            >{{ $t("sign_up.inputs.username") }}</label
          ><input
            id="sign-up-username"
            :class="{ 'error-state': valid.username === false }"
            type="text"
            v-model="username"
            @input="checkValidation"
          />

          <label
            for="sign-up-email"
            :class="{
              'error-state':
                valid.emailMatchesPassword === false || valid.email === false,
            }"
            >{{ $t("sign_up.inputs.email") }}</label
          ><input
            id="sign-up-email"
            :class="{
              'error-state':
                valid.emailMatchesPassword === false || valid.email === false,
            }"
            type="text"
            v-model="email"
            @input="checkValidation"
          />
          <div id="email-validation">
            <p
              :class="{
                'error-state': valid.email === false,
                'valid-state': valid.email === true,
              }"
            >
              {{ $t("sign_up.validation.valid_email") }}
            </p>
          </div>

          <label
            for="sign-up-password"
            :class="{
              'error-state':
                valid.username === false ||
                valid.emailMatchesPassword === false ||
                valid.number === false ||
                valid.cased === false ||
                valid.eight === false ||
                valid.match === false ||
                valid.special === false,
            }"
            >{{ $t("sign_up.inputs.password") }}</label
          >
          <div class="input-with-icon">
            <input
              id="sign-up-password"
              :class="{
                'error-state':
                  valid.username === false ||
                  valid.emailMatchesPassword === false ||
                  valid.number === false ||
                  valid.cased === false ||
                  valid.eight === false ||
                  valid.match === false ||
                  valid.special === false,
              }"
              :type="showPassword ? 'text' : 'password'"
              v-model="password"
              @input="checkValidation"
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

          <label
            for="sign-up-confirm-password"
            :class="{ 'error-state': valid.match === false }"
            >{{ $t("sign_up.inputs.confirm_password") }}</label
          >
          <div class="input-with-icon">
            <input
              id="sign-up-confirm-password"
              :class="{ 'error-state': valid.match === false }"
              :type="showConfirmPassword ? 'text' : 'password'"
              v-model="confirmPassword"
              @input="checkValidation"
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
          <p
            :class="{
              'error-state': valid.eight === false,
              'valid-state': valid.eight === true,
            }"
          >
            {{ $t("sign_up.validation.8_characters") }}
          </p>
          <p
            :class="{
              'error-state': valid.cased === false,
              'valid-state': valid.cased === true,
            }"
          >
            {{ $t("sign_up.validation.cased") }}
          </p>
          <p
            :class="{
              'error-state': valid.number === false,
              'valid-state': valid.number === true,
            }"
          >
            {{ $t("sign_up.validation.1_number") }}
          </p>
          <p
            :class="{
              'error-state': valid.special === false,
              'valid-state': valid.special === true,
            }"
          >
            {{ $t("sign_up.validation.1_special_character") }}
          </p>
          <p
            :class="{
              'error-state':
                valid.username === false ||
                valid.emailMatchesPassword === false,
              'valid-state':
                valid.username === true && valid.emailMatchesPassword === true,
            }"
          >
            {{ $t("sign_up.validation.username_and_password_not_matching") }}
          </p>
          <p
            :class="{
              'error-state': valid.match === false,
              'valid-state': valid.match === true,
            }"
          >
            {{ $t("sign_up.validation.passwords_match") }}
          </p>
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
      <BagSignUpIcon id="bag-sign-up-icon" />
    </div>
  </div>
</template>

<script>
import BagSignUpIcon from "@/assets/icons/BagSignUpIcon.svg";

export default {
  name: "SignUp",
  components: {
    BagSignUpIcon,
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
      valid: {
        cased: null,
        eight: null,
        email: null,
        emailMatchesPassword: null,
        special: null,
        match: null,
        number: null,
        username: null,
      },
    };
  },
  methods: {
    checkValidation() {
      let everythingIsValid = true;

      this.valid.cased = /([A-Z].*[a-z]|[a-z].*[A-Z])/.test(this.password);

      if (this.confirmPassword) {
        this.valid.match = this.confirmPassword === this.password;
      } else this.valid.match = null;

      this.valid.eight = this.password.length >= 8;

      if (this.email) {
        this.valid.emailMatchesPassword = this.email !== this.password;
      } else this.valid.emailMatchesPassword = null;

      this.valid.number = /[0-9]/.test(this.password);

      this.valid.special = /[ `!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~]/.test(
        this.password
      );

      if (this.username) {
        this.valid.username = this.username !== this.password;
      } else this.valid.username = null;

      if (this.password === "") {
        everythingIsValid = false;
        Object.keys(this.valid).forEach((val) => (this.valid[val] = null));
      }

      if (this.email) {
        this.valid.email =
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
            this.email
          );
      } else this.valid.email = null;

      Object.values(this.valid).forEach((val) => {
        if (!val) everythingIsValid = false;
      });

      this.isValid = everythingIsValid;
    },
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
    height: fit-content;

    #sign-up-card {
      flex-grow: 1;

      #sign-up-form {
        display: flex;
        flex-direction: column;

        input {
          width: 90%;
        }

        label.error-state {
          color: tomato !important;
        }
        input.error-state {
          border-color: tomato;
        }

        #email-validation {
          margin-bottom: 16px;
        }
      }

      #password-validation,
      #email-validation {
        margin-top: -16px;

        p {
          margin: 0;
          margin-bottom: 3px;
          font-weight: bold;
        }
        p.error-state {
          color: tomato;
        }
        p.valid-state {
          color: $green;
        }
      }

      .card-footer {
        margin-top: -64px;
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
      padding-bottom: 32px;

      input {
        width: 80% !important;
      }

      .card-footer {
        margin-top: 0 !important;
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
