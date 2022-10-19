<script lang="ts" setup>
export interface Props {
  disabled?: boolean;
  isButton?: boolean;
  list: string[];
  title: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  isButton: false,
});

const size = '200px';
</script>

<template>
  <v-card
    v-if="!componentProps.isButton"
    color="primary"
    class="pa-3 elevation-4 rounded-lg d-flex justify-center align-center"
    :height="size"
    :width="size"
  >
    <p class="title mb-1 text-uppercase">
      {{ componentProps.title }}
    </p>

    <ul class="listbody-ul pl-4 overflow-auto">
      <li
        v-for="(item, index) in componentProps.list"
        :key="index"
        class="listbody-li text-uppercase"
      >
        {{ item }}
      </li>
    </ul>
  </v-card>

  <v-btn
    v-else
    color="primary"
    class="pa-3 rounded-lg d-flex justify-center align-center"
    :elevation="disabled ? 0 : 4"
    :disabled="disabled"
    :size="size"
  >
    <p class="title mt-0 mb-1">
      {{ componentProps.title }}
    </p>

    <ul class="listbody-ul pl-4 overflow-auto">
      <li v-for="(item, index) in componentProps.list" :key="index" class="listbody-li">
        {{ item }}
      </li>
    </ul>
  </v-btn>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

.title,
.listbody-ul {
  position: absolute;
}

.title,
.listbody-li {
  font-size: 16px;
  letter-spacing: 1px;
  line-height: 1.15;
  font-weight: bold;
  color: var(--primary-text-color);
}

.title {
  top: 12px;
}

.listbody-ul {
  top: 48px;
  width: 90%;
  max-height: 65%;

  .listbody-li {
    white-space: pre-line;
    text-align: left;
  }
}

::-webkit-scrollbar-thumb {
  background: rgba(white, 0.7) !important;
}
</style>
