<script lang="ts" setup>
const props = defineProps<{
  displayValue: string | number;
  label: string;
  progress?: number;
}>();
</script>

<template>
  <div class="my-progress-circular">
    <p class="progress-circular-label mt-0 mb-2">{{ props.label }}</p>

    <div class="progress-bar-area">
      <div class="progress-bar-outer flex-center-row">
        <div class="progress-bar-inner">
          <p class="progress-display-value">{{ props.displayValue }}</p>
        </div>
      </div>
      <svg v-if="props.progress" class="circle-area">
        <defs>
          <linearGradient id="gradient-color">
            <stop offset="0%" stop-color="red" />
            <stop offset="100%" stop-color="orange" />
          </linearGradient>
        </defs>
        <circle
          class="circle"
          cx="104"
          cy="104"
          r="95.5"
          stroke-linecap="round"
          :stroke-dashoffset="600 - 600 * (props.progress / 100)"
        />
      </svg>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.my-progress-circular {
  .progress-circular-label {
    font-size: 20px;
  }

  .progress-bar-area {
    position: relative;

    $progress-bar-size: 175px;
    .progress-bar-outer {
      @extend .rounded-circle;

      height: $progress-bar-size;
      width: $progress-bar-size;
      background: $primary-background;
      padding: 16px;

      .progress-bar-inner {
        @extend .rounded-circle;

        height: $progress-bar-size;
        width: $progress-bar-size;
        background: $secondary-background;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .progress-display-value {
        font-size: 32px;
      }
    }

    $circle-area-size: 209px;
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
        stroke-width: 16px;
        stroke-dasharray: 600;
        // stroke-dashoffset: 600;
        transition: 1s linear;
      }
    }
  }
}
</style>
