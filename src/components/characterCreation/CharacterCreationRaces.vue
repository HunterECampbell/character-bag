<!-- <script>
import { mapGetters, mapMutations } from 'vuex';

export default {
  computed: {
    ...mapGetters('characterCreation', ['selectedRace']),
  },
};
</script> -->

<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useCharacterCreationStore } from '@/stores/characterCreation';
import { mdiHelp } from '@mdi/js';
import racesJSON from '@/dataJSON/racesJSON';

// import RaceBonusSelections from '@/components/featuresAndTraits/RaceBonusSelections.vue';
// import RacialTraits from '@/components/featuresAndTraits/RacialTraits.vue';

import type { Race } from '@/global-types';

import * as icons from '@/assets/svg-components';

// This is actually used below in the HTML <component>
// eslint-disable-next-line @typescript-eslint/no-unused-vars
type iconsKey = keyof typeof icons;

type AbbreviatedRace = { id: string; name: string; icon: string };

const emit = defineEmits(['update-race']);

const characterCreation = useCharacterCreationStore();

const bonusesAreValid = ref(false);
const displayedRaceData = ref<Race>();
const raceCardSize = '250px';
const races = ref<AbbreviatedRace[]>([]);
const showRaceData = ref(false);

onMounted(() => {
  races.value = racesJSON.map((race) => {
    return { id: race.id, name: race.name, icon: race.icon };
  });
});

const closeModal = () => {
  showRaceData.value = false;
};
const deselectRace = () => {
  characterCreation.setSelectedRace(undefined);
  closeModal();
  emit('update-race', false);
};
const openModalWithRaceData = (index: number) => {
  displayedRaceData.value = racesJSON[index] as Race;
  showRaceData.value = true;
};
const selectRace = () => {
  characterCreation.setSelectedRace(displayedRaceData.value as Race);
  closeModal();
  emit('update-race', true);
};
// const setBonusesAreValid = (value: boolean) => {
//   bonusesAreValid.value = value;
// };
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
          class="race-card pa-0 ma-2 d-flex justify-center align-center"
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
              :is="icons[`Race${race.icon}` as iconsKey]"
              v-if="race.icon"
              class="race-icon"
            />
            <v-icon v-else class="custom-icon" :icon="mdiHelp" size="187px" />
          </div>
        </v-btn>
      </section>
    </v-card>

    <div v-if="showRaceData" id="race-data-modal" class="modal">
      <div id="race-data-card" v-on-clickaway="closeModal" class="card">
        <div id="race-data-header-area">
          <h1 id="race-data-header" class="card-header">
            {{ characterCreation.selectedRaceGetter?.name || $t('races.custom') }}
          </h1>

          <button
            class="close-modal-button icon-button"
            :title="$t('character_creation.races.modal.buttons.titles.close')"
            @click="closeModal"
          >
            <mdicon name="close" />
          </button>
        </div>

        <!-- <div id="race-data-body-area">
          <RacialTraits :racialData="displayedRaceData" />

          <div
            v-if="displayedRaceData.id !== 'custom' && displayedRaceData.bonuses"
            class="divider"
          />

          <RaceBonusSelections
            v-if="displayedRaceData.bonuses"
            :racialData="displayedRaceData"
            @allBonusesSelected="setBonusesAreValid"
          />
        </div> -->

        <div id="race-data-footer-area" class="card-footer">
          <button
            v-if="characterCreation.selectedRaceGetter?.id !== displayedRaceData?.id"
            id="select-character-button"
            class="primary-button"
            :title="$t('character_creation.races.modal.buttons.titles.select_race')"
            :disabled="displayedRaceData?.bonuses && !bonusesAreValid"
            @click="selectRace"
          >
            {{ $t('character_creation.races.modal.buttons.select_race') }}
          </button>

          <button
            v-else
            id="deselect-character-button"
            class="red-button"
            :title="$t('character_creation.races.modal.buttons.titles.deselect_race')"
            @click="deselectRace"
          >
            {{ $t('character_creation.races.modal.buttons.deselect_race') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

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

  //   #race-data-card {
  //     width: 70%;
  //     max-height: 80%;

  //     #race-data-header-area {
  //       display: flex;
  //       justify-content: flex-end;
  //       align-items: center;

  //       .card-header {
  //         width: 100%;
  //         margin-right: -48px;
  //       }

  //       .close-modal-button {
  //         align-self: flex-start;
  //       }
  //     }

  //     #race-data-body-area {
  //       overflow: auto;
  //     }
  //   }
}

@media (max-width: $phone) {
  #creation-races-cards-area {
    max-height: 48vh !important;
  }
}
</style>
