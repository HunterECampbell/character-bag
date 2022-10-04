<template>
  <div
    class="general-display"
    :class="{ 'no-wrapper card': !hasWrapper, 'small-general-display': small }"
  >
    <div class="icons-area">
      <div class="left-icon-area">
        <mdicon v-if="proficient" class="proficient-icon" name="star" />
        <div v-if="proficient" class="tooltip">
          {{ $t('general_labels.proficient') }}
        </div>
      </div>
    </div>

    <p v-if="label" class="general-display-label" :class="{ 'small-general-label': small }">
      {{ label }}
    </p>

    <p
      v-if="message"
      class="general-display-message"
      :class="{
        'general-display-message-small': messageSmall,
        'general-display-message-large': messageLarge,
        'general-display-message-description': messageDescription,
      }"
    >
      {{ message }}
    </p>

    <ul v-if="messageList" class="ul-area">
      <div v-if="!messageListNA" class="li-wrapper">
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
    hasWrapper: {
      type: Boolean,
      required: false,
      default: false,
    },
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
    messageSmall: {
      type: Boolean,
      required: false,
      default: false,
    },
    proficient: {
      type: Boolean,
      required: false,
      default: false,
    },
    small: {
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
  height: 175px !important;
  width: 175px !important;
  position: relative;

  .icons-area {
    position: absolute;
    width: 100%;
    top: 8px;

    .left-icon-area {
      text-align: left;
      margin-left: 8px;
      display: flex;

      .tooltip {
        width: 100px;
        position: absolute;
        margin-top: 28px;
        margin-left: 2px;
      }
      .proficient-icon {
        cursor: pointer;
        padding-right: 4px;

        &:hover + .tooltip {
          visibility: visible;
          animation: fade-in 0.3s;
          animation-fill-mode: forwards;
        }
        &:not(:hover) + .tooltip {
          animation: fade-out 0.3s;
          animation-fill-mode: forwards;
        }
      }
    }
  }

  .general-display-label {
    font-size: 28px;
    margin-top: 0;
    margin-bottom: 4px;
    font-weight: normal;
  }

  .general-display-message {
    font-size: 36px;
    margin: auto;
    font-weight: normal;
  }
  .general-display-message-small {
    font-size: 24px;
  }
  .general-display-message-large {
    font-size: 48px;
  }
  .general-display-message-description {
    font-size: 19px;
    padding: 8px 0;
  }
  .general-display-message-list {
    font-size: 20px;
    text-align: left;
  }

  .ul-area {
    padding-left: 16px;
    margin: 0;
    font-weight: normal;

    .li-wrapper {
      margin: 0;
    }
  }
}
.small-general-display {
  height: auto;
  width: auto;
  justify-content: center;
  align-content: center;

  .small-general-label {
    font-size: 24px;
  }
}
.no-wrapper {
  background: var(--primary-color) !important;
}
</style>
