<script lang="ts" setup>
const props = defineProps<{
  tabLabels: string[];
}>();
</script>

<template>
  <div class="my-carousel flex-center-column">
    <div class="carousel-area rounded">
      <div v-for="tab in props.tabLabels" :key="`${tab}-carousel`">
        <slot :name="`slot-${tab}`"></slot>
      </div>
      <!-- <slot v-for="tab in props.tabLabels" :key="`${tab}-carousel`" :name="`slot-${tab}`"></slot> -->
    </div>

    <div class="tabs-area flex-center-row flex-wrap">
      <button
        v-for="tab in props.tabLabels"
        :key="`${tab}-tab`"
        class="tab ma-2 rounded-circle flex-center-row"
      >
        {{ tab }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.my-carousel {
  .carousel-area {
    height: 450px;
    width: 100%;
    background: $primary-background;
    overflow: auto;
  }

  .tabs-area {
    .tab {
      $size: 32px;

      height: $size;
      width: $size;
      background: $primary-background;
      border: none;
      color: $primary-text;
      padding-top: 2px;

      &:hover {
        @extend .button-hover;

        background: $primary;
      }
    }
  }
}
</style>
