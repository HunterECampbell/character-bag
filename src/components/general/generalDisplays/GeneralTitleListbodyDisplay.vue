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
    class="pa-3 elevation-4 rounded-lg d-flex justify-start align-center flex-column"
    :height="size"
    :width="size"
  >
    <p class="title mb-3 text-uppercase">
      {{ componentProps.title }}
    </p>

    <ul class="listbody-ul pl-4 overflow-auto flex-grow-1">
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
    class="pa-3 rounded-lg"
    :elevation="disabled ? 0 : 4"
    :disabled="disabled"
    :size="size"
  >
    <div class="d-flex flex-column">
      <p class="title mt-0 mb-3">
        {{ componentProps.title }}
      </p>

      <ul class="listbody-ul pl-4 overflow-auto flex-grow-1">
        <li v-for="(item, index) in componentProps.list" :key="index" class="listbody-li">
          {{ item }}
        </li>
      </ul>
    </div>
  </v-btn>
</template>

<style lang="scss" scoped>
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
  width: 90%;

  .listbody-li {
    white-space: pre-line;
    text-align: left;
  }
}

::-webkit-scrollbar-thumb {
  background: rgba(white, 0.7) !important;
}

::v-deep(.v-btn__content) {
  height: 100%;
  display: flex;
  align-items: start;
}
</style>
