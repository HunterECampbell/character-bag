<template>
  <div id="reset-password-page" class="view">
    <div id="reset-password-left">
      <section id="reset-password-card" class="card">
        <h1 class="card-header">{{ $t("reset_password.header") }}</h1>
        <form id="reset-password-form">
          <label
            for="reset-password-password"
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
            >{{ $t("reset_password.inputs.password") }}</label
          >
          <div class="input-with-icon">
            <input
              id="reset-password-password"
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
                    ? $t('reset_password.buttons.tooltips.hide_password')
                    : $t('reset_password.buttons.tooltips.show_password')
                "
              />
              <div class="tooltip">
                {{
                  showPassword
                    ? $t("reset_password.buttons.tooltips.hide_password")
                    : $t("reset_password.buttons.tooltips.show_password")
                }}
              </div>
            </button>
          </div>

          <label
            for="reset-password-confirm-password"
            :class="{ 'error-state': valid.match === false }"
            >{{ $t("reset_password.inputs.confirm_password") }}</label
          >
          <div class="input-with-icon">
            <input
              id="reset-password-confirm-password"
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
                    ? $t('reset_password.buttons.tooltips.hide_password')
                    : $t('reset_password.buttons.tooltips.show_password')
                "
              />
              <div class="tooltip">
                {{
                  showConfirmPassword
                    ? $t("reset_password.buttons.tooltips.hide_password")
                    : $t("reset_password.buttons.tooltips.show_password")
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
            {{ $t("reset_password.validation.8_characters") }}
          </p>
          <p
            :class="{
              'error-state': valid.cased === false,
              'valid-state': valid.cased === true,
            }"
          >
            {{ $t("reset_password.validation.cased") }}
          </p>
          <p
            :class="{
              'error-state': valid.number === false,
              'valid-state': valid.number === true,
            }"
          >
            {{ $t("reset_password.validation.1_number") }}
          </p>
          <p
            :class="{
              'error-state': valid.special === false,
              'valid-state': valid.special === true,
            }"
          >
            {{ $t("reset_password.validation.1_special_character") }}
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
            {{
              $t("reset_password.validation.username_and_password_not_matching")
            }}
          </p>
          <p
            :class="{
              'error-state': valid.match === false,
              'valid-state': valid.match === true,
            }"
          >
            {{ $t("reset_password.validation.passwords_match") }}
          </p>
        </div>

        <section class="card-footer">
          <button
            id="reset-password-page-reset-password-button"
            class="primary-button"
            type="button"
            @click="resetPassword"
            :disabled="!isValid"
          >
            {{ $t("reset_password.buttons.reset") }}
          </button>
        </section>
      </section>
    </div>

    <div id="reset-password-right">
      <ResetPasswordIcon id="reset-password-icon" />
    </div>
  </div>
</template>

<script>
import ResetPasswordIcon from "@/assets/icons/ResetPasswordIcon.svg";

export default {
  name: "ResetPassword",
  components: {
    ResetPasswordIcon,
  },
  data() {
    return {
      email: "test@test.com", // TODO: Use Real Value from Backend
      confirmPassword: "",
      isValid: false,
      password: "",
      showConfirmPassword: false,
      showPassword: false,
      username: "test", // TODO: Use Real Value from Backend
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
    resetPassword() {
      console.log("RESET PASSWORD");
    },
  },
};
</script>

<style lang="scss">
@import "@/styles/index.scss";

#reset-password-page {
  height: fit-content;

  #reset-password-left {
    flex-grow: 3;
    padding: 32px;
    display: flex;
    height: fit-content;

    #reset-password-card {
      flex-grow: 1;

      #reset-password-form {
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

  #reset-password-right {
    flex-grow: 1;
    justify-content: center;
    align-items: center;
    padding: 32px;
    display: flex;
  }
}

@media (max-width: $phone) {
  #reset-password-page {
    flex-direction: column;

    #reset-password-left {
      order: 1;
      padding: 16px;
      padding-bottom: 32px;
      margin-top: -16px;

      input {
        width: 80% !important;
      }

      .card-footer {
        margin-top: 0 !important;
      }
    }

    #reset-password-right {
      height: 125px;

      svg {
        transform: scale(0.5);
      }
    }
  }
}
</style>
