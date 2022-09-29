<template>
  <div class="armor-display" :class="{ 'no-wrapper card': !hasWrapper }">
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
        <mdicon
          v-if="armorDetails.stealthDisadvantage"
          class="stealth-disadvantage-icon"
          name="earHearing"
        />
        <div v-if="armorDetails.stealthDisadvantage" class="tooltip">
          {{ $t('skills.stealth') }} {{ $t('general_labels.disadvantage') }}
        </div>

        <LightWeightIcon
          v-if="armorDetails.armorType === $t('armors.types.light_armor')"
          class="light-armor-icon custom-armor-icon"
        />
        <div v-if="armorDetails.armorType === $t('armors.types.light_armor')" class="tooltip">
          {{ $t('armors.types.light_armor') }}
        </div>

        <MediumWeightIcon
          v-if="armorDetails.armorType === $t('armors.types.medium_armor')"
          class="medium-armor-icon custom-armor-icon"
        />
        <div v-if="armorDetails.armorType === $t('armors.types.medium_armor')" class="tooltip">
          {{ $t('armors.types.medium_armor') }}
        </div>

        <HeavyWeightIcon
          v-if="armorDetails.armorType === $t('armors.types.heavy_armor')"
          class="heavy-armor-icon custom-armor-icon"
        />
        <div v-if="armorDetails.armorType === $t('armors.types.heavy_armor')" class="tooltip">
          {{ $t('armors.types.heavy_armor') }}
        </div>

        <mdicon
          v-if="armorDetails.armorType === $t('armors.types.shields')"
          class="shield-icon"
          name="shield"
        />
        <div v-if="armorDetails.armorType === $t('armors.types.shields')" class="tooltip">
          {{ $t('armors.types.shield') }}
        </div>

        <NonmetalShieldIcon
          v-if="armorDetails.armorType === $t('armors.types.nonmetal_shields')"
          class="nonmetal-shield-icon custom-armor-icon"
        />
        <div v-if="armorDetails.armorType === $t('armors.types.nonmetal_shields')" class="tooltip">
          {{ $t('armors.types.nonmetal_shield') }}
        </div>
      </div>
    </div>

    <div class="scroll-area">
      <div class="main-details-area">
        <h1 class="armor-name">{{ armorDetails.name }}</h1>
        <h2 class="armor-total-ac">{{ TotalAC }} {{ $t('stats.abbreviated.armor_class') }}</h2>
        <p class="armor-ac-calculation-example">
          ({{ armorDetails.armorClass }} {{ dexterity >= 0 ? '+' : '-' }}
          {{ dexterityDisplayValue }}
          {{ $t('stats.abbreviated.dexterity') }})
        </p>
      </div>

      <div v-if="armorDetails.requiredStrength" class="strength-area">
        <p class="strength-title">
          {{ $t('general_labels.required') }} {{ $t('stats.abbreviated.strength') }}
        </p>
        <p class="strength-value">{{ armorDetails.requiredStrength }}</p>
      </div>

      <div class="don-doff-area">
        <div class="don-area">
          <p class="don-doff-title don-title">{{ $t('armors.don_time') }}</p>
          <div class="tooltip">
            {{ $t('armors.descriptions.don') }}
          </div>
          <p class="don-doff-value">{{ armorDetails.donTime }}</p>
        </div>
        <div class="vertical-divider" />
        <div class="doff-area">
          <p class="don-doff-title doff-title">{{ $t('armors.doff_time') }}</p>
          <div class="tooltip">
            {{ $t('armors.descriptions.doff') }}
          </div>
          <p class="don-doff-value">{{ armorDetails.doffTime }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import HeavyWeightIcon from '@/assets/icons/WeightIcons/HeavyWeightIcon.vue';
import LightWeightIcon from '@/assets/icons/WeightIcons/LightWeightIcon.vue';
import MediumWeightIcon from '@/assets/icons/WeightIcons/MediumWeightIcon.vue';
import NonmetalShieldIcon from '@/assets/icons/ArmorIcons/NonmetalShieldIcon.vue';

export default {
  name: 'ArmorDisplay',
  components: {
    HeavyWeightIcon,
    LightWeightIcon,
    MediumWeightIcon,
    NonmetalShieldIcon,
  },
  props: {
    armorDetails: {
      type: Object,
      required: true,
    },
    dexterity: {
      type: Number,
      required: false,
      default: 0,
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
    proficient: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  computed: {
    dexterityDisplayValue() {
      let dexDisplayValue = this.armorDetails.armorClassWithDex ? this.dexterity : 0;

      if (this.armorDetails.dexMax)
        dexDisplayValue =
          this.armorDetails.dexMax && this.armorDetails.dexMax >= this.dexterity
            ? Math.abs(this.dexterity)
            : this.armorDetails.dexMax;

      return dexDisplayValue;
    },
    isAShield() {
      return (
        this.armorDetails.armorType === this.$t('armors.types.shields') ||
        this.armorDetails.armorType === this.$t('armors.types.nonmetal_shields')
      );
    },
    TotalAC() {
      let AC = this.armorDetails.armorClass;

      if (this.armorDetails.armorClassWithDex) {
        if (this.armorDetails.dexMax)
          AC +=
            this.armorDetails.dexMax >= this.dexterity ? this.dexterity : this.armorDetails.dexMax;
        else AC += this.armorDetails.dexMax;
      }

      if (this.isAShield) AC = `+${AC}`;

      return AC;
    },
  },
};
</script>

<style lang="scss" scoped>
.armor-display {
  height: 225px !important;
  max-height: 225px !important;
  min-height: 225px !important;
  width: 200px !important;
  max-width: 200px !important;
  min-width: 200px !important;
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
        right: 1px;
      }

      .custom-armor-icon {
        cursor: pointer;
        height: 24px;
        padding-left: 4px;

        ::v-deep path {
          fill: var(--primary-text-color);
        }
      }

      .stealth-disadvantage-icon {
        cursor: pointer;
        -webkit-transform: scaleX(-1);
        transform: scaleX(-1);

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

      .light-armor-icon {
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

      .medium-armor-icon {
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

      .heavy-armor-icon {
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

      .shield-icon {
        cursor: pointer;
        padding-left: 4px;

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

      .nonmetal-shield-icon {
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
    margin-top: 15%;
    padding: 0 8px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    flex-grow: 1;

    .main-details-area {
      margin-bottom: 16px;

      .armor-name,
      .armor-total-ac,
      .armor-ac-calculation-example {
        text-align: center;
        color: var(--primary-text-color);
        margin: 0;
        font-size: 16px;
      }

      .armor-name {
        font-size: 28px;
      }

      .armor-total-ac {
        font-size: 36px;
      }

      .armor-ac-calculation-example {
        font-size: 16px;
      }
    }

    .strength-area {
      margin-bottom: 16px;
      text-align: center;
      font-weight: bold;

      .strength-title {
        font-size: 20px;
        margin: 0;
      }

      .strength-value {
        font-size: 32px;
        margin: 0;
      }
    }

    .don-doff-area {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .don-doff-title,
      .don-doff-value {
        text-align: center;
        margin: 0;
      }

      .don-doff-title {
        font-size: 16px;
      }

      .tooltip {
        width: 175px;
        position: absolute;
        right: 14px;
        top: 58%;
      }

      .don-title {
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

      .doff-title {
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

      .don-doff-value {
        font-weight: bold;
      }

      .vertical-divider {
        width: 4px;
        height: 50px;
        border-radius: 8px;
        background: rgba($global-white, 0.5);
        margin: 0 12px;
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
