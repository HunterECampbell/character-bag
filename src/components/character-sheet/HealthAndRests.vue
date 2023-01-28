<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useCharacterStore } from '@/stores/character/character.store';
import { useHealthAndRestsStore } from '@/stores/character/healthAndRests/healthAndRests.store';
import { cleanNumberInput } from '@/utils';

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

type HitDiceDie = 6 | 8 | 10 | 12;

const characterStore = useCharacterStore();
const healthAndRestsStore = useHealthAndRestsStore();

const damageReceived = ref('0');
const dice: HitDiceDie[] = [6, 8, 10, 12];
const healthGained = ref('0');
const shortRestDice = ref<HitDiceDie>(6);
const shortRestHitDice = ref(1);
const shortRestRecovery = ref('0');
const showHealModal = ref(false);
const showLongRestModal = ref(false);
const showShortRestModal = ref(false);
const showTakeDamageModal = ref(false);

const characterCurrentHP = computed({
  get(): string {
    return healthAndRestsStore.currentHP.toString();
  },
  set(value: string): void {
    console.log('enter');
    // TODO: Just use healthAndRestsStore.setCurrentHP()
    let cleanedValue = parseInt(value);
    if (cleanedValue > parseInt(totalMaxHP.value)) cleanedValue = parseInt(totalMaxHP.value);
    healthAndRestsStore.setCurrentHP(cleanNumberInput(cleanedValue));
  },
});
const characterLevel = computed((): number => {
  return characterStore.currentCharacter.level;
});
const characterMaxHP = computed({
  get(): string {
    return characterStore.currentCharacter.maxHP.toString();
  },
  set(value: string): void {
    characterStore.currentCharacter.maxHP = parseInt(value);
    if (parseInt(characterCurrentHP.value) > parseInt(totalMaxHP.value))
      characterCurrentHP.value = totalMaxHP.value;
  },
});
const characterRemainingHitDice = computed({
  get(): number {
    return characterStore.currentCharacter.remainingHitDice;
  },
  set(value: number): void {
    characterStore.currentCharacter.remainingHitDice = value;
  },
});
const characterTemporaryHP = computed({
  get(): string {
    return characterStore.currentCharacter.temporaryHP.toString();
  },
  set(value: string): void {
    characterStore.currentCharacter.temporaryHP = parseInt(value);
    if (parseInt(characterCurrentHP.value) > parseInt(totalMaxHP.value))
      characterCurrentHP.value = totalMaxHP.value;
  },
});
const damageReceivedComputed = computed({
  get(): string {
    return damageReceived.value;
  },
  set(value: string): void {
    damageReceived.value = cleanNumberInput(parseInt(value)).toString();
  },
});
const healthGainedComputed = computed({
  get(): string {
    return healthGained.value;
  },
  set(value: string): void {
    healthGained.value = cleanNumberInput(parseInt(value)).toString();
  },
});
const HPPercent = computed((): number =>
  parseInt(characterCurrentHP.value) > 0
    ? parseInt(characterCurrentHP.value) /
      (parseInt(characterMaxHP.value) + parseInt(characterTemporaryHP.value))
    : 0,
);
const maximumDamage = computed((): string => characterCurrentHP.value);
const maximumHealing = computed((): string =>
  (parseInt(totalMaxHP.value) - parseInt(characterCurrentHP.value)).toString(),
);
const maximumShortRestRecovery = computed((): string =>
  (parseInt(totalMaxHP.value) - parseInt(characterCurrentHP.value)).toString(),
);
const shortRestRecoveryProgress = computed(
  (): number => parseInt(shortRestRecovery.value) / parseInt(maximumShortRestRecovery.value),
);
const totalMaxHP = computed((): string =>
  (parseInt(characterMaxHP.value) + parseInt(characterTemporaryHP.value)).toString(),
);

const autoRollShortRest = (): void => {
  let value =
    Math.floor(
      Math.random() * (parseInt(maximumShortRestRecovery.value) - shortRestHitDice.value + 1),
    ) + shortRestHitDice.value;
  if (value > parseInt(totalMaxHP.value)) value = parseInt(totalMaxHP.value);

  setShortRestRecovery(value.toString());
};
const cancelHeal = (): void => {
  healthGained.value = '0';
  toggleHealModal();
};
const cancelShortRest = (): void => {
  shortRestHitDice.value = 1;
  shortRestDice.value = 6;
  shortRestRecovery.value = '0';
  toggleShortRestModal();
};
const cancelTakeDamage = (): void => {
  damageReceived.value = '0';
  toggleTakeDamageModal();
};
const heal = (): void => {
  characterStore.currentCharacter.currentHP += parseInt(healthGained.value);
  healthGained.value = '0';
  toggleHealModal();
};
const selectShortRestDice = (value: HitDiceDie): void => {
  shortRestDice.value = value;
};
const selectShortRestHitDice = (value: number): void => {
  shortRestHitDice.value = value;
};
const setShortRestRecovery = (value: string): void => {
  // TODO: Add constitution bonus to recovery value
  shortRestRecovery.value = cleanNumberInput(parseInt(value)).toString();
};
const takeDamage = (): void => {
  characterStore.currentCharacter.currentHP -= parseInt(damageReceived.value);
  damageReceived.value = '0';
  toggleTakeDamageModal();
};
const takeLongRest = (): void => {
  characterStore.currentCharacter.currentHP = parseInt(totalMaxHP.value);
  // TODO: Refill Spell Slots
  characterRemainingHitDice.value += Math.ceil(characterLevel.value / 2);
  if (characterRemainingHitDice.value > characterLevel.value)
    characterRemainingHitDice.value = characterLevel.value;
  toggleLongRestModal();
};
const takeShortRest = (): void => {
  if (characterRemainingHitDice.value > 0) {
    characterCurrentHP.value = (
      parseInt(characterCurrentHP.value) + parseInt(shortRestRecovery.value)
    ).toString();
    if (parseInt(characterCurrentHP.value) > parseInt(totalMaxHP.value))
      characterCurrentHP.value = totalMaxHP.value;

    characterRemainingHitDice.value -= shortRestHitDice.value;
    if (characterRemainingHitDice.value < 0) characterRemainingHitDice.value = 0;
  }

  shortRestHitDice.value = 1;
  shortRestDice.value = 6;
  shortRestRecovery.value = '0';
  toggleShortRestModal();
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
  {{ characterStore.currentCharacter }}
  <section id="health-and-rests-area" class="width-100-percent flex-column-center">
    <h1 id="health-title" class="my-0">{{ $t('character_sheet.health_and_rests.title') }}</h1>

    <div id="max-and-temporary-hp-area" class="mt-6 flex">
      <my-input
        id="character-max-hp-input"
        v-model="characterMaxHP"
        class="pr-2"
        type="number"
        min="0"
        :name="$t('character_sheet.health_and_rests.max_hp')"
      />
      <my-input
        id="character-temporary-hp-input"
        v-model="characterTemporaryHP"
        class="pl-2"
        type="number"
        :min="(-parseInt(characterMaxHP)).toString()"
        :name="$t('character_sheet.health_and_rests.temporary_hp')"
      />
    </div>

    <my-progress-circular
      id="character-current-hp-progress"
      class="mt-6"
      :label="$t('character_sheet.health_and_rests.current_hp')"
      :display-value="characterCurrentHP"
      :progress="HPPercent"
      use-input
      input-type="number"
      :max="totalMaxHP"
      min="0"
      @input-update="characterCurrentHP"
    />

    <div id="rest-and-health-buttons-area" class="mt-8 flex-center-row">
      <my-button-icon-with-label
        id="long-rest-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.long_rest')"
        :disabled="parseInt(characterCurrentHP) === 0"
        @click="toggleLongRestModal"
      >
        <CharacterSheetLongRestIcon />
      </my-button-icon-with-label>

      <my-button-icon-with-label
        id="short-rest-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.short_rest')"
        :disabled="parseInt(characterCurrentHP) === 0 || characterCurrentHP === totalMaxHP"
        @click="toggleShortRestModal"
      >
        <CharacterSheetShortRestIcon />
      </my-button-icon-with-label>

      <my-button-icon-with-label
        id="heal-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.heal')"
        :disabled="parseInt(totalMaxHP) === 0"
        @click="toggleHealModal"
      >
        <CharacterSheetHealIcon />
      </my-button-icon-with-label>

      <my-button-icon-with-label
        id="take-damage-button"
        class="modal-button"
        :label="$t('character_sheet.health_and_rests.buttons.take_damage')"
        :disabled="parseInt(characterCurrentHP) === 0"
        @click="toggleTakeDamageModal"
      >
        <CharacterSheetTakeDamageIcon />
      </my-button-icon-with-label>
    </div>

    <my-modal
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
      <CharacterSheetLongRestIcon />
      <h1 id="long-rest-modal-title" class="modal-title ma-0">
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
    </my-modal>

    <my-modal
      v-if="showShortRestModal"
      id="short-rest-modal"
      class="modal"
      width="80%"
      :finish-button-label="$t('character_sheet.health_and_rests.short_rest_modal.buttons.rest')"
      :disable-finish-button="characterRemainingHitDice === 0"
      @click-outside="cancelShortRest"
      @cancel-click="cancelShortRest"
      @finish-click="takeShortRest"
    >
      <CharacterSheetShortRestIcon />
      <h1 id="short-rest-modal-title" class="modal-title ma-0">
        {{ $t('character_sheet.health_and_rests.short_rest_modal.title') }}
      </h1>

      <div v-if="characterRemainingHitDice > 0" id="remaining-short-rest-details">
        <h3 id="max-recorvery-text">
          {{ $t('character_sheet.health_and_rests.short_rest_modal.max_recovery.start') }}
          <span>
            {{ maximumShortRestRecovery
            }}{{ $t('character_sheet.health_and_rests.short_rest_modal.max_recovery.end') }}
          </span>
        </h3>

        <div id="short-rest-hit-dice-area">
          <h2 id="short-rest-hit-dice-title" class="short-rest-subtitle mb-4">
            {{ $t('character_sheet.health_and_rests.short_rest_modal.hit_dice') }}
          </h2>
          <div id="short-rest-hit-dice-buttons-area" class="flex-center-row">
            <my-button-icon
              v-for="index in characterLevel"
              :key="index"
              class="circle-button mx-2"
              :class="{ 'circle-button-selected': shortRestHitDice === index }"
              :disabled="index >= characterRemainingHitDice + 1"
              @click="selectShortRestHitDice(index)"
            >
              <p class="my-0">{{ index }}</p>
            </my-button-icon>
          </div>
        </div>

        <div id="short-rest-dice-area">
          <h2 id="short-rest-dice-title" class="short-rest-subtitle mt-10 mb-4">
            {{ $t('character_sheet.health_and_rests.short_rest_modal.dice') }}
          </h2>
          <div id="short-rest-dice-buttons-area" class="flex-center-row">
            <my-button-icon
              v-for="index in dice"
              :key="index"
              class="circle-button mx-2"
              :class="{ 'circle-button-selected': shortRestDice === index }"
              @click="selectShortRestDice(index)"
            >
              <p class="smaller-text my-0">d{{ index }}</p>
            </my-button-icon>
          </div>
        </div>

        <div id="short-rest-roll-area">
          <h2 id="short-rest-roll-title-1" class="short-rest-subtitle mt-10 mb-1">
            <!-- TODO: Add constitution bonus to labels -->
            {{ $t('character_sheet.health_and_rests.short_rest_modal.roll.start') }}
            {{ shortRestHitDice }}d{{ shortRestDice }}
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
          <my-button @click="autoRollShortRest">
            {{ $t('character_sheet.health_and_rests.short_rest_modal.buttons.generate') }}
          </my-button>
          <my-progress-circular
            id="short-rest-recovery-progress"
            class="mt-6"
            :label="$t('character_sheet.health_and_rests.short_rest_modal.recovery')"
            :display-value="shortRestRecovery"
            :progress="shortRestRecoveryProgress"
            use-input
            input-type="number"
            :max="maximumShortRestRecovery"
            min="0"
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
    </my-modal>

    <my-modal
      v-if="showHealModal"
      id="heal-modal"
      class="modal"
      width="80%"
      :finish-button-label="$t('character_sheet.health_and_rests.heal_modal.buttons.add')"
      @click-outside="cancelHeal"
      @cancel-click="cancelHeal"
      @finish-click="heal"
    >
      <CharacterSheetHealIcon />
      <h1 id="heal-modal-title" class="modal-title ma-0">
        {{ $t('character_sheet.health_and_rests.heal_modal.title') }}
      </h1>
      <my-input
        id="heal-input"
        v-model="healthGainedComputed"
        class="mt-8"
        type="number"
        :name="$t('character_sheet.health_and_rests.heal_modal.health_gained')"
        :max="maximumHealing"
        min="0"
        large
        @keyup.esc="cancelHeal"
        @keyup.enter="heal"
      />
    </my-modal>

    <my-modal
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
      <CharacterSheetTakeDamageIcon />
      <h1 id="take-damage-modal-title" class="modal-title ma-0">
        {{ $t('character_sheet.health_and_rests.take_damage_modal.title') }}
      </h1>
      <my-input
        id="take-damage-input"
        v-model="damageReceivedComputed"
        class="mt-8"
        type="number"
        :name="$t('character_sheet.health_and_rests.take_damage_modal.damage_received')"
        :max="maximumDamage"
        min="0"
        large
        @keyup.esc="cancelTakeDamage"
        @keyup.enter="takeDamage"
      />
    </my-modal>
  </section>
</template>

<style lang="scss" scoped>
#health-and-rests-area {
  #health-title {
    font-size: 32px;
  }

  .modal-button {
    margin-left: 16px;
    margin-right: 16px;
  }

  .modal {
    position: absolute;
    top: 0;
    left: 0;

    .modal-title {
      font-size: 40px;
    }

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
      &:hover {
        background: lighten($primary, 5%);
      }

      background: $primary;
    }
  }
}
</style>
