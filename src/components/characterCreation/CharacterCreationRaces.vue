<template>
  <div>
    <section id="character-creation-races" class="card">
      <h1 id="creation-races-header" class="card-header">
        {{ $t("character_creation.races.title") }}
      </h1>

      <section id="race-cards-area">
        <button
          class="race-card card"
          :class="{ 'selected-race': selectedRace.id === race.id }"
          :title="`${race.name} ${$t(
            'character_creation.races.buttons.titles.default'
          )}`"
          v-for="race in races"
          :key="race.id"
          @click="openModalWithRaceData(race)"
        >
          <p class="race-name">{{ race.name }}</p>
          <component class="race-icon" :is="race.icon" />
        </button>
      </section>
    </section>

    <div v-if="showRaceData" id="race-data-modal" class="modal">
      <div id="race-data-card" class="card" v-on-clickaway="closeDataModal">
        <div id="race-data-header-area">
          <h1 id="race-data-header" class="card-header">
            {{ displayedRaceData.name }}
          </h1>

          <button
            id="close-modal-button"
            class="icon-button"
            :title="$t('character_creation.races.modal.buttons.titles.close')"
            @click="closeDataModal"
          >
            <mdicon name="close" />
          </button>
        </div>

        <div id="race-data-body-area">
          <RacialTraits :racialData="displayedRaceData" />
        </div>

        <div id="race-data-footer-area" class="card-footer">
          <button
            id="select-character-button"
            class="primary-button"
            :title="
              $t('character_creation.races.modal.buttons.titles.select_race')
            "
            @click="selectRace"
          >
            {{ $t("character_creation.races.modal.buttons.select_race") }}
          </button>
        </div>
      </div>
    </div>

    <div v-if="showBonuses" id="race-bonus-modal" class="modal">
      <div id="race-bonus-card" class="card" v-on-clickaway="closeBonusesModal">
        <div id="race-bonus-header-area">
          <h1 id="race-bonus-header" class="card-header">
            {{ displayedRaceData.name }}
          </h1>

          <button
            class="close-modal-button icon-button"
            :title="$t('character_creation.races.modal.buttons.titles.close')"
            @click="closeBonusesModal"
          >
            <mdicon name="close" />
          </button>
        </div>

        <div id="race-bonus-body-area">
          <BonusSelections />
        </div>

        <div id="race-bonus-footer-area" class="card-footer">
          <button
            id="select-character-button"
            class="primary-button"
            :title="
              $t('character_creation.races.modal.buttons.titles.save_bonuses')
            "
            @click="closeBonusesModal(true)"
          >
            {{ $t("character_creation.races.modal.buttons.save_bonuses") }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mixin as clickaway } from "vue-clickaway";
import racesJSON from "@/dataJSON/racesJSON";
import BonusSelections from "@/components/general/BonusSelections.vue";
import RacialTraits from "@/components/featuresAndTraits/RacialTraits.vue";

export default {
  name: "CharacterCreationRaces",
  mixins: [clickaway],
  components: {
    BonusSelections,
    RacialTraits,
  },
  data() {
    return {
      bonuses: {},
      displayedRaceData: {},
      selectedRace: {},
      showBonuses: true,
      showRaceData: false,
    };
  },
  computed: {
    races() {
      return racesJSON;
    },
  },
  methods: {
    closeBonusesModal(keepBonusSelections = false) {
      this.showBonuses = false;
      this.displayedRaceData = {};
      if (!keepBonusSelections) {
        this.bonuses = {};
        this.selectedRace = {};
      }
    },
    closeDataModal() {
      this.showRaceData = false;
      this.displayedRaceData = {};
    },
    openModalWithRaceData(race) {
      this.displayedRaceData = race;
      this.showRaceData = true;
    },
    selectRace() {
      this.selectedRace = this.displayedRaceData;
      this.closeDataModal();
      if (this.selectedRace.bonus) this.showBonuses = true;
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#character-creation-races {
  overflow: auto;

  #race-cards-area {
    display: flex;
    flex-direction: row;
    justify-content: center;
    text-align: center;
    flex-wrap: wrap;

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

#race-data-card,
#race-bonus-card {
  width: 60%;

  #race-data-header-area,
  #race-bonus-header-area {
    display: flex;
    justify-content: center;
    align-items: center;

    .close-modal-button {
      align-self: flex-start;
      position: absolute;
      right: 16px;
    }
  }
}
</style>
