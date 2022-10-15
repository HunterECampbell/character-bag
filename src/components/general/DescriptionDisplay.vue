<template>
  <div class="description-area">
    <p
      v-for="(descriptionValue, descriptionIndex) in description"
      :key="`description-value-${descriptionIndex}`"
      class="description"
    >
      {{ descriptionValue }}
    </p>

    <ul v-if="descriptionList" class="description-list">
      <li
        v-for="(descriptionListValue, index) in descriptionList"
        :key="`description-list-value-${index}`"
        class="description-list-value"
        :class="{
          'description-list-empty-value': !descriptionListValue,
        }"
      >
        {{ !descriptionListValue.values ? descriptionListValue : '' }}
        <span v-if="descriptionListValue.values">
          <b v-if="descriptionListValue.bold">{{ value.bold }}</b>
          <span v-for="(item, valueIndex) in value.values" :key="`sub-value-${valueIndex}`">
            <span>{{ item }}</span>
          </span>
        </span>
      </li>
    </ul>

    <p
      v-for="(descriptionAfterValue, index) in descriptionAfter"
      :key="`description-value-after-${index}`"
      class="description"
    >
      {{ descriptionAfterValue }}
    </p>
  </div>
</template>

<script>
export default {
  name: 'DescriptionDisplay',
  props: {
    description: {
      type: Object,
      required: true,
    },
    descriptionAfter: {
      type: Object,
      required: false,
      default() {
        return {};
      },
    },
    descriptionList: {
      type: Object,
      required: false,
      default() {
        return {};
      },
    },
  },
};
</script>

<style lang="scss" scoped>
.description-area {
  height: 250px;
  background: var(--primary-color);
  border: solid 3px var(--primary-text-color);
  border-radius: 8px;
  margin: 16px 32px;
  padding: 0 16px;
  width: inherit;
  overflow: auto;

  .description {
    font-size: 20px;
    color: var(--primary-text-color);
    white-space: pre-line;
  }

  .description-list {
    font-size: 20px;
    color: var(--primary-text-color);
    margin-top: -12px;

    .description-list-value {
      margin-bottom: 8px;
      clear: both;
    }
  }
}
::-webkit-scrollbar-thumb {
  background: rgba(white, 0.7) !important;
}
</style>
