<template>
  <div class="general-display card">
    <p v-if="label" class="general-display-label">
      {{ label }}
    </p>

    <p
      v-if="message"
      class="general-display-message"
      :class="{
        'general-display-message-large': messageLarge,
        'general-display-message-description': messageDescription,
      }"
    >
      {{ message }}
    </p>

    <ul v-if="messageList">
      <div v-if="!messageListNA">
        <li
          v-for="(item, index) in messageList"
          :key="`message-list-${index}`"
          class="general-display-message-list"
        >
          {{ item?.[messageListDisplayValue] || item }}
        </li>
      </div>
      <li v-else class="general-display-message-list">
        {{ $t('general_labels.na') }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'GeneralDisplay',
  props: {
    label: {
      type: String,
      required: false,
      default: '',
    },
    message: {
      type: String,
      required: false,
      default: '',
    },
    messageDescription: {
      type: Boolean,
      required: false,
      default: false,
    },
    messageLarge: {
      type: Boolean,
      required: false,
      default: false,
    },
    messageList: {
      type: Array,
      required: false,
      default: null,
    },
    messageListDisplayValue: {
      type: String,
      required: false,
      default: '',
    },
    messageListNA: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
};
</script>

<style lang="scss" scoped>
.general-display {
  display: flex;
  flex-direction: column;
  text-align: center;
  background: var(--primary-color-transparent) !important;
  height: 175px !important;
  width: 175px !important;
  margin: 12px;

  .general-display-label {
    font-size: 28px;
    margin-top: 0;
    margin-bottom: 4px;
  }

  .general-display-message {
    font-size: 36px;
    margin: auto;
  }
  .general-display-message-large {
    font-size: 48px !important;
  }
  .general-display-message-description {
    font-size: 19px !important;
    padding: 8px 0;
  }
  .general-display-message-list {
    font-size: 20px !important;
    text-align: left;
  }

  ul {
    padding-left: 16px;
    margin: 0;
  }
}
</style>
