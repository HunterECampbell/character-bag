<template>
  <div class="bonus-selections">
    <div v-if="classData.id === 'custom'" class="input-area">
      <label for="custom-class-input">{{
        $t("character_creation.classes.modal.inputs.class")
      }}</label>
      <input
        id="custom-class-input"
        v-model="classData.name"
        @input="checkIsValid"
      />
    </div>

    <h1 class="bonus-header card-header">
      {{ $t("general_labels.select_bonus") }}
    </h1>

    <div class="bonus-section" v-if="skills && skills.choices">
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ skills.amount }}
        {{
          skills.amount === 1
            ? $t("general_labels.skill")
            : $t("general_labels.skills")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          :id="`skill-bonus-${index}`"
          class="bonus-item card"
          :class="{ selected: bonuses.skills.selected.includes(skill) }"
          v-for="(skill, index) in skills.choices"
          :key="`skill-bonus-${index}`"
          :title="`${skill} ${$t(
            'character_creation.classes.modal.buttons.titles.size_bonus'
          )}`"
          :disabled="
            !bonuses.skills.selected.includes(skill) &&
            bonuses.skills.amount === 0
          "
          @click="updateSkillSelections(skill)"
        >
          <p class="bonus-item-label">{{ skill }}</p>
        </button>
      </div>
    </div>

    <div class="bonus-section" v-if="equipment && equipment.choices">
      <div
        class="bonus-section-loop"
        v-for="(choice, index) in equipment.choices"
        :key="`equipment-choice-${index}`"
      >
        <h1 class="card-subheader">
          {{ $t("general_labels.choose") }}
          {{ choice.amount }}
          {{
            choice.amount === 1
              ? $t("general_labels.item")
              : $t("general_labels.items")
          }}
        </h1>
        <div
          class="bonus-item-area item-group-area"
          :class="{ 'item-group-area-or': index < choice.choices.length - 1 }"
          v-for="(itemGroup, index) in choice.choices"
          :key="`equipment-item-group-${index}`"
        >
          <div class="sub-area">
            <button
              :id="`equipment-bonus-${index}`"
              class="bonus-item card"
              :class="{
                selected: choice.selected.includes(item),
                'pack-item': checkIsAPack(itemGroup),
              }"
              v-for="(item, index) in getAvailableItems(
                itemGroup,
                choice.choices
              )"
              :key="`equipment-item-${index}`"
              :title="`${
                item.pack ? $t(`packs.${item.pack}.title`) : item
              } ${$t(
                'character_creation.classes.modal.buttons.titles.general'
              )}`"
              :disabled="!choice.selected.includes(item) && choice.amount === 0"
              @click="
                updateEquipmentSelections(
                  item,
                  equipment.choices.indexOf(choice)
                )
              "
            >
              <div class="pack-div" v-if="checkIsAPack(itemGroup)">
                <p class="class-feature-title">
                  {{ $t(`packs.${item.pack}.title`) }}
                </p>
                <div class="pack-items-list">
                  <ul>
                    <li
                      v-for="(packItem, index) in packs[item.pack]"
                      :key="`pack-item-${index}`"
                    >
                      {{ packItem }}
                    </li>
                  </ul>
                </div>
              </div>
              <p v-else class="bonus-item-label">{{ item }}</p>
            </button>
          </div>
          <p v-if="index < choice.choices.length - 1" class="equipment-or">
            {{ $t("general_labels.or").toUpperCase() }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { isEqual } from "lodash";

export default {
  name: "BonusSelections",
  props: {
    classData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      availableMartialWeapons: [
        this.$t("proficiencies.battleaxe"),
        this.$t("proficiencies.flail"),
        this.$t("proficiencies.glaive"),
        this.$t("proficiencies.greataxe"),
        this.$t("proficiencies.greatsword"),
        this.$t("proficiencies.halberd"),
        this.$t("proficiencies.lance"),
        this.$t("proficiencies.longsword"),
        this.$t("proficiencies.maul"),
        this.$t("proficiencies.morningstar"),
        this.$t("proficiencies.pike"),
        this.$t("proficiencies.rapier"),
        this.$t("proficiencies.scimitar"),
        this.$t("proficiencies.shortsword"),
        this.$t("proficiencies.trident"),
        this.$t("proficiencies.war_pick"),
        this.$t("proficiencies.warhammer"),
        this.$t("proficiencies.whip"),
      ],
      availableMusicalInstruments: [
        this.$t("musical_instruments.bagpipes"),
        this.$t("musical_instruments.drum"),
        this.$t("musical_instruments.dulcimer"),
        this.$t("musical_instruments.flute"),
        this.$t("musical_instruments.lute"),
        this.$t("musical_instruments.lyre"),
        this.$t("musical_instruments.horn"),
        this.$t("musical_instruments.pan_flute"),
        this.$t("musical_instruments.shawm"),
        this.$t("musical_instruments.viol"),
      ],
      availableSimpleWeapons: [
        this.$t("proficiencies.club"),
        this.$t("proficiencies.dagger"),
        this.$t("proficiencies.greatclub"),
        this.$t("proficiencies.handaxe"),
        this.$t("proficiencies.javelin"),
        this.$t("proficiencies.light_hammer"),
        this.$t("proficiencies.mace"),
        this.$t("proficiencies.quarterstaff"),
        this.$t("proficiencies.sickle"),
        this.$t("proficiencies.spear"),
      ],
      availableSkills: [
        this.$t("skills.acrobatics"),
        this.$t("skills.animal_handling"),
        this.$t("skills.arcana"),
        this.$t("skills.athletics"),
        this.$t("skills.deception"),
        this.$t("skills.history"),
        this.$t("skills.insight"),
        this.$t("skills.intimidation"),
        this.$t("skills.investigation"),
        this.$t("skills.medicine"),
        this.$t("skills.nature"),
        this.$t("skills.perception"),
        this.$t("skills.performance"),
        this.$t("skills.persuasion"),
        this.$t("skills.religion"),
        this.$t("skills.sleight_of_hand"),
        this.$t("skills.stealth"),
        this.$t("skills.survival"),
      ],
      packs: {
        diplomats_pack: [
          this.$t("packs.diplomats_pack.chest"),
          this.$t("packs.diplomats_pack.maps_and_scrolls"),
          this.$t("packs.diplomats_pack.fine_clothes"),
          this.$t("packs.diplomats_pack.bottle_of_ink"),
          this.$t("packs.diplomats_pack.ink_pen"),
          this.$t("packs.diplomats_pack.lamp"),
          this.$t("packs.diplomats_pack.oil_flasks"),
          this.$t("packs.diplomats_pack.paper"),
          this.$t("packs.diplomats_pack.perfume"),
          this.$t("packs.diplomats_pack.sealing_wax"),
          this.$t("packs.diplomats_pack.soap"),
        ],
        entertainers_pack: [
          this.$t("packs.entertainers_pack.backpack"),
          this.$t("packs.entertainers_pack.bedroll"),
          this.$t("packs.entertainers_pack.costumes"),
          this.$t("packs.entertainers_pack.candles"),
          this.$t("packs.entertainers_pack.rations"),
          this.$t("packs.entertainers_pack.waterskin"),
          this.$t("packs.entertainers_pack.disguise_kit"),
        ],
      },
    };
  },
  computed: {
    bonuses() {
      return this.classData.bonuses;
    },
    equipment() {
      return this.bonuses.equipment ?? [];
    },
    skills() {
      let choices = [];
      if (this.bonuses?.skills) {
        if (this.bonuses.skills?.choices?.[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.skills.choices = this.availableSkills;
        }
        choices = this.bonuses.skills;
      }
      return choices;
    },
  },
  created() {
    this.checkIsValid();
  },
  methods: {
    checkIsAPack(item) {
      return item[0].pack;
    },
    checkIsValid() {
      let skillsAreValid = false;
      let equipmentSelectionsAreValid = true;
      // let customClassNameIsValid =
      //   this.classData.id === "custom" && this.classData.name.length > 0;

      if (this.skills && Object.entries(this.skills).length > 0) {
        if (this.skills.amount === 0) skillsAreValid = true;
      } else skillsAreValid = true;

      let equipmentListsValidity = [];
      this.bonuses.equipment.choices.forEach((choiceGroup) => {
        equipmentListsValidity.push(choiceGroup.amount === 0);
      });
      equipmentListsValidity.forEach((validList) => {
        if (!validList) equipmentSelectionsAreValid = false;
      });

      this.$emit(
        "allBonusesSelected",
        skillsAreValid && equipmentSelectionsAreValid
      );
    },
    getAvailableItems(itemList, choiceGroups) {
      const itemLists = {
        diplomats_pack: this.packs.diplomats_pack,
        entertainers_pack: this.packs.entertainers_pack,
        martial_weapons: this.availableMartialWeapons,
        musical_instruments: this.availableMusicalInstruments,
        simple_weapons: this.availableSimpleWeapons,
      };

      // Filter the item choices so there are no duplicates from other choices arrays
      if (itemLists[itemList]) {
        choiceGroups.forEach((group) => {
          if (!isEqual(itemList, group)) {
            group.forEach((item) => {
              if (itemLists[itemList].includes(item))
                itemLists[itemList].splice(item, 1);
            });
          }
        });
      }

      return itemLists[itemList] ?? itemList;
    },
    updateSkillSelections(skill) {
      if (this.bonuses.skills.selected.includes(skill)) {
        this.bonuses.skills.selected.splice(
          this.bonuses.skills.selected.indexOf(skill),
          1
        );
        this.bonuses.skills.amount++;
      } else {
        this.bonuses.skills.selected.push(skill);
        this.bonuses.skills.amount--;
      }
      this.checkIsValid();
    },
    updateEquipmentSelections(choice, choicesGroupIndex) {
      if (
        this.bonuses.equipment.choices[choicesGroupIndex].selected.includes(
          choice
        )
      ) {
        this.bonuses.equipment.choices[choicesGroupIndex].selected.splice(
          this.bonuses.equipment.choices[choicesGroupIndex].selected.indexOf(
            choice
          ),
          1
        );
        this.bonuses.equipment.choices[choicesGroupIndex].amount++;
      } else {
        this.bonuses.equipment.choices[choicesGroupIndex].selected.push(choice);
        this.bonuses.equipment.choices[choicesGroupIndex].amount--;
      }
      this.checkIsValid();
    },
  },
};
</script>

<style lang="scss" scoped>
.input-area {
  width: 90%;
  padding: 0 32px;
}

.bonus-item-area {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding-bottom: 24px;

  .bonus-item {
    height: 150px;
    width: 150px;
    margin: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: var(--primary-color-transparent);
    border: solid 4px transparent;
    transition-duration: 0.3s;
    cursor: pointer;

    &:disabled {
      background: $disabled;
      color: var(--secondary-text-color);
      cursor: default !important;
      border: solid 4px transparent !important;
      box-shadow: none !important;
    }

    &:hover {
      border: solid 4px var(--secondary-color);
    }

    .bonus-item-label {
      text-align: center;
      font-size: 18px;
    }

    .bonus-item-label-large {
      text-align: center;
      font-size: 24px;
      margin: 0;
    }
  }
  .pack-item {
    height: 282px !important;
    width: 232px !important;
    position: relative;

    .pack-div {
      height: 100%;

      .class-feature-title {
        font-size: 28px;
        margin-top: 0;
        margin-bottom: 4px;
      }

      .pack-items-list {
        overflow: auto;
        max-height: 70%;

        li {
          text-align: left;
          font-size: 20px;
        }
      }
      ::-webkit-scrollbar-thumb {
        background: rgba(white, 0.7);
      }
    }
  }
  .selected {
    border: solid 4px var(--secondary-color);
  }
}
.item-group-area {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-bottom: 24px;

  .sub-area {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  }

  .equipment-or {
    font-size: 22px;
    font-weight: bold;
  }
}
.item-group-area-or {
  padding-bottom: 0;
}

@media (max-width: $phone) {
  .input-area {
    width: 70%;
    padding: 0 16px;
  }
}
</style>
