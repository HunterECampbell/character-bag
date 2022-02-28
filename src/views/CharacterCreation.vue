<template>
  <div id="character-creation-page" class="view">
    <div id="character-creation-header">
      <section id="tabs-area">
        <button
          id="races-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTab === TABS.RACES }"
          type="button"
          :title="$t('character_creation.buttons.titles.races')"
          @click="currentTab = TABS.RACES"
        >
          {{ $t("character_creation.buttons.races") }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="classes-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTab === TABS.CLASSES }"
          type="button"
          :title="$t('character_creation.buttons.titles.classes')"
          @click="currentTab = TABS.CLASSES"
        >
          {{ $t("character_creation.buttons.classes") }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="abilities-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTab === TABS.ABILITIES }"
          type="button"
          :title="$t('character_creation.buttons.titles.abilities')"
          @click="currentTab = TABS.ABILITIES"
        >
          {{ $t("character_creation.buttons.abilities") }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="description-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTab === TABS.DESCRIPTION }"
          type="button"
          :title="$t('character_creation.buttons.titles.description')"
          @click="currentTab = TABS.DESCRIPTION"
        >
          {{ $t("character_creation.buttons.description") }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="spells-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTab === TABS.SPELLS }"
          type="button"
          :title="$t('character_creation.buttons.titles.spells')"
          @click="currentTab = TABS.SPELLS"
        >
          {{ $t("character_creation.buttons.spells") }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="equipment-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTab === TABS.EQUIPMENT }"
          type="button"
          :title="$t('character_creation.buttons.titles.equipment')"
          @click="currentTab = TABS.EQUIPMENT"
        >
          {{ $t("character_creation.buttons.equipment") }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="gold-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTab === TABS.GOLD }"
          type="button"
          :title="$t('character_creation.buttons.titles.gold')"
          @click="currentTab = TABS.GOLD"
        >
          {{ $t("character_creation.buttons.gold") }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="themes-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTab === TABS.THEMES }"
          type="button"
          :title="$t('character_creation.buttons.titles.themes')"
          @click="currentTab = TABS.THEMES"
        >
          {{ $t("character_creation.buttons.themes") }}
        </button>
      </section>
    </div>

    <div id="character-creation-body">
      <CharacterCreationRaces v-show="currentTab === TABS.RACES" />
      <CharacterCreationClasses v-show="currentTab === TABS.CLASSES" />
      <CharacterCreationAbilities v-show="currentTab === TABS.ABILITIES" />
      <CharacterCreationDescription v-show="currentTab === TABS.DESCRIPTION" />
      <CharacterCreationSpells v-show="currentTab === TABS.SPELLS" />
      <CharacterCreationEquipment v-show="currentTab === TABS.EQUIPMENT" />
      <CharacterCreationGold v-show="currentTab === TABS.GOLD" />
      <CharacterCreationThemes v-show="currentTab === TABS.THEMES" />
    </div>

    <div id="character-creation-footer"></div>
  </div>
</template>

<script>
import CharacterCreationRaces from "@/components/characterCreation/CharacterCreationRaces.vue";
import CharacterCreationClasses from "@/components/characterCreation/CharacterCreationClasses.vue";
import CharacterCreationAbilities from "@/components/characterCreation/CharacterCreationAbilities.vue";
import CharacterCreationDescription from "@/components/characterCreation/CharacterCreationDescription.vue";
import CharacterCreationSpells from "@/components/characterCreation/CharacterCreationSpells.vue";
import CharacterCreationEquipment from "@/components/characterCreation/CharacterCreationEquipment.vue";
import CharacterCreationGold from "@/components/characterCreation/CharacterCreationGold.vue";
import CharacterCreationThemes from "@/components/characterCreation/CharacterCreationThemes.vue";

export default {
  name: "CharacterCreation",
  components: {
    CharacterCreationRaces,
    CharacterCreationClasses,
    CharacterCreationAbilities,
    CharacterCreationDescription,
    CharacterCreationSpells,
    CharacterCreationEquipment,
    CharacterCreationGold,
    CharacterCreationThemes,
  },
  data() {
    return {
      currentTab: "",
      TABS: {
        RACES: "races",
        CLASSES: "classes",
        ABILITIES: "abilities",
        DESCRIPTION: "description",
        SPELLS: "spells",
        EQUIPMENT: "equipment",
        GOLD: "gold",
        THEMES: "themes",
      },
    };
  },
  created() {
    this.currentTab = this.TABS.RACES;
  },
};
</script>

<style lang="scss" scoped>
#character-creation-page {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow: auto;
  padding: 0 32px;

  #character-creation-header {
    height: 10%;
    max-height: 10%;
    display: flex;
    justify-content: center;
    align-items: center;

    #tabs-area {
      margin-top: 6px;

      .tab-button {
        background: none;
        color: var(--primary-text-color);
        padding: 4px 8px;
        margin: 0 8px;

        &:hover {
          background: var(--secondary-color);
          color: var(--primary-color);
        }
      }
      .active-tab {
        background: var(--secondary-color);
        color: var(--primary-color);
      }

      .next-icon svg {
        height: 36px;
        width: 36px;
        margin-top: -6px;
      }
    }
  }

  #character-creation-body {
    height: 70%;
    max-height: 70%;
  }

  #character-creation-footer {
    height: 20%;
    max-height: 20%;
  }
}
</style>
