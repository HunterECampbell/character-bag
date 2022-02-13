<template>
  <div>
    <section id="character-creation-races" class="card">
      <h1 id="creation-races-header" class="card-header">
        {{ $t("character_creation.races.title") }}
      </h1>

      <button
        v-if="selectedRace.id"
        id="deselect-character-button-top"
        class="red-button"
        :title="
          $t('character_creation.races.modal.buttons.titles.deselect_race')
        "
        @click="deselectRace"
      >
        {{ $t("character_creation.races.modal.buttons.deselect_race") }}
      </button>

      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />
      <AarakocraRace />

      <!-- <section id="race-cards-area">
        <button
          class="race-card card"
          :class="{ 'selected-race': selectedRace.id === race.id }"
          :title="`${race.name} ${$t(
            'character_creation.races.buttons.titles.default'
          )}`"
          v-for="race in races"
          :key="race.id"
          :disabled="selectedRace.id && selectedRace.id !== race.id"
          @click="openModalWithRaceData(race)"
        >
          <p class="race-name">{{ race.name }}</p>
          <component class="race-icon" :is="race.icon" />
        </button>
      </section> -->
    </section>

    <!-- <div v-if="showRaceData" id="race-data-modal" class="modal">
      <div id="race-data-card" class="card" v-on-clickaway="closeModal">
        <div id="race-data-header-area">
          <h1 id="race-data-header" class="card-header">
            {{ displayedRaceData.name }}
          </h1>

          <button
            class="close-modal-button icon-button"
            :title="$t('character_creation.races.modal.buttons.titles.close')"
            @click="closeModal"
          >
            <mdicon name="close" />
          </button>
        </div>

        <div id="race-data-body-area">
          <RacialTraits :racialData="displayedRaceData" />
          <BonusSelections
            v-if="displayedRaceData.bonuses"
            :racialData="displayedRaceData"
            @allBonusesSelected="setBonusesAreValid"
          />
        </div>

        <div id="race-data-footer-area" class="card-footer">
          <button
            v-if="selectedRace.id !== displayedRaceData.id"
            id="select-character-button"
            class="primary-button"
            :title="
              $t('character_creation.races.modal.buttons.titles.select_race')
            "
            :disabled="displayedRaceData.bonuses && !bonusesAreValid"
            @click="selectRace"
          >
            {{ $t("character_creation.races.modal.buttons.select_race") }}
          </button>

          <button
            v-else
            id="deselect-character-button"
            class="red-button"
            :title="
              $t('character_creation.races.modal.buttons.titles.deselect_race')
            "
            @click="deselectRace"
          >
            {{ $t("character_creation.races.modal.buttons.deselect_race") }}
          </button>
        </div>
      </div>
    </div> -->
  </div>
</template>

<script>
import { mixin as clickaway } from "vue-clickaway";
import AarakocraRace from "@/components/races/AarakocraRace.vue";
// import racesJSON from "@/dataJSON/racesJSON";
// import BonusSelections from "@/components/general/BonusSelections.vue";
// import RacialTraits from "@/components/featuresAndTraits/RacialTraits.vue";

export default {
  name: "CharacterCreationRaces",
  mixins: [clickaway],
  components: {
    AarakocraRace,
    // BonusSelections,
    // RacialTraits,
  },
  data() {
    return {
      bonusesAreValid: false,
      displayedRaceData: {},
      selectedRace: {},
      showRaceData: false,
    };
  },
  methods: {
    closeModal() {
      this.showRaceData = false;
      this.displayedRaceData = {};
    },
    deselectRace() {
      this.selectedRace = {};
      this.closeModal();
    },
    // openModalWithRaceData(race) {
    //   this.displayedRaceData = racesJSON[race.id];
    //   this.showRaceData = true;
    // },
    selectRace() {
      this.selectedRace = this.displayedRaceData;
      this.closeModal();
    },
    setBonusesAreValid(e) {
      this.bonusesAreValid = e;
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#character-creation-races {
  overflow: auto;

  #deselect-character-button-top {
    margin: 0 auto;
  }

  #race-cards-area {
    display: flex;
    flex-direction: row;
    justify-content: center;
    text-align: center;
    flex-wrap: wrap;
    padding: 0 16px;

    .race-card {
      height: 250px;
      width: 250px;
      display: flex;
      justify-content: center;
      align-items: center;
      align-self: center;
      border: solid 4px transparent;
      background: var(--primary-color-transparent);
      margin: 24px;
      padding: 0;
      transition-duration: 0.3s;
      cursor: pointer;

      &:hover {
        border: solid 4px var(--primary-text-color);
      }

      &:disabled {
        background: $disabled;
        cursor: default !important;
        border: solid 4px transparent !important;
        box-shadow: none !important;

        .race-name {
          color: var(--secondary-text-color);
        }

        .race-icon {
          fill: var(--secondary-text-color);
        }
      }

      .race-name {
        font-size: 32px;
        color: var(--primary-text-color);
        margin: 8px 0;
      }

      .race-icon {
        padding: 8px 0;
        fill: var(--primary-text-color);
      }
    }
    .selected-race {
      border: solid 4px var(--primary-text-color);
    }
  }
}

#race-data-card {
  width: 60%;
  max-height: 80%;

  #race-data-header-area {
    display: flex;
    justify-content: center;
    align-items: center;

    .close-modal-button {
      align-self: flex-start;
      position: absolute;
      right: 16px;
    }
  }

  #race-data-body-area {
    overflow: auto;
  }
}
</style>
