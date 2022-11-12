<script lang="ts" setup>
import type { Description, DescriptionList } from '@/global-types';

export interface Props {
  description: Description;
  descriptionAfter?: Description;
  descriptionList?: DescriptionList;
  descriptionTableHeaders?: Description;
  descriptionTableValues?: Description;
}
const componentProps = withDefaults(defineProps<Props>(), {
  descriptionAfter: (): Description => {
    return {};
  },
  descriptionList: (): DescriptionList => {
    return {};
  },
  descriptionTableHeaders: (): Description => {
    return {};
  },
  descriptionTableValues: (): Description => {
    return {};
  },
});
</script>

<template>
  <v-card
    class="description-area py-3 px-4 mx-4 my-2 overflow-auto elevation-4 rounded-lg"
    color="primary"
    :height="
      Object.keys(componentProps?.descriptionTableHeaders).length &&
      Object.keys(componentProps?.descriptionTableValues).length
        ? '450px'
        : '250px'
    "
  >
    <p
      v-for="(descriptionValue, descriptionIndex) in componentProps.description"
      :key="`description-value-${descriptionIndex as number}`"
      class="description"
    >
      {{ descriptionValue }}
    </p>

    <v-table
      v-if="
        Object.keys(componentProps?.descriptionTableHeaders).length &&
        Object.keys(componentProps?.descriptionTableValues).length
      "
      class="description-table my-4"
    >
      <thead>
        <tr class="table-columns">
          <th
            v-for="(header, descriptionTableHeadersIndex) in componentProps.descriptionTableHeaders"
            :key="`table-header-${descriptionTableHeadersIndex}`"
          >
            {{ header }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(row, descriptionTableValuesIndex) in componentProps.descriptionTableValues"
          :key="`table-row-${descriptionTableValuesIndex}`"
          class="table-rows"
        >
          <td
            v-for="(item, descriptionTableValuesTDIndex) in row"
            :key="`table-data-${descriptionTableValuesTDIndex}`"
            class="table-data-item"
          >
            {{ item }}
          </td>
        </tr>
      </tbody>
    </v-table>

    <ul v-if="componentProps.descriptionList" class="description-list pl-8">
      <li
        v-for="(descriptionListValue, index) in componentProps.descriptionList"
        :key="`description-list-value-${index}`"
        class="description-list-value"
        :class="{
          'description-list-empty-value': !descriptionListValue,
        }"
      >
        {{ typeof descriptionListValue === 'string' ? descriptionListValue : '' }}
        <span v-if="typeof descriptionListValue === 'object'">
          <b v-if="descriptionListValue.bold">{{ descriptionListValue.bold }}</b>
          <span
            v-for="(item, valueIndex) in descriptionListValue.values"
            :key="`sub-value-${valueIndex}`"
          >
            <span>{{ item }}</span>
          </span>
        </span>
      </li>
    </ul>

    <p
      v-for="(descriptionAfterValue, index) in componentProps.descriptionAfter"
      :key="`description-value-after-${index}`"
      class="description"
    >
      {{ descriptionAfterValue }}
    </p>
  </v-card>
</template>

<style lang="scss" scoped>
.description-area {
  width: inherit;
  border: solid 4px var(--primary-text-color);

  p,
  li {
    color: var(--primary-text-color);
    font-size: 20px;
  }
}
::-webkit-scrollbar-thumb {
  background: rgba(white, 0.7) !important;
}
</style>
