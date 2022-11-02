<script lang="ts" setup>
export interface Props {
  disabled?: boolean;
  isButton?: boolean;
  textbody: string;
  textbodyAsDescription?: boolean;
  textbodyLarge?: boolean;
  title: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  isButton: false,
  textbodyAsDescription: false,
  textbodyLarge: false,
});

const size = '200px';
</script>

<template>
  <v-card
    v-if="!componentProps.isButton"
    class="general-title-textbody-display pa-3 elevation-4 rounded-lg text-uppercase d-flex justify-center align-center flex-column"
    :class="{ 'general-title-textbody-display-only': !isButton }"
    color="primary"
    :height="size"
    :width="size"
    :ripple="isButton"
  >
    <p class="title mt-0 mb-1">
      {{ componentProps.title }}
    </p>

    <p
      class="textbody flex-grow-1 d-flex align-center"
      :class="{ 'textbody-as-description': textbodyAsDescription, 'textbody-large': textbodyLarge }"
    >
      {{ componentProps.textbody }}
    </p>
  </v-card>

  <v-btn
    v-else
    color="primary"
    class="pa-3 rounded-lg d-flex justify-center align-center"
    :title="`${componentProps.title} ${$t('general_labels.button')}`"
    :elevation="disabled ? 0 : 4"
    :disabled="disabled"
    :size="size"
  >
    <p class="title mt-0 mb-1">
      {{ componentProps.title }}
    </p>

    <p class="textbody" :class="{ 'textbody-as-description': textbodyAsDescription }">
      {{ componentProps.textbody }}
    </p>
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

.title {
  font-size: 16px;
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
.textbody-as-description {
  font-size: 16px !important;
}
.textbody-large {
  font-size: 40px;
}
</style>
