<script lang="ts" setup>
import type { InputType } from '@/types';

import MyInput from './MyInput.vue';

const emit = defineEmits(['blur', 'input-update']);
const props = defineProps<{
  label: string;
  displayValue?: string | number;
  inputType?: InputType;
  max?: string;
  min?: string;
  progress?: number;
  useInput?: boolean;
}>();

const emitBlur = (): void => {
  emit('blur');
};
const emitInputUpdate = (value: string): void => {
  emit('input-update', value);
};
</script>

<template>
  <div class="my-progress-circular flex-center-column">
    <p class="progress-circular-label mt-0 mb-2">{{ props.label }}</p>

    <div class="progress-bar-area">
      <div class="progress-bar-outer pa-3 flex-center-row">
        <div class="progress-bar-inner">
          <p v-if="!props.useInput" class="progress-display-value my-0">{{ props.displayValue }}</p>
          <div
            v-if="props.useInput && props.inputType && props.displayValue"
            class="progress-input-area"
          >
            <my-input
              class="progress-input"
              :value="props.displayValue.toString()"
              :type="props.inputType"
              :title="props.label"
              :max="max"
              :min="min"
              name=""
              large
              @blur="emitBlur"
              @input="emitInputUpdate"
            />
          </div>
        </div>
      </div>
      <svg v-if="props.progress" class="circle-area">
        <circle
          class="circle"
          cx="87"
          cy="87"
          r="81"
          stroke-linecap="round"
          :stroke-dashoffset="600 - 506 * props.progress"
        />
      </svg>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.my-progress-circular {
  .progress-circular-label {
    font-size: 24px;
  }

  .progress-bar-area {
    position: relative;

    $progress-bar-size: 150px;
    .progress-bar-outer {
      @extend .rounded-circle;

      height: $progress-bar-size;
      width: $progress-bar-size;
      background: $primary-background;

      .progress-bar-inner {
        @extend .rounded-circle;

        height: $progress-bar-size;
        width: $progress-bar-size;
        background: $secondary-background;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1;
      }

      .progress-display-value {
        font-size: 40px;
      }

      .progress-input-area {
        width: calc($progress-bar-size - 32px);

        .progress-input ::v-deep(.my-input) {
          text-align: center;
          padding-left: 27px;
        }
      }
    }

    $circle-area-size: 174px;
    .circle-area {
      height: $circle-area-size;
      width: $circle-area-size;
      position: absolute;
      left: 0;
      top: 0;
      transform: rotate(-90deg);

      .circle {
        fill: none;
        stroke: $primary;
        stroke-width: 12px;
        stroke-dasharray: 600;
        transition: 0.5s linear;
      }
    }
  }
}

@media (max-width: $tablet) {
  .progress-input ::v-deep(.my-input) {
    padding-left: 14px !important;
  }
}

@media (max-height: $tablet) {
  .progress-input ::v-deep(.my-input) {
    padding-left: 14px !important;
  }
}
</style>
