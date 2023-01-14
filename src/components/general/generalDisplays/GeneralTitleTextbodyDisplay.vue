<script lang="ts" setup>
export interface Props {
  title: string;
  textbody: string;
  disabled?: boolean;
  isButton?: boolean;
  textbodyLarge?: boolean;
  textbodySmall?: boolean;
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
    :class="{ 'general-title-textbody-display-only': !componentProps.isButton }"
    :title="`${componentProps.title} ${$t('general_labels.button')}`"
    color="primary"
    :elevation="componentProps.disabled ? 0 : 4"
    :disabled="componentProps.disabled"
    :size="size"
    :ripple="componentProps.isButton"
  >
    <div class="btn-body d-flex flex-column align-center">
      <p class="title mt-0 mb-1">
        {{ componentProps.title }}
      </p>

      <p
        class="textbody mt-1 pt-2 overflow-auto flex-grow-1 d-flex justify-center align-center"
        :class="{
          'textbody-small': componentProps.textbodySmall,
          'textbody-large': componentProps.textbodyLarge,
        }"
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

$textbody-height: 76%;
.textbody {
  font-size: 20px;
  white-space: pre-line;
  max-height: $textbody-height;
  height: $textbody-height;
}
.textbody-small {
  font-size: 16px !important;
}
.textbody-large {
  font-size: 40px;
}

::-webkit-scrollbar-thumb {
  background: rgba(white, 0.7) !important;
}
</style>
