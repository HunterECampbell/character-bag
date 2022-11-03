<script lang="ts" setup>
export interface Props {
  disabled?: boolean;
  isButton?: boolean;
  textbody: string;
  textbodyLarge?: boolean;
  textbodySmall?: boolean;
  title: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  isButton: false,
  textbodyLarge: false,
  textbodySmall: false,
});

const size = '200px';
</script>

<template>
  <v-btn
    class="general-title-textbody-display pa-3 rounded-lg"
    :class="{ 'general-title-textbody-display-only': !isButton }"
    :title="`${componentProps.title} ${$t('general_labels.button')}`"
    color="primary"
    :elevation="disabled ? 0 : 4"
    :disabled="disabled"
    :size="size"
    :ripple="isButton"
  >
    <div class="btn-body d-flex flex-column align-center">
      <p class="title mt-0 mb-1">
        {{ componentProps.title }}
      </p>

      <p
        class="textbody flex-grow-1 d-flex align-center"
        :class="{ 'textbody-small': textbodySmall, 'textbody-large': textbodyLarge }"
      >
        {{ componentProps.textbody }}
      </p>
    </div>
  </v-btn>
</template>

<style lang="scss" scoped>
.general-title-textbody-display-only {
  cursor: default;

  &::before {
    color: transparent;
  }

  &:hover {
    color: var(--primary-color) !important;
  }
}

.btn-body,
::v-deep(.v-btn__content) {
  height: 100%;
}

.title {
  font-size: 16px;
  white-space: pre-wrap;
}

.title,
.textbody {
  letter-spacing: 1px;
  line-height: 1.15;
  font-weight: bold;
  color: var(--primary-text-color);
  text-align: center;
}

.textbody {
  font-size: 20px;
  white-space: pre-line;
}
.textbody-small {
  font-size: 16px !important;
}
.textbody-large {
  font-size: 40px;
}
</style>
