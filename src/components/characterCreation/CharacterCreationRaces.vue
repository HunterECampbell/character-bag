<template>
  <div id="character-creation-races-area">
    <section id="character-creation-races" class="card">
      <h1 id="creation-races-header" class="card-header">
        {{ $t("character_creation.races.title") }}
      </h1>

      <button
        v-if="selectedRace.id || selectedRace.id === 0"
        id="deselect-character-button-top"
        class="red-button"
        :title="
          $t('character_creation.races.modal.buttons.titles.deselect_race')
        "
        @click="deselectRace"
      >
        {{ $t("character_creation.races.modal.buttons.deselect_race") }}
      </button>

      <section id="race-cards-area">
        <button
          :id="`${race.id}-button`"
          class="race-card card"
          :class="{
            'selected-race':
              selectedRace.id === race.id || selectedRace.id === 0,
          }"
          :title="`${
            race.name
              ? race.name
              : $t('character_creation.races.buttons.titles.custom')
          } ${$t('character_creation.races.buttons.titles.default')}`"
          v-for="(race, index) in races"
          :key="race.id"
          :disabled="selectedRace.id && selectedRace.id !== race.id"
          @click="openModalWithRaceData(index)"
        >
          <p class="race-name">
            {{ race.name ? race.name : $t("races.custom") }}
          </p>
          <component v-if="race.icon" class="race-icon" :is="race.icon" />
          <mdicon
            v-else
            class="custom-icon"
            name="help"
            width="187px"
            height="187px"
          />
        </button>
      </section>
    </section>

    <div v-if="showRaceData" id="race-data-modal" class="modal">
      <div id="race-data-card" class="card" v-on-clickaway="closeModal">
        <div id="race-data-header-area">
          <h1 id="race-data-header" class="card-header">
            {{
              displayedRaceData.name
                ? displayedRaceData.name
                : $t("races.custom")
            }}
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

          <div
            class="divider"
            v-if="
              displayedRaceData.id !== 'custom' && displayedRaceData.bonuses
            "
          />

          <RaceBonusSelections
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
    </div>
  </div>
</template>

<script>
import { mixin as clickaway } from "vue-clickaway";
import racesJSON from "@/dataJSON/racesJSON";
import RaceBonusSelections from "@/components/featuresAndTraits/RaceBonusSelections.vue";
import RacialTraits from "@/components/featuresAndTraits/RacialTraits.vue";

export default {
  name: "CharacterCreationRaces",
  mixins: [clickaway],
  components: {
    RaceBonusSelections,
    RacialTraits,
  },
  data() {
    return {
      bonusesAreValid: false,
      displayedRaceData: {},
      races: [],
      selectedRace: {},
      showRaceData: false,
    };
  },
  created() {
    this.races = racesJSON.map((race) => {
      return { id: race.id, name: race.name, icon: race.icon };
    });
  },
  methods: {
    closeModal() {
      this.showRaceData = false;
      this.displayedRaceData = {};
    },
    deselectRace() {
      this.selectedRace = {};
      this.closeModal();
      this.$emit("updateRace", false);
    },
    openModalWithRaceData(index) {
      this.displayedRaceData = racesJSON[index];
      this.showRaceData = true;
    },
    selectRace() {
      this.selectedRace = this.displayedRaceData;
      this.closeModal();
      this.$emit("updateRace", true);
    },
    setBonusesAreValid(e) {
      this.bonusesAreValid = e;
    },
  },
};
</script>

<style lang="scss" scoped>
#character-creation-races-area {
  height: 94%;
  margin-top: -42px;

  #character-creation-races {
    overflow: auto;
    height: 100%;

    #deselect-character-button-top {
      margin: 0 auto;
      margin-bottom: 16px;
    }

    #race-cards-area {
      display: flex;
      flex-direction: row;
      justify-content: center;
      text-align: center;
      flex-wrap: wrap;
      padding: 0 16px;
      overflow: auto;

      .race-card {
        height: 250px;
        width: 250px;
        display: flex;
        justify-content: center;
        align-items: center;
        align-self: center;
        border: solid 4px transparent;
        background: var(--primary-color-transparent);
        margin: 16px;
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

          .custom-icon {
            color: var(--secondary-text-color);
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
      justify-content: flex-end;
      align-items: center;

      .card-header {
        width: 100%;
        margin-right: -48px;
      }

      .close-modal-button {
        align-self: flex-start;
      }
    }

    #race-data-body-area {
      overflow: auto;
    }
  }
}
</style>
