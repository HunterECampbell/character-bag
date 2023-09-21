<script lang="ts" setup>
const props = defineProps<{
  tabLabels: string[];
}>();

const scrollHorizontallyIntoView = (elementStr: string) => {
  const element: Element | null = document.getElementById(elementStr);
  element?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};
</script>

<template>
  <div class="my-carousel flex-center-column">
    <div class="carousel-area rounded flex">
      <div
        v-for="tab in props.tabLabels"
        :id="`slot-${tab}`"
        :key="`${tab}-carousel`"
        class="carousel-card rounded flex-center-row"
      >
        <slot :name="`slot-${tab}`"></slot>
      </div>
    </div>

    <div class="tabs-area flex-center-row flex-wrap">
      <button
        v-for="tab in props.tabLabels"
        :key="`${tab}-tab`"
        class="tab ma-2 rounded-circle flex-center-row flex-wrap"
        @click="scrollHorizontallyIntoView(`slot-${tab}`)"
      >
        {{ tab }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.my-carousel {
  overflow: hidden;
  width: 100%;

  .carousel-area {
    $height: 450px;

    max-height: $height;
    height: $height;
    width: 100%;
    background: $secondary-background;
    overflow: auto;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
    overflow-x: auto;

    .carousel-card {
      scroll-snap-align: start;
      flex-shrink: 0;
      width: 100%;
      height: 100%;
      margin-right: 50px;
      background: $primary-background;
      transform-origin: center center;
      transform: scale(1);
      transition: transform 0.5s;
      position: relative;
    }
  }

  .tabs-area {
    .tab {
      $size: 32px;

      height: $size;
      width: $size;
      background: $primary-background;
      border: none;
      color: $primary-text;
      text-decoration: none;

      &:hover {
        @extend .button-hover;

        background: $primary;
      }
    }
  }
}
</style>
