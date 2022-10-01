<template>
  <div class="weapon-display" :class="{ 'no-wrapper card': !hasWrapper }">
    <div class="icons-area">
      <div class="left-icon-area">
        <mdicon v-if="proficient" class="proficient-icon" name="star" />
        <div v-if="proficient" class="tooltip">
          {{ $t('general_labels.proficient') }}
        </div>

        <mdicon v-if="equipped" class="equipped-icon" name="check-bold" />
        <div v-if="equipped" class="tooltip">
          {{ $t('general_labels.equipped') }}
        </div>
      </div>

      <div class="right-icon-area">
        <SimpleMeleeIcon
          v-if="weaponData.weaponType === $t('weapons.types.simple_melee')"
          class="simple-melee-icon custom-weapon-icon"
        />
        <div v-if="weaponData.weaponType === $t('weapons.types.simple_melee')" class="tooltip">
          {{ $t('weapons.types.simple_melee') }}
        </div>

        <MartialMeleeIcon
          v-if="weaponData.weaponType === $t('weapons.types.martial_melee')"
          class="martial-melee-icon custom-weapon-icon"
        />
        <div v-if="weaponData.weaponType === $t('weapons.types.martial_melee')" class="tooltip">
          {{ $t('weapons.types.martial_melee') }}
        </div>

        <SimpleRangedIcon
          v-if="weaponData.weaponType === $t('weapons.types.simple_ranged')"
          class="simple-ranged-icon custom-weapon-icon"
        />
        <div v-if="weaponData.weaponType === $t('weapons.types.simple_ranged')" class="tooltip">
          {{ $t('weapons.types.simple_ranged') }}
        </div>

        <MartialRangedIcon
          v-if="weaponData.weaponType === $t('weapons.types.martial_ranged')"
          class="martial-ranged-icon custom-weapon-icon"
        />
        <div v-if="weaponData.weaponType === $t('weapons.types.martial_ranged')" class="tooltip">
          {{ $t('weapons.types.martial_ranged') }}
        </div>
      </div>
    </div>

    <div class="scroll-area">
      <div class="main-details-area">
        <h1 class="weapon-name">{{ weaponData.name }}</h1>
        <h2 class="weapon-damage">{{ weaponData.damage }}</h2>
        <p class="weapon-damage-type">({{ weaponData.damageType }})</p>
      </div>

      <div v-if="weaponData.range" class="range-area">
        <p class="range-title">{{ $t('general_labels.range') }}</p>
        <p class="range-value">{{ weaponData.range }}</p>
      </div>

      <div class="properties-area">
        <p class="properties-title">{{ $t('weapons.properties.title') }}:</p>
        <ul class="properties-list">
          <li v-if="weaponData.properties.length === 0" class="properties-item">
            {{ $t('general_labels.none') }}
          </li>
          <li
            v-for="(item, key) in weaponData.properties"
            v-else
            :key="key"
            class="properties-item"
          >
            {{ item }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script>
import MartialMeleeIcon from '@/assets/icons/WeaponIcons/MartialMeleeIcon.vue';
import MartialRangedIcon from '@/assets/icons/WeaponIcons/MartialRangedIcon.vue';
import SimpleMeleeIcon from '@/assets/icons/WeaponIcons/SimpleMeleeIcon.vue';
import SimpleRangedIcon from '@/assets/icons/WeaponIcons/SimpleRangedIcon.vue';

export default {
  name: 'WeaponDisplay',
  components: {
    MartialMeleeIcon,
    MartialRangedIcon,
    SimpleMeleeIcon,
    SimpleRangedIcon,
  },
  props: {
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
    proficient: {
      type: Boolean,
      required: false,
      default: false,
    },
    weaponData: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.weapon-display {
  height: 250px !important;
  max-height: 250px !important;
  min-height: 250px !important;
  width: 210px !important;
  max-width: 210px !important;
  min-width: 210px !important;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  position: relative;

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

    .right-icon-area {
      margin-right: 10px;
      display: flex;
      position: absolute;
      right: 0;
      top: 4px;

      .tooltip {
        width: 175px;
        position: absolute;
        margin-top: 28px;
        right: -9px;
      }

      .custom-weapon-icon {
        cursor: pointer;
        height: 24px;

        ::v-deep path {
          fill: var(--primary-text-color);
        }
      }

      .simple-melee-icon {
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
      .simple-ranged-icon {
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
      .martial-melee-icon {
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
      .martial-ranged-icon {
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
      .martial-melee-icon {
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

  .scroll-area {
    overflow: auto;
    margin-top: 30%;
    padding: 0 8px;

    .main-details-area {
      margin-bottom: 16px;

      .weapon-name,
      .weapon-damage,
      .weapon-damage-type {
        text-align: center;
        color: var(--primary-text-color);
        margin: 0;
      }

      .weapon-name {
        font-size: 28px;
      }

      .weapon-damage {
        font-size: 36px;
      }

      .weapon-damage-type {
        font-size: 16px;
      }
    }

    .range-area {
      margin-bottom: 16px;
      text-align: center;
      font-weight: bold;

      .range-title {
        font-size: 20px;
        margin: 0;
      }

      .range-value {
        font-size: 24px;
        margin: 0;
      }
    }

    .properties-area {
      width: 190px;

      .properties-title {
        font-size: 20px;
        font-weight: bold;
        text-align: left;
        margin-bottom: 8px;
        margin-top: 0;
      }

      .properties-list {
        padding: 0 24px;
        margin: 0;

        .properties-item {
          font-size: 18px;
          text-align: left;
          color: var(--primary-text-color);
        }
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

@media (max-width: $phone) {
  .weapon-display {
    width: 200px !important;
    max-width: 200px !important;
    min-width: 200px !important;

    .scroll-area {
      padding: 0;
    }
  }
}
</style>
