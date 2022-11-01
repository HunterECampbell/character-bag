<script lang="ts" setup>
import packsJSON from '@/dataJSON/packsJSON';

export interface Props {
  disabled?: boolean;
  isButton?: boolean;
  packID: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  isButton: false,
});

const packs = packsJSON;
</script>

<template>
  <v-card
    v-if="!componentProps.isButton"
    class="pa-3 elevation-4 rounded-lg text-uppercase d-flex justify-center align-center flex-column"
    color="primary"
    height="275px"
    width="225px"
  >
    <div class="d-flex flex-column">
      <p class="pack-title mb-3 text-center text-uppercase">
        {{ packs.filter((p) => p.id === packID)[0].name }}
      </p>

      <ul class="pack-ul pl-4 overflow-auto flex-grow-1">
        <li
          v-for="(packItem, packIndex) in packs.filter((p) => p.id === packID)[0].items"
          :key="`pack-item-${packIndex}`"
          class="pack-li"
        >
          {{ packItem }}
        </li>
      </ul>
    </div>
  </v-card>

  <v-btn
    v-else
    class="pa-3 rounded-lg"
    :elevation="disabled ? 0 : 4"
    :disabled="disabled"
    color="primary"
    height="275px"
    width="225px"
  >
    <div class="d-flex flex-column">
      <p class="pack-title mt-4 mb-3">
        {{ packs.filter((p) => p.id === packID)[0].name }}
      </p>

      <ul class="pack-ul pl-4 overflow-auto flex-grow-1">
        <li
          v-for="(packItem, packIndex) in packs.filter((p) => p.id === packID)[0].items"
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
.pack-title,
.pack-li {
  letter-spacing: 1px;
  line-height: 1.15;
  font-weight: bold;
  color: var(--primary-text-color);
}

.pack-title {
  font-size: 18px;
}

.pack-li {
  font-size: 16px;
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
