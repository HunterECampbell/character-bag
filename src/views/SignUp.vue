<template>
  <div id="sign-up-page" class="view">
    <div id="sign-up-left">
      <section id="sign-up-card" class="card">
        <h1 class="card-header">{{ $t("sign_up.header") }}</h1>
        <form id="sign-up-form">
          <label
            for="sign-up-username"
            :class="{ 'error-state': !valid.username }"
            >{{ $t("sign_up.inputs.username") }}</label
          ><input
            id="sign-up-username"
            :class="{ 'error-state': !valid.username }"
            type="text"
            v-model="username"
            @input="checkValidation"
          />

          <label for="sign-up-email" :class="{ 'error-state': !valid.email }">{{
            $t("sign_up.inputs.email")
          }}</label
          ><input
            id="sign-up-email"
            :class="{ 'error-state': !valid.email }"
            type="text"
            v-model="email"
            @input="checkValidation"
          />

          <label
            for="sign-up-password"
            :class="{
              'error-state':
                !valid.username ||
                !valid.email ||
                !valid.number ||
                !valid.cased ||
                !valid.number ||
                !valid.match ||
                !valid.special,
            }"
            >{{ $t("sign_up.inputs.password") }}</label
          >
          <div class="input-with-icon">
            <input
              id="sign-up-password"
              :class="{
                'error-state':
                  !valid.username ||
                  !valid.email ||
                  !valid.number ||
                  !valid.cased ||
                  !valid.number ||
                  !valid.match ||
                  !valid.special,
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
            :class="{ 'error-state': !valid.match }"
            >{{ $t("sign_up.inputs.confirm_password") }}</label
          >
          <div class="input-with-icon">
            <input
              id="sign-up-confirm-password"
              :class="{ 'error-state': !valid.match }"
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
          <p :class="{ 'error-state': !valid.eight }">
            {{ $t("sign_up.validation.8_characters") }}
          </p>
          <p :class="{ 'error-state': !valid.cased }">
            {{ $t("sign_up.validation.cased") }}
          </p>
          <p :class="{ 'error-state': !valid.number }">
            {{ $t("sign_up.validation.1_number") }}
          </p>
          <p :class="{ 'error-state': !valid.special }">
            {{ $t("sign_up.validation.1_special_character") }}
          </p>
          <p :class="{ 'error-state': !valid.username || !valid.email }">
            {{ $t("sign_up.validation.username_and_password_not_matching") }}
          </p>
          <p :class="{ 'error-state': !valid.match }">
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
      valid: {
        cased: true,
        eight: true,
        email: true,
        special: true,
        match: true,
        number: true,
        username: true,
      },
    };
  },
  methods: {
    checkValidation() {
      let everythingIsValid = true;
      if (this.password) {
        if (this.username && this.username === this.password)
          this.valid.username = false;
        else if (this.username === "") this.valid.username = true;

        if (this.email && this.email === this.password)
          this.valid.email = false;
        else if (this.email === "") this.valid.username = true;

        this.valid.eight = this.password.length >= 8;

        Object.values(this.valid).forEach((value) => {
          if (!value) everythingIsValid = false;
        });
      } else {
        everythingIsValid = false;
        Object.keys(this.valid).forEach((val) => (this.valid[val] = true));
      }
      console.log("here", this.valid);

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
      }

      #password-validation {
        margin-top: -12px;

        p {
          margin: 0;
          margin-bottom: 3px;
        }
        p.error-state {
          color: tomato;
          font-weight: bold;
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
