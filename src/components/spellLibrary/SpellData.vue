<script lang="ts" setup>
import GeneralTitleTextbodyDisplay from '@/components/general/generalDisplays/GeneralTitleTextbodyDisplay.vue';
import GeneralTitleListbodyDisplay from '@/components/general/generalDisplays/GeneralTitleListbodyDisplay.vue';

import type { Spell } from '@/global-types';

export interface Props {
  spellData: Spell;
}
const componentProps = withDefaults(defineProps<Props>(), {});
</script>

<template>
  <section class="spell-data-area d-flex justify-center flex-wrap">
    <GeneralTitleTextbodyDisplay
      class="spell-data"
      :title="$t('spells.magic_school')"
      :textbody="(componentProps.spellData.school as string)"
    />

    <GeneralTitleTextbodyDisplay
      v-if="componentProps.spellData.ritual"
      class="spell-data"
      :title="$t('spells.ritual_spell.name')"
      :textbody="$t('spells.ritual_spell.description')"
    />

    <GeneralTitleTextbodyDisplay
      class="spell-data"
      :title="$t('spells.casting_time')"
      :textbody="
        (componentProps.spellData.castingTime?.description
          ? componentProps.spellData.castingTime.description
          : componentProps.spellData.castingTime) as string
      "
      :textbodyAsDescription="!!componentProps.spellData.castingTime?.description"
    />

    <GeneralTitleTextbodyDisplay
      v-if="componentProps.spellData.damage"
      class="spell-data"
      :title="$t('spells.damage')"
      :textbody="
        (componentProps.spellData.damage?.description
          ? componentProps.spellData.damage.description
          : componentProps.spellData.damage) as string
      "
      :textbodyAsDescription="!!componentProps.spellData.damage?.description"
    />

    <GeneralTitleTextbodyDisplay
      v-if="componentProps.spellData.healing"
      class="spell-data"
      :title="$t('spells.healing')"
      :textbody="
        (componentProps.spellData.healing?.description
          ? componentProps.spellData.healing.description
          : componentProps.spellData.healing) as string
      "
      :textbodyAsDescription="!!componentProps.spellData.healing?.description"
    />

    <GeneralTitleListbodyDisplay
      v-if="componentProps.spellData.components && componentProps.spellData.components.length > 0"
      class="spell-data"
      :title="$t('spells.components.title')"
      :list="componentProps.spellData.components"
    />

    <GeneralTitleTextbodyDisplay
      class="spell-data"
      :title="$t('spells.range')"
      :textbody="
        (componentProps.spellData.range?.description
          ? componentProps.spellData.range.description
          : componentProps.spellData.range) as string
      "
      :textbodyAsDescription="!!componentProps.spellData.range?.description"
    />

    <GeneralTitleTextbodyDisplay
      class="spell-data"
      :title="$t('spells.duration')"
      :textbody="
        (componentProps.spellData.duration?.description
          ? componentProps.spellData.duration.description
          : componentProps.spellData.duration) as string
      "
      :textbodyAsDescription="!!componentProps.spellData.duration?.description"
    />

    <div class="spell-description-area">
      <p
        v-for="(value, descriptionIndex) in componentProps.spellData.description"
        :key="`description-value-${descriptionIndex}`"
        class="spell-description"
      >
        {{ value }}
      </p>

      <table
        v-if="
          componentProps.spellData.descriptionTableHeaders &&
          componentProps.spellData.descriptionTableValues
        "
        class="spell-description-table"
      >
        <tr class="table-columns">
          <th
            v-for="(header, descriptionTableHeadersIndex) in componentProps.spellData
              .descriptionTableHeaders"
            :key="`table-header-${descriptionTableHeadersIndex}`"
          >
            {{ header }}
          </th>
        </tr>
        <tr
          v-for="(row, descriptionTableValuesIndex) in componentProps.spellData
            .descriptionTableValues"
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
      </table>

      <ul v-if="componentProps.spellData.descriptionList" class="spell-description-list">
        <li
          v-for="(value, descriptionListIndex) in componentProps.spellData.descriptionList"
          :key="`description-list-value-${descriptionListIndex}`"
          class="spell-description-list-value"
          :class="{ 'spell-description-list-empty-value': !value }"
        >
          {{ !value.values ? value : '' }}
          <span v-if="value.values">
            <b v-if="value.bold">{{ value.bold }}</b>
            <span
              v-for="(item, descriptionListValueIndex) in value.values"
              :key="`sub-value-${descriptionListValueIndex}`"
            >
              <ul v-if="typeof item === 'object'" class="spell-description-sublist">
                <li
                  v-for="(subValue, descriptionListValueItemIndex) in item"
                  :key="`description-sub-list-value-${descriptionListValueItemIndex}`"
                  class="spell-description-list-value"
                >
                  {{ subValue }}
                </li>
              </ul>
              <span v-else>
                {{ item }}
              </span>
            </span>
          </span>
        </li>
      </ul>

      <p
        v-for="(value, descriptionAfterIndex) in componentProps.spellData.descriptionAfter"
        :key="`description-value-after-${descriptionAfterIndex}`"
        class="spell-description"
      >
        {{ value }}
      </p>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.spell-data {
  margin: 12px;
}

//   .spell-description-area {
//     height: 250px;
//     width: 100%;
//     background: var(--primary-color);
//     border: solid 3px var(--primary-text-color);
//     border-radius: 8px;
//     margin: 16px 32px;
//     padding: 0 16px;
//     overflow: auto;

//     .spell-description {
//       font-size: 20px;
//       color: var(--primary-text-color);
//       white-space: pre-line;
//     }

//     .spell-description-table {
//       width: 100%;
//       margin-bottom: 32px;
//       border-collapse: collapse;

//       tr {
//         border: solid 2px var(--primary-text-color);

//         &:nth-child(even) {
//           background: var(--primary-color-lighter);
//         }
//       }

//       th,
//       td {
//         color: var(--primary-text-color);
//         text-align: left;
//         padding: 6px 8px;
//         font-size: 18px;
//       }
//     }

//     .spell-description-list {
//       font-size: 20px;
//       color: var(--primary-text-color);
//       margin-top: -12px;

//       .spell-description-list-value {
//         margin-bottom: 8px;
//         clear: both;
//       }
//       .spell-description-list-empty-value {
//         list-style-type: none;
//         margin-bottom: 32px;
//       }

//       .spell-description-sublist {
//         margin-top: 8px;
//         list-style-type: disc;
//       }
//     }
//   }
//   ::-webkit-scrollbar-thumb {
//     background: rgba(white, 0.7);
//   }

// @media (max-width: $phone) {
//   .spell-description-area {
//     margin: 8px 16px !important;
//   }
// }
</style>
