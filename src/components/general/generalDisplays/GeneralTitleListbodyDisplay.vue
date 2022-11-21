<script lang="ts" setup>
export interface Props {
  list: string[];
  title: string;
  disabled?: boolean;
  isButton?: boolean;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  isButton: false,
});

const size = '200px';
</script>

<template>
  <v-btn
    class="general-title-listbody-display pa-3 rounded-lg"
    :class="{ 'general-title-listbody-display-only': !componentProps.isButton }"
    color="primary"
    :elevation="componentProps.disabled ? 0 : 4"
    :disabled="componentProps.disabled"
    :size="size"
    :ripple="componentProps.isButton"
  >
    <div class="btn-body d-flex flex-column">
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
.general-title-listbody-display-only {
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
  width: calc(200px - 24px);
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
  max-height: 144px;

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
