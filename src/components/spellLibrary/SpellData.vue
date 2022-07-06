<template>
  <section class="spell-data-area">
    <div class="spell-data card">
      <p class="spell-data-title">
        {{ $t('spells.magic_school') }}
      </p>
      <p class="spell-data-text">
        {{ spellData.school }}
      </p>
    </div>

    <div
      v-if="spellData.ritual"
      class="spell-data card"
    >
      <p class="spell-data-title">
        {{ $t('spells.ritual_spell.name') }}
      </p>
      <p class="spell-data-value-number-string spell-data-description">
        {{ $t('spells.ritual_spell.description') }}
      </p>
    </div>

    <div class="spell-data card">
      <p class="spell-data-title">
        {{ $t('spells.casting_time') }}
      </p>
      <p
        class="spell-data-value-number-string"
        :class="{ 'spell-data-description': spellData.castingTime.description }"
      >
        {{
          spellData.castingTime.description
            ? spellData.castingTime.description
            : spellData.castingTime
        }}
      </p>
    </div>

    <div
      v-if="spellData.damage"
      class="spell-data card"
    >
      <p class="spell-data-title">
        {{ $t('spells.damage') }}
      </p>
      <p
        class="spell-data-value-number-string"
        :class="{ 'spell-data-description': spellData.damage.description }"
      >
        {{ spellData.damage.description ? spellData.damage.description : spellData.damage }}
      </p>
    </div>

    <div
      v-if="spellData.healing"
      class="spell-data card"
    >
      <p class="spell-data-title">
        {{ $t('spells.healing') }}
      </p>
      <p
        class="spell-data-value-number-string"
        :class="{ 'spell-data-description': spellData.healing.description }"
      >
        {{ spellData.healing.description ? spellData.healing.description : spellData.healing }}
      </p>
    </div>

    <div
      v-if="spellData.components && spellData.components.length > 0"
      class="spell-data card"
    >
      <p class="spell-data-title">
        {{ $t('spells.components.title') }}
      </p>
      <div class="components-area">
        <li
          v-for="(component, componentsIndex) in spellData.components"
          :key="componentsIndex"
          class="spell-data-value-list"
        >
          {{ component }}
        </li>
      </div>
    </div>

    <div class="spell-data card">
      <p class="spell-data-title">
        {{ $t('spells.range') }}
      </p>
      <p
        class="spell-data-value-number-string"
        :class="{ 'spell-data-description': spellData.range.description }"
      >
        {{ spellData.range.description ? spellData.range.description : spellData.range }}
      </p>
    </div>

    <div class="spell-data card">
      <p class="spell-data-title">
        {{ $t('spells.duration') }}
      </p>
      <p
        class="spell-data-value-number-string"
        :class="{ 'spell-data-description': spellData.duration.description }"
      >
        {{ spellData.duration.description ? spellData.duration.description : spellData.duration }}
      </p>
    </div>

    <div class="spell-description-area">
      <p
        v-for="(value, descriptionIndex) in spellData.description"
        :key="`description-value-${descriptionIndex}`"
        class="spell-description"
      >
        {{ value }}
      </p>

      <table
        v-if="spellData.descriptionTableHeaders && spellData.descriptionTableValues"
        class="spell-description-table"
      >
        <tr class="table-columns">
          <th
            v-for="(header, descriptionTableHeadersIndex) in spellData.descriptionTableHeaders"
            :key="`table-header-${descriptionTableHeadersIndex}`"
          >
            {{ header }}
          </th>
        </tr>
        <tr
          v-for="(row, descriptionTableValuesIndex) in spellData.descriptionTableValues"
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

      <ul
        v-if="spellData.descriptionList"
        class="spell-description-list"
      >
        <li
          v-for="(value, descriptionListIndex) in spellData.descriptionList"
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
              <ul
                v-if="typeof item === 'object'"
                class="spell-description-sublist"
              >
                <li
                  v-for="(subValue, descriptionListValueItemIndex) in item"
                  :key="`description-sub-list-value-${descriptionListValueItemIndex}`"
                  class="spell-description-list-value"
                >
                  {{ subValue }}
                </li>
              </ul>
              <span v-else>{{ item }}</span>
            </span>
          </span>
        </li>
      </ul>

      <p
        v-for="(value, descriptionAfterIndex) in spellData.descriptionAfter"
        :key="`description-value-after-${descriptionAfterIndex}`"
        class="spell-description"
      >
        {{ value }}
      </p>
    </div>
  </section>
</template>

<script>
export default {
  name: 'RacialTraits',
  props: {
    spellData: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.spell-data-area {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;

  .spell-data {
    display: flex;
    flex-direction: column;
    text-align: center;
    background: var(--primary-color-transparent);
    height: 175px;
    width: 175px;
    margin: 12px;

    .spell-data-title {
      font-size: 28px;
      margin-top: 0;
      margin-bottom: 4px;
    }

    .components-area {
      overflow: auto;
    }

    .spell-data-description {
      font-size: 24px !important;
    }
    .spell-data-text {
      font-size: 28px;
      margin: auto;
    }
    .spell-data-value-number-string {
      font-size: 36px;
      margin: auto;
      overflow: auto;
    }
    .spell-data-value-list {
      font-size: 20px;
      text-align: left;
      padding-right: 4px;
    }
  }

  .spell-description-area {
    height: 250px;
    width: 100%;
    background: var(--primary-color);
    border: solid 3px var(--primary-text-color);
    border-radius: 8px;
    margin: 16px 32px;
    padding: 0 16px;
    overflow: auto;

    .spell-description {
      font-size: 20px;
      color: var(--primary-text-color);
      white-space: pre-line;
    }

    .spell-description-table {
      width: 100%;
      margin-bottom: 32px;
      border-collapse: collapse;

      tr {
        border: solid 2px var(--primary-text-color);

        &:nth-child(even) {
          background: var(--primary-color-lighter);
        }
      }

      th,
      td {
        color: var(--primary-text-color);
        text-align: left;
        padding: 6px 8px;
        font-size: 18px;
      }
    }

    .spell-description-list {
      font-size: 20px;
      color: var(--primary-text-color);
      margin-top: -12px;

      .spell-description-list-value {
        margin-bottom: 8px;
        clear: both;
      }
      .spell-description-list-empty-value {
        list-style-type: none;
        margin-bottom: 32px;
      }

      .spell-description-sublist {
        margin-top: 8px;
        list-style-type: disc;
      }
    }
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(white, 0.7);
  }
}

@media (max-width: $phone) {
  .spell-description-area {
    margin: 8px 16px !important;
  }
}
</style>
