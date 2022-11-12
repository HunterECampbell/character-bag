<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { mdiClose, mdiHelp } from '@mdi/js';
import { useCharacterCreationStore } from '@/stores/characterCreation';

import racesJSON from '@/dataJSON/racesJSON';

import RaceBonusSelections from '@/components/featuresAndTraits/RaceBonusSelections.vue';
import RacialTraits from '@/components/featuresAndTraits/RacialTraits.vue';

import type { CharacterRace } from '@/global-types';

import * as icons from '@/assets/svg-components';

type AbbreviatedRace = { id: string; name: string; icon: string };
// This is actually used below in the HTML <component>
// eslint-disable-next-line @typescript-eslint/no-unused-vars
type IconsKey = keyof typeof icons;

const emit = defineEmits(['update-race']);

const characterCreation = useCharacterCreationStore();

const bonusesAreValid = ref(false);
const displayedRaceData = ref<CharacterRace>();
const raceBonuses = ref();
const raceCardSize = '250px';
const races = ref<AbbreviatedRace[]>();
const showRaceData = ref(false);
const spellModalIsOpen = ref(false);

onMounted((): void => {
  races.value = racesJSON.map((race) => {
    return { id: race.id, name: race.name, icon: race.icon };
  });
});

const closeModal = (): void => {
  if (!spellModalIsOpen.value) showRaceData.value = false;
};
const deselectRace = (): void => {
  characterCreation.setSelectedRace(undefined);
  emit('update-race', false);
};
const openModalWithRaceData = (index: number): void => {
  displayedRaceData.value = racesJSON[index];
  showRaceData.value = true;
};
const selectRace = (): void => {
  characterCreation.setSelectedRace(displayedRaceData.value);
  closeModal();
  emit('update-race', true);
};
const setBonusesAreValid = (value: boolean): void => {
  bonusesAreValid.value = value;
};
</script>

<template>
  <div id="character-creation-races-area">
    <v-card id="character-creation-races" class="pa-4" color="global-white">
      <section
        id="creation-races-header-area"
        class="d-flex flex-column justify-center align-center"
      >
        <h1 id="creation-races-header" class="text-center pb-4">
          {{ $t('character_creation.races.title') }}
        </h1>

        <v-btn
          v-if="characterCreation.selectedRaceGetter?.id"
          id="deselect-character-button-top"
          class="mb-4"
          :title="$t('character_creation.races.modal.buttons.titles.deselect_race')"
          color="error"
          @click="deselectRace"
        >
          {{ $t('character_creation.races.modal.buttons.deselect_race') }}
        </v-btn>
      </section>

      <section
        id="creation-races-cards-area"
        class="px-4 overflow-auto d-flex flex-wrap justify-center align-center"
      >
        <v-btn
          v-for="(race, index) in races"
          :id="`${race.id}-button`"
          :key="race.id"
          class="race-card pa-0 ma-2 elevation-4 rounded-lg d-flex justify-center align-center"
          :class="{
            'selected-race': characterCreation.selectedRaceGetter?.id === race.id,
          }"
          :title="`${
            race.name ? race.name : $t('character_creation.races.buttons.titles.custom')
          } ${$t('character_creation.races.buttons.titles.default')}`"
          :disabled="
            !!characterCreation.selectedRaceGetter?.id &&
            characterCreation.selectedRaceGetter?.id !== race.id
          "
          color="primary"
          :height="raceCardSize"
          :width="raceCardSize"
          @click="openModalWithRaceData(index)"
        >
          <div class="race-card-details d-flex justify-start align-center flex-column">
            <p class="race-name my-2">
              {{ race.name ? race.name : $t('races.custom') }}
            </p>
            <component
              :is="icons[`Race${race.icon}` as IconsKey]"
              v-if="race.icon"
              class="race-icon"
            />
            <v-icon v-else class="custom-icon" :icon="mdiHelp" size="187px" />
          </div>
        </v-btn>
      </section>
    </v-card>

    <v-overlay
      id="race-data-modal"
      :modelValue="showRaceData"
      class="d-flex justify-center align-center"
      width="100%"
      height="100%"
    >
      <v-card
        id="race-data-card"
        v-click-outside="closeModal"
        class="pa-4 rounded-lg"
        color="global-white"
        location="center"
      >
        <div id="race-data-header-area" class="pb-4">
          <h1 id="race-data-header" class="text-center">
            {{ displayedRaceData?.name || $t('races.custom') }}
          </h1>

          <v-btn
            class="close-modal-button"
            :title="$t('character_creation.races.modal.buttons.titles.close')"
            color="primary"
            :icon="mdiClose"
            @click="closeModal"
          />
        </div>

        <div id="race-data-body-area" class="overflow-auto">
          <RacialTraits
            v-if="displayedRaceData !== undefined"
            :racialData="displayedRaceData"
            @spell-modal-open="spellModalIsOpen = $event"
          />

          <v-divider
            v-if="displayedRaceData?.bonuses"
            class="my-4 mx-4 rounded-lg"
            thickness="4px"
          />

          <RaceBonusSelections
            v-if="displayedRaceData?.bonuses"
            ref="raceBonuses"
            :racialData="displayedRaceData"
            @all-bonuses-selected="setBonusesAreValid"
          />
        </div>

        <div id="race-data-footer-area" class="pt-6 d-flex justify-end">
          <v-btn
            v-if="characterCreation.selectedRaceGetter?.id !== displayedRaceData?.id"
            id="select-character-button"
            :title="$t('character_creation.races.modal.buttons.titles.select_race')"
            :disabled="displayedRaceData?.bonuses && !bonusesAreValid"
            color="primary"
            @click="selectRace"
          >
            {{ $t('character_creation.races.modal.buttons.select_race') }}
          </v-btn>

          <v-btn
            v-else
            id="deselect-character-button"
            :title="$t('character_creation.races.modal.buttons.titles.deselect_race')"
            color="error"
            @click="deselectRace"
          >
            {{ $t('character_creation.races.modal.buttons.deselect_race') }}
          </v-btn>
        </div>
      </v-card>
    </v-overlay>
  </div>
</template>

<style lang="scss" scoped>
#character-creation-races-area {
  height: 100%;

  #character-creation-races {
    height: inherit;

    #creation-races-header {
      font-size: 2em;
    }

    .race-card {
      border: solid 4px transparent;

      &:disabled {
        background: $disabled;
        border: solid 4px transparent !important;
      }

      .race-name {
        font-size: 24px;
      }

      $icon-size: 187px;
      .race-icon {
        fill: var(--primary-text-color);
        height: $icon-size;
        width: $icon-size;
      }
    }
    .selected-race {
      border: solid 4px var(--secondary-text-color);
    }
  }

  #creation-races-cards-area {
    max-height: 52vh;
  }
}

#race-data-body-area {
  height: 85%;
}

#race-data-card {
  width: 70%;
  height: 80%;
  max-height: 80%;

  .close-modal-button {
    position: absolute;
    top: 15px;
    right: 16px;
  }
}

@media (max-width: $phone) {
  #creation-races-cards-area {
    max-height: 48vh !important;
  }

  #race-data-card {
    width: 95%;
  }

  #race-data-body-area {
    height: 80%;
  }
}
</style>
