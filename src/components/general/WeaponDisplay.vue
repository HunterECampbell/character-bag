<template>
  <div class="weapon-display" :class="{ 'no-wrapper card': !hasWrapper }">
    <div class="icons-area">
      <div class="left-icon-area">
        <mdicon v-if="proficient" class="proficient-icon" name="star" />
        <div class="tooltip">
          {{ $t('general_labels.proficient') }}
        </div>

        <mdicon v-if="equipped" class="equipped-icon" name="check-bold" />
        <div class="tooltip">
          {{ $t('general_labels.equipped') }}
        </div>
      </div>
    </div>

    <div class="main-details-area">
      <h1 class="weapon-name">{{ name }}</h1>
      <h2 class="weapon-damage">{{ damage }} {{ damageType }}</h2>
    </div>

    <div class="properties-area">
      <p class="properties-title">{{ $t('weapons.properties.title') }}:</p>
      <ul class="properties-list">
        <li v-if="properties.length === 0" class="properties-item">
          {{ $t('general_labels.none') }}
        </li>
        <li v-for="(item, key) in properties" v-else :key="key" class="properties-item">
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WeaponDisplay',
  props: {
    damage: {
      type: String,
      required: true,
    },
    damageType: {
      type: String,
      required: true,
    },
    equipped: {
      type: Boolean,
      required: false,
      default: false,
    },
    hasWrapper: {
      type: Boolean,
      required: false,
      default: false,
    },
    name: {
      type: String,
      required: true,
    },
    proficient: {
      type: Boolean,
      required: false,
      default: false,
    },
    properties: {
      type: Array,
      required: false,
      default: () => [],
    },
  },
};
</script>

<style lang="scss" scoped>
.weapon-display {
  height: 275px !important;
  width: 175px !important;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  margin: 0 auto; // !! Remove

  .icons-area {
    position: absolute;
    width: 100%;
    top: 8px;

    .left-icon-area {
      text-align: left;
      margin-left: 8px;
      display: flex;

      .tooltip {
        width: 100px;
        position: absolute;
        margin-top: 28px;
        margin-left: 2px;
      }
      .proficient-icon {
        cursor: pointer;
        padding-right: 4px;

        &:hover + .tooltip {
          visibility: visible;
          animation: fade-in 0.3s;
          animation-fill-mode: forwards;
        }
        &:not(:hover) + .tooltip {
          animation: fade-out 0.3s;
          animation-fill-mode: forwards;
        }

        ~ .equipped-icon {
          + .tooltip {
            margin-left: 29px;
          }
        }
      }
      .equipped-icon {
        cursor: pointer;

        &:hover + .tooltip {
          visibility: visible;
          animation: fade-in 0.3s;
          animation-fill-mode: forwards;
        }
        &:not(:hover) + .tooltip {
          animation: fade-out 0.3s;
          animation-fill-mode: forwards;
        }
      }
    }
  }

  .main-details-area {
    margin-top: 24px;

    .weapon-name,
    .weapon-damage {
      text-align: center;
      color: var(--primary-text-color);
      margin: 0;
    }
  }

  .properties-area {
    width: 100%;
    margin-top: 4px;

    .properties-title {
      font-size: 20px;
      font-weight: bold;
      text-align: left;
      margin-bottom: 8px;
    }

    .properties-list {
      padding: 0 24px;
      margin: 0;

      .properties-item {
        font-size: 18px;
      }
    }
  }
}

.no-wrapper {
  background: var(--primary-color) !important;
}
</style>
