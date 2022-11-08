<script lang="ts" setup>
import packsJSON from '@/dataJSON/packsJSON';

export interface Props {
  disabled?: boolean;
  displayOnly?: boolean;
  packID: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  displayOnly: false,
});

const packs = packsJSON;
</script>

<template>
  <v-btn
    class="pack-display pa-3 rounded-lg"
    :class="{ 'pack-display-only': componentProps.displayOnly }"
    :elevation="componentProps.disabled ? 0 : 4"
    :disabled="componentProps.disabled"
    color="primary"
    height="275px"
    width="225px"
    :ripple="!componentProps.displayOnly"
  >
    <div class="d-flex flex-column">
      <p class="pack-title mb-3">
        {{ packs.filter((p) => p.id === componentProps.packID)[0].name }}
      </p>

      <ul class="pack-ul pl-4 overflow-auto flex-grow-1">
        <li
          v-for="(packItem, packIndex) in packs.filter((p) => p.id === componentProps.packID)[0]
            .items"
          :key="`pack-item-${packIndex}`"
          class="pack-li"
        >
          {{ packItem }}
        </li>
      </ul>
    </div>
  </v-btn>
</template>

<style lang="scss" scoped>
.pack-display-only {
  cursor: default;

  &::before {
    color: transparent;
  }

  &:hover {
    color: var(--primary-color) !important;
  }
}

.pack-title,
.pack-li {
  letter-spacing: 1px;
  line-height: 1.15;
  font-weight: bold;
  color: var(--primary-text-color);
}

.pack-title {
  font-size: 18px;
  white-space: pre-wrap;
}

.pack-ul {
  max-height: 195px;

  .pack-li {
    font-size: 16px;
  }
}

.pack-title {
  top: 12px;
}

.pack-li {
  white-space: pre-line;
  text-align: left;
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
