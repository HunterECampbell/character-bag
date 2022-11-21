<script lang="ts" setup>
import { mdiCheckBold, mdiStar } from '@mdi/js';

import MartialMeleeIcon from '@/assets/svg-components/weapon-martial-melee-icon.vue';
import MartialRangedIcon from '@/assets/svg-components/weapon-martial-ranged-icon.vue';
import SimpleMeleeIcon from '@/assets/svg-components/weapon-simple-melee-icon.vue';
import SimpleRangedIcon from '@/assets/svg-components/weapon-simple-ranged-icon.vue';

import type { Weapon } from '@/global-types';

export interface Props {
  weapon: Weapon;
  disabled?: boolean;
  displayOnly?: boolean;
  equipped?: boolean;
  proficient?: boolean;
}
const componentProps = withDefaults(defineProps<Props>(), {
  disabled: false,
  displayOnly: false,
  equipped: false,
  proficient: false,
});

const iconSize = '28px';
</script>

<template>
  <v-btn
    class="weapon-display pa-3 rounded-lg"
    :class="{ 'weapon-display-only': componentProps.displayOnly }"
    color="primary"
    :elevation="componentProps.disabled ? 0 : 4"
    :disabled="componentProps.disabled"
    height="250px"
    width="225px"
    :ripple="!componentProps.displayOnly"
  >
    <div class="weapon-display-area d-flex justify-center align-center flex-column">
      <div class="icons-area mb-2 d-flex justify-space-between">
        <div class="left-icon-area d-flex text-left">
          <v-tooltip v-if="componentProps.proficient" location="bottom">
            <template #activator="{ props }">
              <v-icon
                v-bind="props"
                class="proficient-icon weapon-display-icon"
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
                class="equipped-icon weapon-display-icon"
                color="primary-text-color"
                :icon="mdiCheckBold"
                :size="iconSize"
              />
            </template>
            <span>{{ $t('general_labels.equipped') }}</span>
          </v-tooltip>
        </div>

        <div class="right-icon-area mr-2 d-flex text-right">
          <v-tooltip
            v-if="componentProps.weapon.weaponType === $t('weapons.types.simple_melee')"
            location="bottom"
          >
            <template #activator="{ props }">
              <SimpleMeleeIcon
                v-bind="props"
                class="simple-melee-icon custom-weapon-icon weapon-display-icon"
              />
            </template>
            <span>{{ $t('weapons.types.simple_melee') }}</span>
          </v-tooltip>

          <v-tooltip
            v-if="componentProps.weapon.weaponType === $t('weapons.types.martial_melee')"
            location="bottom"
          >
            <template #activator="{ props }">
              <MartialMeleeIcon
                v-bind="props"
                class="simple-melee-icon custom-weapon-icon weapon-display-icon"
              />
            </template>
            <span>{{ $t('weapons.types.martial_melee') }}</span>
          </v-tooltip>

          <v-tooltip
            v-if="componentProps.weapon.weaponType === $t('weapons.types.simple_ranged')"
            location="bottom"
          >
            <template #activator="{ props }">
              <SimpleRangedIcon
                v-bind="props"
                class="simple-melee-icon custom-weapon-icon weapon-display-icon"
              />
            </template>
            <span>{{ $t('weapons.types.simple_ranged') }}</span>
          </v-tooltip>

          <v-tooltip
            v-if="componentProps.weapon.weaponType === $t('weapons.types.martial_ranged')"
            location="bottom"
          >
            <template #activator="{ props }">
              <MartialRangedIcon
                v-bind="props"
                class="simple-melee-icon custom-weapon-icon weapon-display-icon"
              />
            </template>
            <span>{{ $t('weapons.types.martial_ranged') }}</span>
          </v-tooltip>
        </div>
      </div>

      <div class="scroll-area px-2 overflow-auto flex-grow-1">
        <div class="main-details-area mb-4">
          <h1 class="weapon-name">{{ componentProps.weapon.name }}</h1>
          <h2 class="weapon-damage">{{ componentProps.weapon.damage }}</h2>
          <p class="weapon-damage-type mt-n3 text-capitalize">
            ({{ componentProps.weapon.damageType }})
          </p>
        </div>

        <div v-if="componentProps.weapon.range" class="range-area mb-4 text-center">
          <p class="range-title ma-0">{{ $t('general_labels.range') }}</p>
          <p class="range-value ma-0">{{ componentProps.weapon.range }}</p>
        </div>

        <div class="properties-area">
          <p class="properties-title text-left">{{ $t('weapons.properties.title') }}:</p>
          <ul class="properties-list py-0 pl-6 ma-0">
            <li v-if="componentProps.weapon?.properties?.length === 0" class="properties-item">
              {{ $t('general_labels.none') }}
            </li>
            <li
              v-for="(item, key) in componentProps.weapon.properties"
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
  </v-btn>
</template>

<style lang="scss" scoped>
.weapon-display {
  position: relative;

  * {
    color: var(--primary-text-color);
    font-weight: bold;
  }

  .icons-area {
    width: 100%;
    top: 8px;

    .custom-weapon-icon {
      height: 24px;

      ::v-deep(path) {
        fill: var(--primary-text-color);
      }
    }

    .weapon-display-icon {
      cursor: pointer;
    }
  }

  .scroll-area {
    width: 100%;

    .weapon-name,
    .weapon-damage,
    .weapon-damage-type {
      text-align: center;
      margin: 0;
    }

    .weapon-name {
      font-size: 20px;
    }

    .weapon-damage {
      font-size: 36px;
    }

    .weapon-damage-type {
      font-size: 16px;
    }

    .range-title {
      font-size: 16px;
    }

    .range-value {
      font-size: 18px;
    }

    .properties-area {
      width: 100%;

      .properties-title {
        font-size: 14px;
      }

      .properties-item {
        font-size: 16px;
        text-align: left;
      }
    }
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(white, 0.7);
  }
}
.weapon-display-only {
  cursor: default;

  &::before {
    color: transparent;
  }

  &:hover {
    color: var(--primary-color) !important;
  }
}

$weapon-display-height: 200px;
$weapon-display-width: 195px;
.weapon-display-area {
  height: $weapon-display-height;
  max-height: $weapon-display-height;
  width: $weapon-display-width;
  max-width: $weapon-display-width;
  white-space: pre-line;

  .weapon-damage-type {
    margin-top: -4px !important;
  }
}
</style>
