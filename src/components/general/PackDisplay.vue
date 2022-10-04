<template>
  <div class="pack-display" :class="{ 'no-wrapper card': !hasWrapper }">
    <p class="pack-display-label">
      {{ packs.filter((p) => p.id === pack)[0].name }}
    </p>

    <div class="pack-items-list">
      <ul>
        <li
          v-for="(packItem, packIndex) in packs.filter((p) => p.id === pack)[0].items"
          :key="`pack-item-${packIndex}`"
        >
          {{ packItem }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
import packsJSON from '@/dataJSON/packsJSON.js';

export default {
  name: 'PackDisplay',
  props: {
    hasWrapper: {
      type: Boolean,
      required: false,
      default: false,
    },
    pack: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      packs: packsJSON,
    };
  },
};
</script>

<style lang="scss" scoped>
.pack-display {
  height: 250px !important;
  width: 200px !important;

  .pack-display-label {
    font-size: 28px;
    margin-top: 0;
    margin-bottom: 4px;
  }

  .pack-items-list {
    overflow: auto;
    max-height: 70%;
    margin-top: 16px;

    ul {
      margin: 0;
      padding-left: 24px;
      padding-right: 8px;

      li {
        text-align: left;
        font-size: 20px;
      }
    }
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(white, 0.7);
  }
}
.no-wrapper {
  background: var(--primary-color) !important;
}
</style>
