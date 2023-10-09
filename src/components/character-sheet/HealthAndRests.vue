<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useAbilityScoresStore } from '@/stores/character/abilityScores/abilityScores.store';
import { useCharacterStore } from '@/stores/character/character.store';
import { useDeathSavesStore } from '@/stores/character/deathSaves/deathSaves.store';
import { useHealthAndRestsStore } from '@/stores/character/healthAndRests/healthAndRests.store';
import { useNameAndXPStore } from '@/stores/character/nameAndXP/nameAndXP.store';
import { HitDiceDieOptions } from '@/types';
import type { HitDiceDie, Level } from '@/types';

import CharacterSheetHealIcon from '@/assets/svg-components/character-sheet-heal-icon.vue';
import CharacterSheetLongRestIcon from '@/assets/svg-components/character-sheet-long-rest-icon.vue';
import CharacterSheetShortRestIcon from '@/assets/svg-components/character-sheet-short-rest-icon.vue';
import CharacterSheetTakeDamageIcon from '@/assets/svg-components/character-sheet-take-damage-icon.vue';
import MyButton from '../my-components/MyButton.vue';
import MyButtonIcon from '../my-components/MyButtonIcon.vue';
import MyButtonIconWithLabel from '../my-components/MyButtonIconWithLabel.vue';
import MyInput from '../my-components/MyInput.vue';
import MyModal from '../my-components/MyModal.vue';
import MyProgressCircular from '../my-components/MyProgressCircular.vue';

const abilityScoresStore = useAbilityScoresStore();
const characterStore = useCharacterStore();
const deathSavesStore = useDeathSavesStore();
const healthAndRestsStore = useHealthAndRestsStore();
const nameAndXPStore = useNameAndXPStore();

const currentHPUpdate = ref(0);
const damageReceivedUpdated = ref(0);
const dice: HitDiceDie[] = [6, 8, 10, 12];
const healthGainedUpdated = ref(0);
const maxHPUpdate = ref(0);
const shortRestRecoveryUpdated = ref(0);
const showHealModal = ref(false);
const showLongRestModal = ref(false);
const showShortRestModal = ref(false);
const showTakeDamageModal = ref(false);
const temporaryHPUpdate = ref(0);

const availableHealing = computed(
  () =>
    parseInt(characterMaxHP.value) +
    parseInt(characterTemporaryHP.value) -
    parseInt(characterCurrentHP.value),
);
const characterCurrentHP = computed({
  get(): string {
    return healthAndRestsStore.currentHP.toString();
  },
  set(value: string): void {
    healthAndRestsStore.setCurrentHP(parseInt(value));
  },
});
const characterLevel = computed((): number => {
  return nameAndXPStore.level;
});
const characterMaxHP = computed({
  get(): string {
    return healthAndRestsStore.maxHP.toString();
  },
  set(value: string): void {
    healthAndRestsStore.setMaxHP(parseInt(value));
  },
});
const characterRemainingHitDice = computed({
  get(): number {
    return healthAndRestsStore.remainingHitDice;
  },
  set(value: number): void {
    healthAndRestsStore.setRemainingHitDice(value);
  },
});
const characterTemporaryHP = computed({
  get(): string {
    return healthAndRestsStore.temporaryHP.toString();
  },
  set(value: string): void {
    healthAndRestsStore.setTemporaryHP(parseInt(value));
  },
});
const constitutionBonus = computed((): number => {
  return abilityScoresStore.calculateAbilityScoreBonus(abilityScoresStore.constitution);
});
const damageReceivedComputed = computed({
  get(): string {
    return healthAndRestsStore.damageReceived.toString();
  },
  set(value: string): void {
    healthAndRestsStore.setDamageReceived(parseInt(value));
  },
});
const healthGainedComputed = computed({
  get(): string {
    return healthAndRestsStore.healthGained.toString();
  },
  set(value: string): void {
    healthAndRestsStore.setHealthGained(parseInt(value));
  },
});
const HPPercent = computed((): number => healthAndRestsStore.HPPercent);
const maximumHealing = computed((): string => healthAndRestsStore.maximumHealing.toString());
const shortRestDice = computed({
  get(): HitDiceDie {
    return healthAndRestsStore.shortRestDice;
  },
  set(value: HitDiceDie): void {
    healthAndRestsStore.setShortRestDice(value);
  },
});
const shortRestHitDice = computed({
  get(): Level {
    return healthAndRestsStore.shortRestHitDice;
  },
  set(value: Level): void {
    healthAndRestsStore.setShortRestHitDice(value);
  },
});
const shortRestRecoveryComputed = computed({
  get(): string {
    return healthAndRestsStore.shortRestRecovery.toString();
  },
  set(value: string): void {
    healthAndRestsStore.setShortRestRecovery(parseInt(value));
  },
});
const shortRestRecoveryProgress = computed(
  (): number => healthAndRestsStore.shortRestRecoveryProgress,
);
const totalMaxHP = computed((): string => healthAndRestsStore.totalMaxHP.toString());

const cancelHeal = (): void => {
  healthAndRestsStore.setHealthGained(0);
  toggleHealModal();
};
const cancelShortRest = (): void => {
  shortRestHitDice.value = 1;
  shortRestDice.value = HitDiceDieOptions.D6;
  healthAndRestsStore.setShortRestRecovery(0);
  toggleShortRestModal();
};
const cancelTakeDamage = (): void => {
  healthAndRestsStore.setDamageReceived(0);
  toggleTakeDamageModal();
};
const heal = (): void => {
  characterStore.currentCharacter.currentHP += parseInt(healthGainedComputed.value);
  healthAndRestsStore.setHealthGained(0);
  deathSavesStore.resetSaves();
  toggleHealModal();
  saveCharacter();
};
const saveCharacter = async (): Promise<void> => {
  await characterStore.saveCharacter(characterStore.currentCharacter);
};
const selectShortRestDice = (value: HitDiceDie): void => {
  shortRestDice.value = value;
};
const selectShortRestHitDice = (value: Level): void => {
  shortRestHitDice.value = value;
};
const setCurrentHP = (value: string): void => {
  characterCurrentHP.value = value;
};
const setShortRestRecovery = (value: string): void => {
  shortRestRecoveryComputed.value = value;
};
const takeDamage = (): void => {
  characterStore.currentCharacter.currentHP -= parseInt(damageReceivedComputed.value);
  healthAndRestsStore.setDamageReceived(0);
  toggleTakeDamageModal();
  saveCharacter();
};
const takeLongRest = (): void => {
  healthAndRestsStore.takeLongRest();
  toggleLongRestModal();
  saveCharacter();
};
const takeShortRest = (): void => {
  healthAndRestsStore.takeShortRest();
  toggleShortRestModal();
  saveCharacter();
};
const toggleHealModal = (): void => {
  showHealModal.value = !showHealModal.value;

  if (showHealModal.value) {
    setTimeout(() => {
      const ele = document.getElementById('heal-input');
      (ele?.firstChild as HTMLElement)?.focus();
    }, 0);
  }
};
const toggleLongRestModal = (): void => {
  showLongRestModal.value = !showLongRestModal.value;

  if (showLongRestModal.value) {
    setTimeout(() => {
      const ele = document.getElementById('long-rest-modal');
      (ele as HTMLElement)?.focus();
    }, 0);
  }
};
const toggleShortRestModal = (): void => {
  showShortRestModal.value = !showShortRestModal.value;
};
const toggleTakeDamageModal = (): void => {
  showTakeDamageModal.value = !showTakeDamageModal.value;

  if (showTakeDamageModal.value) {
    setTimeout(() => {
      const ele = document.getElementById('take-damage-input');
      (ele?.firstChild as HTMLElement)?.focus();
    }, 0);
  }
};
</script>

<template>
  <section id="health-and-rests-area" class="width-100-percent flex-column-center">
    <h1 id="health-title" class="header my-0">
      {{ $t('character_sheet.health_and_rests.title') }}
    </h1>

    <div id="max-and-temporary-hp-area" class="mt-6 flex">
      <MyInput
        id="character-max-hp-input"
        :key="maxHPUpdate"
        v-model="characterMaxHP"
        class="pr-2"
        type="number"
        min="0"
        :name="$t('character_sheet.health_and_rests.max_hp')"
        @blur="
          maxHPUpdate++;
          saveCharacter();
        "
      />
      <MyInput
        id="character-temporary-hp-input"
        :key="temporaryHPUpdate"
        v-model="characterTemporaryHP"
        class="pl-2"
        type="number"
        :min="(-parseInt(characterMaxHP)).toString()"
        :name="$t('character_sheet.health_and_rests.temporary_hp')"
        @blur="
          temporaryHPUpdate++;
          saveCharacter();
        "
      />
    </div>

    <MyProgressCircular
      id="character-current-hp-progress"
      :key="currentHPUpdate"
      class="mt-6"
      :label="$t('character_sheet.health_and_rests.current_hp')"
      :display-value="characterCurrentHP"
      :progress="HPPercent"
      use-input
      input-type="number"
      :max="totalMaxHP"
      min="0"
      @blur="
        currentHPUpdate++;
        saveCharacter();
      "
      @input-update="setCurrentHP"
    />

    <div id="rest-and-health-buttons-area" class="mt-8 flex-center-row">
      <MyButtonIconWithLabel
        id="long-rest-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.long_rest')"
        :disabled="parseInt(characterCurrentHP) === 0"
        @click="toggleLongRestModal"
      >
        <CharacterSheetLongRestIcon />
      </MyButtonIconWithLabel>

      <MyButtonIconWithLabel
        id="short-rest-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.short_rest')"
        :disabled="parseInt(characterCurrentHP) === 0 || characterCurrentHP === totalMaxHP"
        @click="toggleShortRestModal"
      >
        <CharacterSheetShortRestIcon />
      </MyButtonIconWithLabel>

      <MyButtonIconWithLabel
        id="heal-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.heal')"
        :disabled="
          parseInt(totalMaxHP) === 0 || parseInt(characterCurrentHP) === parseInt(totalMaxHP)
        "
        @click="toggleHealModal"
      >
        <CharacterSheetHealIcon />
      </MyButtonIconWithLabel>

      <MyButtonIconWithLabel
        id="take-damage-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.take_damage')"
        :disabled="parseInt(characterCurrentHP) === 0"
        @click="toggleTakeDamageModal"
      >
        <CharacterSheetTakeDamageIcon />
      </MyButtonIconWithLabel>
    </div>

    <MyModal
      v-if="showLongRestModal"
      id="long-rest-modal"
      class="modal"
      width="80%"
      :finish-button-label="$t('character_sheet.health_and_rests.long_rest_modal.buttons.rest')"
      tabindex="0"
      @click-outside="toggleLongRestModal"
      @cancel-click="toggleLongRestModal"
      @finish-click="takeLongRest"
      @keyup.esc="toggleLongRestModal"
      @keyup.enter="takeLongRest"
    >
      <CharacterSheetLongRestIcon class="mx-auto mb-2" />
      <h1 id="long-rest-modal-title" class="modal-header ma-0">
        {{ $t('character_sheet.health_and_rests.long_rest_modal.title') }}
      </h1>

      <div id="long-rest-explain-area">
        <p id="long-rest-explain-title" class="mb-0">
          {{ $t('character_sheet.health_and_rests.long_rest_modal.restores') }}
        </p>
        <ul id="long-rest-explain-ul" class="mt-0">
          <li class="long-rest-explain-li">
            {{ $t('character_sheet.health_and_rests.long_rest_modal.hp') }}
          </li>
          <li class="long-rest-explain-li">
            {{ $t('character_sheet.health_and_rests.long_rest_modal.spell_slots') }}
          </li>
          <li class="long-rest-explain-li">
            {{ $t('character_sheet.health_and_rests.long_rest_modal.hit_dice') }}
          </li>
        </ul>
      </div>
    </MyModal>

    <MyModal
      v-if="showShortRestModal"
      id="short-rest-modal"
      class="modal"
      size="80%"
      :finish-button-label="$t('character_sheet.health_and_rests.short_rest_modal.buttons.rest')"
      :disable-finish-button="characterRemainingHitDice === 0"
      @click-outside="cancelShortRest"
      @cancel-click="cancelShortRest"
      @finish-click="takeShortRest"
    >
      <CharacterSheetShortRestIcon class="mx-auto mb-2" />
      <h1 id="short-rest-modal-title" class="modal-header ma-0">
        {{ $t('character_sheet.health_and_rests.short_rest_modal.title') }}
      </h1>

      <div v-if="characterRemainingHitDice > 0" id="remaining-short-rest-details" class="overflow">
        <h3 id="max-recorvery-text">
          {{ $t('character_sheet.health_and_rests.short_rest_modal.max_recovery.start') }}
          <span>
            {{ maximumHealing
            }}{{ $t('character_sheet.health_and_rests.short_rest_modal.max_recovery.end') }}
          </span>
        </h3>

        <div id="short-rest-hit-dice-area">
          <h2 id="short-rest-hit-dice-title" class="short-rest-subtitle mb-4">
            {{ $t('character_sheet.health_and_rests.short_rest_modal.hit_dice') }}
          </h2>
          <div id="short-rest-hit-dice-buttons-area" class="flex-center-row flex-wrap">
            <MyButtonIcon
              v-for="index in characterLevel"
              :key="index"
              class="circle-button ma-2"
              :class="{ 'circle-button-selected': shortRestHitDice === index }"
              :disabled="index >= characterRemainingHitDice + 1"
              @click="selectShortRestHitDice(index as Level)"
            >
              <p class="my-0">{{ index }}</p>
            </MyButtonIcon>
          </div>
        </div>

        <div id="short-rest-dice-area">
          <h2 id="short-rest-dice-title" class="short-rest-subtitle mt-10 mb-4">
            {{ $t('character_sheet.health_and_rests.short_rest_modal.dice') }}
          </h2>
          <div id="short-rest-dice-buttons-area" class="flex-center-row">
            <MyButtonIcon
              v-for="index in dice"
              :key="index"
              class="circle-button mx-2"
              :class="{ 'circle-button-selected': shortRestDice === index }"
              @click="selectShortRestDice(index)"
            >
              <p class="smaller-text my-0">d{{ index }}</p>
            </MyButtonIcon>
          </div>
        </div>

        <div id="short-rest-roll-area">
          <h2 id="short-rest-roll-title-1" class="short-rest-subtitle mt-10 mb-1">
            {{ $t('character_sheet.health_and_rests.short_rest_modal.roll.start') }}
            {{ shortRestHitDice }}{{ $t('dice_types.dice_abbreviation') }}{{ shortRestDice }} +
            {{ constitutionBonus }}
            <span v-if="shortRestHitDice > 1">
              {{ $t('character_sheet.health_and_rests.short_rest_modal.roll.end') }}
            </span>
          </h2>
          <h2 id="short-rest-roll-title-2" class="short-rest-subtitle mt-0 mb-4">
            {{
              $t('character_sheet.health_and_rests.short_rest_modal.placement', shortRestHitDice)
            }}
            "{{ $t('character_sheet.health_and_rests.short_rest_modal.recovery') }}".
          </h2>
          <MyButton @click="healthAndRestsStore.autoRollShortRest">
            {{ $t('character_sheet.health_and_rests.short_rest_modal.buttons.generate') }}
          </MyButton>
          <MyProgressCircular
            id="short-rest-recovery-progress"
            :key="shortRestRecoveryUpdated"
            class="mt-6"
            :label="$t('character_sheet.health_and_rests.short_rest_modal.recovery')"
            :display-value="shortRestRecoveryComputed"
            :progress="shortRestRecoveryProgress"
            use-input
            input-type="number"
            :max="maximumHealing"
            min="0"
            @blur="shortRestRecoveryUpdated++"
            @input-update="setShortRestRecovery"
          />
        </div>
      </div>
      <div v-else id="empty-hit-dice-area">
        <h2 class="mb-1">
          {{ $t('character_sheet.health_and_rests.short_rest_modal.no_hit_dice.first') }}
        </h2>
        <h2 class="mt-0">
          {{ $t('character_sheet.health_and_rests.short_rest_modal.no_hit_dice.second') }}
        </h2>
      </div>
    </MyModal>

    <MyModal
      v-if="showHealModal"
      id="heal-modal"
      class="modal"
      width="80%"
      :finish-button-label="$t('character_sheet.health_and_rests.heal_modal.buttons.add')"
      @click-outside="cancelHeal"
      @cancel-click="cancelHeal"
      @finish-click="heal"
    >
      <CharacterSheetHealIcon class="mx-auto mb-2" />
      <h1 id="heal-modal-title" class="modal-header ma-0">
        {{ $t('character_sheet.health_and_rests.heal_modal.title') }}
      </h1>
      <MyInput
        id="heal-input"
        :key="healthGainedUpdated"
        v-model="healthGainedComputed"
        class="mt-8"
        type="number"
        :name="$t('character_sheet.health_and_rests.heal_modal.health_gained')"
        :max="maximumHealing"
        min="0"
        large
        @blur="healthGainedUpdated++"
        @keyup.esc="cancelHeal"
        @keyup.enter="heal"
      />
      <p class="input-message">
        {{ $t('character_sheet.health_and_rests.heal_modal.max_healing') }}
        {{ availableHealing }} {{ $t('character_sheet.health_and_rests.hp') }}
      </p>
    </MyModal>

    <MyModal
      v-if="showTakeDamageModal"
      id="take-damage-modal"
      class="modal"
      width="80%"
      :finish-button-label="
        $t('character_sheet.health_and_rests.take_damage_modal.buttons.receive_damage')
      "
      @click-outside="cancelTakeDamage"
      @cancel-click="cancelTakeDamage"
      @finish-click="takeDamage"
    >
      <CharacterSheetTakeDamageIcon class="mx-auto mb-2" />
      <h1 id="take-damage-modal-title" class="modal-header ma-0">
        {{ $t('character_sheet.health_and_rests.take_damage_modal.title') }}
      </h1>
      <MyInput
        id="take-damage-input"
        :key="damageReceivedUpdated"
        v-model="damageReceivedComputed"
        class="mt-8"
        type="number"
        :name="$t('character_sheet.health_and_rests.take_damage_modal.damage_received')"
        :max="characterCurrentHP"
        min="0"
        large
        @blur="damageReceivedUpdated++"
        @keyup.esc="cancelTakeDamage"
        @keyup.enter="takeDamage"
      />
      <p class="input-message">
        {{ $t('character_sheet.health_and_rests.take_damage_modal.current_health') }}
        {{ characterCurrentHP }} {{ $t('character_sheet.health_and_rests.hp') }}
      </p>
    </MyModal>
  </section>
</template>

<style lang="scss" scoped>
#health-and-rests-area {
  $modal-button-x-margin: 16px;
  .modal-button {
    margin-left: $modal-button-x-margin;
    margin-right: $modal-button-x-margin;
  }

  .modal {
    position: absolute;
    top: 0;
    left: 0;

    #long-rest-explain-area {
      text-align: left;
      font-size: 28px;
    }

    #max-recorvery-text {
      span {
        color: $primary;
        text-decoration: underline;
      }
    }

    .circle-button {
      &:disabled {
        background: lighten($primary-background, 10%);
        color: darken($primary-text, 50%);
      }

      border-color: transparent;
      background: $primary-background;
      color: $primary-text;
      font-size: 24px;

      .smaller-text {
        font-size: 20px;
      }
    }
    .circle-button-selected {
      background: $primary;
    }

    .input-message {
      @extend .mt-1;
      @extend .mb-0;

      text-align: left;
    }
  }
}

@media (max-width: $tablet) {
  #max-and-temporary-hp-area,
  #rest-and-health-buttons-area {
    flex-wrap: wrap;

    #character-max-hp-input {
      padding-right: 0;
    }

    #character-temporary-hp-input {
      padding-left: 0;
      padding-top: 8px;
    }

    .modal-button {
      margin: 8px;
    }
  }

  #remaining-short-rest-details {
    max-height: 70%;
  }
}
</style>
