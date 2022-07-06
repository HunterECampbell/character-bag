<template>
  <section class="alert-component">
    <transition name="fade">
      <div
        v-show="showSuccess"
        class="alert-area success-alert-area"
      >
        <mdicon
          class="alert-icon"
          name="check-circle-outline"
        />
        <p class="alert-message">
          {{ message }}
        </p>
      </div>
    </transition>

    <transition name="fade">
      <div
        v-show="showError"
        class="alert-area error-alert-area"
      >
        <mdicon
          class="alert-icon"
          name="alert-circle-outline"
        />
        <p class="alert-message">
          {{ message }}
        </p>
      </div>
    </transition>
  </section>
</template>

<script>
export default {
  name: 'Alert',
  props: {
    message: {
      type: String,
      required: true,
    },
    showError: {
      type: Boolean,
      required: true,
    },
    showSuccess: {
      type: Boolean,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.alert-component {
  display: flex;
  justify-content: center;
  z-index: 1000000;

  .fade-enter-active {
    animation: fade-in 0.5s;
  }
  .fade-leave-active {
    animation: fade-in 0.5s reverse;
  }

  .alert-area {
    min-width: 360px;
    width: fit-content;
    display: flex;
    flex-direction: row;
    padding: 8px 16px;
    border-radius: 8px;
    position: absolute;
    bottom: 64px;
    box-shadow: $box-shadow;

    .alert-icon {
      padding-right: 16px;
      align-self: center;
    }
  }

  .success-alert-area {
    background: #41c241;
  }

  .error-alert-area {
    background: $error;
  }
}

@media (max-width: $phone) {
  .alert-area {
    min-width: 80% !important;
    max-width: 80% !important;
  }
}
</style>
