<script lang="ts" setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { mdiEarHearing, mdiCheckBold, mdiShield, mdiStar } from '@mdi/js';

import HeavyWeightIcon from '@/assets/svg-components/weight-heavy-icon.vue';
import LightWeightIcon from '@/assets/svg-components/weight-light-icon.vue';
import MediumWeightIcon from '@/assets/svg-components/weight-medium-icon.vue';
import NonmetalShieldIcon from '@/assets/svg-components/armor-nonmetal-shield-icon.vue';

import type { Armor } from '@/global-types';

export interface Props {
  armor: Armor;
  disabled?: boolean;
  displayOnly?: boolean;
  dexterity?: number;
  equipped?: boolean;
  proficient?: boolean;
}
const componentProps = withDefaults(defineProps<Props>(), {
  dexterity: 0,
  disabled: false,
  displayOnly: false,
  equipped: false,
  proficient: false,
});

const { t } = useI18n();

const dexterityDisplayValue = computed((): number => {
  let dexDisplayValue = componentProps.armor.armorClassWithDex ? componentProps.dexterity : 0;

  if (componentProps.armor?.dexMax) {
    dexDisplayValue =
      componentProps.armor.dexMax && componentProps.armor.dexMax >= componentProps.dexterity
        ? Math.abs(componentProps.dexterity)
        : componentProps.armor.dexMax;
  }

  return dexDisplayValue;
});
const isAShield = computed((): boolean => {
  return (
    componentProps.armor.armorType === t('armors.types.shields') ||
    componentProps.armor.armorType === t('armors.types.nonmetal_shields')
  );
});
const totalAC = computed((): string => {
  let AC: string | number = componentProps.armor.armorClass;

  if (componentProps.armor?.armorClassWithDex) {
    if (componentProps.armor?.dexMax) {
      AC +=
        componentProps.armor.dexMax >= componentProps.dexterity
          ? componentProps.dexterity
          : componentProps.armor.dexMax;
    } else AC += componentProps.dexterity;
  }

  if (isAShield.value) AC = `+${AC}`;

  return AC.toString();
});

const iconSize = '28px';
</script>

<template>
  <v-btn
    class="armor-display pa-3 rounded-lg"
    :class="{ 'armor-display-only': componentProps.displayOnly }"
    color="primary"
    :elevation="componentProps.disabled ? 0 : 4"
    :disabled="componentProps.disabled"
    height="250px"
    width="225px"
    :ripple="!componentProps.displayOnly"
  >
    <div class="armor-display-area d-flex justify-center align-center flex-column">
      <div class="icons-area mb-2 d-flex justify-space-between">
        <div class="left-icon-area d-flex text-left">
          <v-tooltip v-if="componentProps.proficient" location="bottom">
            <template #activator="{ props }">
              <v-icon
                v-bind="props"
                class="proficient-icon armor-display-icon"
                color="primary-text-color"
                :icon="mdiStar"
                :size="iconSize"
              />
            </template>
            <span>{{ $t('general_labels.proficient') }}</span>
          </v-tooltip>

          <v-tooltip v-if="componentProps.equipped" location="bottom">
            <template #activator="{ props }">
              <v-icon
                v-bind="props"
                class="equipped-icon armor-display-icon"
                color="primary-text-color"
                :icon="mdiCheckBold"
                :size="iconSize"
              />
            </template>
            <span>{{ $t('general_labels.equipped') }}</span>
          </v-tooltip>
        </div>

        <div class="right-icon-area mr-2 d-flex text-right">
          <v-tooltip v-if="componentProps.armor.stealthDisadvantage" location="bottom">
            <template #activator="{ props }">
              <v-icon
                v-bind="props"
                class="equipped-icon armor-display-icon"
                color="primary-text-color"
                :icon="mdiEarHearing"
                :size="iconSize"
              />
            </template>
            <span>{{ $t('skills.stealth') }} {{ $t('general_labels.disadvantage') }}</span>
          </v-tooltip>

          <v-tooltip
            v-if="
              componentProps.armor.armorType === $t('armors.types.light_armor') ||
              componentProps.armor.armorType === $t('armors.types.nonmetal_light_armor')
            "
            location="bottom"
          >
            <template #activator="{ props }">
              <LightWeightIcon
                v-bind="props"
                class="light-armor-icon custom-armor-icon armor-display-icon"
              />
            </template>
            <span>{{ $t('armors.types.light_armor') }}</span>
          </v-tooltip>

          <v-tooltip
            v-if="componentProps.armor.armorType === $t('armors.types.medium_armor')"
            location="bottom"
          >
            <template #activator="{ props }">
              <MediumWeightIcon
                v-bind="props"
                class="medium-armor-icon custom-armor-icon armor-display-icon"
              />
            </template>
            <span>{{ $t('armors.types.medium_armor') }}</span>
          </v-tooltip>

          <v-tooltip
            v-if="componentProps.armor.armorType === $t('armors.types.heavy_armor')"
            location="bottom"
          >
            <template #activator="{ props }">
              <HeavyWeightIcon
                v-bind="props"
                class="heavy-armor-icon custom-armor-icon armor-display-icon"
              />
            </template>
            <span>{{ $t('armors.types.heavy_armor') }}</span>
          </v-tooltip>

          <v-tooltip
            v-if="componentProps.armor.armorType === $t('armors.types.shields')"
            location="bottom"
          >
            <template #activator="{ props }">
              <v-icon
                v-bind="props"
                class="shield-icon armor-display-icon"
                color="primary-text-color"
                :icon="mdiShield"
                :size="iconSize"
              />
            </template>
            <span>{{ $t('armors.types.shield') }}</span>
          </v-tooltip>

          <v-tooltip
            v-if="componentProps.armor.armorType === $t('armors.types.nonmetal_shields')"
            location="bottom"
          >
            <template #activator="{ props }">
              <NonmetalShieldIcon
                v-bind="props"
                class="nonmetal-shield-icon custom-armor-icon armor-display-icon"
              />
            </template>
            <span>{{ $t('armors.types.nonmetal_shields') }}</span>
          </v-tooltip>
        </div>
      </div>

      <div class="scroll-area px-2 overflow-auto flex-grow-1">
        <div class="main-details-area mb-4">
          <h1 class="armor-name">{{ componentProps.armor.name }}</h1>
          <h2 class="armor-total-ac">{{ totalAC }} {{ $t('stats.abbreviated.armor_class') }}</h2>
          <p class="armor-ac-calculation-example">
            ({{ componentProps.armor.armorClass }} {{ componentProps.dexterity >= 0 ? '+' : '-' }}
            {{ dexterityDisplayValue }}
            {{ $t('stats.abbreviated.dexterity') }})
          </p>
        </div>

        <div v-if="componentProps.armor.requiredStrength" class="strength-area mb-4">
          <p class="strength-title">
            {{ $t('general_labels.required') }} {{ $t('stats.abbreviated.strength') }}
          </p>
          <p class="strength-value">{{ componentProps.armor.requiredStrength }}</p>
        </div>

        <div class="don-doff-area d-flex justify-space-between align-center">
          <div class="don-area">
            <v-tooltip location="bottom">
              <template #activator="{ props }">
                <p v-bind="props" class="don-doff-title don-title">{{ $t('armors.don_time') }}</p>
              </template>
              <span>{{ $t('armors.descriptions.don') }}</span>
            </v-tooltip>
            <p class="don-doff-value">{{ componentProps.armor.donTime }}</p>
          </div>

          <v-divider class="rounded-lg mx-1" thickness="4px" color="white" vertical />

          <div class="doff-area">
            <v-tooltip location="bottom">
              <template #activator="{ props }">
                <p v-bind="props" class="don-doff-title doff-title">{{ $t('armors.doff_time') }}</p>
              </template>
              <span>{{ $t('armors.descriptions.doff') }}</span>
            </v-tooltip>
            <p class="don-doff-value">{{ componentProps.armor.doffTime }}</p>
          </div>
        </div>
      </div>
    </div>
  </v-btn>
</template>

<style lang="scss" scoped>
.armor-display {
  position: relative;

  * {
    color: var(--primary-text-color);
    font-weight: bold;
  }

  .icons-area {
    width: 100%;
    top: 8px;

    .stealth-disadvantage-icon {
      -webkit-transform: scaleX(-1);
      transform: scaleX(-1);
    }

    .custom-armor-icon {
      height: 24px;
      padding-left: 4px;

      ::v-deep(path) {
        fill: var(--primary-text-color);
      }
    }

    .armor-display-icon {
      cursor: pointer;
    }

    .shield-icon {
      padding-left: 4px;
    }
  }

  .scroll-area {
    width: 100%;
    .main-details-area {
      .armor-name {
        font-size: 20px;
      }

      .armor-total-ac {
        font-size: 36px;
      }

      .armor-ac-calculation-example {
        font-size: 16px;
      }
    }

    .strength-area {
      .strength-title {
        font-size: 17px;
      }

      .strength-value {
        font-size: 32px;
      }
    }

    .don-doff-area {
      .don-doff-title {
        margin-bottom: 4px;
      }

      .don-doff-value {
        font-size: 17px;
      }
    }
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(white, 0.7);
  }
}
.armor-display-only {
  cursor: default;

  &::before {
    color: transparent;
  }

  &:hover {
    color: var(--primary-color) !important;
  }
}

$armor-display-height: 200px;
$armor-display-width: 195px;
.armor-display-area {
  height: $armor-display-height;
  max-height: $armor-display-height;
  width: $armor-display-width;
  max-width: $armor-display-width;
  white-space: pre-line;
}
</style>
