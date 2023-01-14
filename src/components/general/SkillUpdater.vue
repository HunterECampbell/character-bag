<script lang="ts" setup>
import { mdiMinus, mdiPlus } from '@mdi/js';

export interface Props {
  skill: string;
  value: number;
  disabled?: boolean;
  disabledMinus?: boolean;
  disabledPlus?: boolean;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  disabledMinus: false,
  disabledPlus: false,
});

const emit = defineEmits(['decremented', 'incremented']);

const size = '200px';
</script>

<template>
  <v-card
    class="skill-updater pa-3 rounded-lg d-flex flex-column"
    :color="componentProps.disabled ? 'disabled' : 'primary'"
    :elevation="componentProps.disabled ? 0 : 4"
    :height="size"
    :width="size"
  >
    <h1 class="skill-label">
      {{ componentProps.skill }}
    </h1>
    <div class="flex-grow-1 d-flex align-center justify-center">
      <h2 class="skill-value">
        {{ componentProps.value }}
      </h2>
    </div>

    <div class="updater-area d-flex justify-space-between">
      <v-btn
        class="icon-button minus-button"
        :title="`${componentProps.skill} ${$t(
          'character_creation.races.modal.buttons.titles.skill_minus',
        )}`"
        color="secondary"
        :icon="mdiMinus"
        :disabled="componentProps.disabledMinus"
        @click="emit('decremented')"
      />
      <v-btn
        class="icon-button plus-button"
        :title="`${componentProps.skill} ${$t(
          'character_creation.races.modal.buttons.titles.skill_plus',
        )}`"
        color="secondary"
        :icon="mdiPlus"
        :disabled="componentProps.disabledPlus"
        @click="emit('incremented')"
      />
    </div>
  </v-card>
</template>

<style lang="scss" scoped>
.skill-label,
.skill-value {
  color: var(--primary-text-color);
}

.skill-label {
  font-size: 18px;
  font-weight: bold;
}

.skill-value {
  font-size: 48px;
}

.icon-button {
  ::v-deep(svg) {
    fill: var(--secondary-text-color);
  }
}

::v-deep(.v-btn--disabled) {
  opacity: 0.26;
  background: rgb(var(--v-theme-secondary)) !important;
}
</style>
