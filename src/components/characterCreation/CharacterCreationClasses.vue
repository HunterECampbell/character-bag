<template>
  <div id="character-creation-classes-area">
    <section id="character-creation-classes" class="card">
      <h1 id="creation-classes-header" class="card-header">
        {{ $t("character_creation.classes.title") }}
      </h1>

      <button
        v-if="selectedClass.id || selectedClass.id === 0"
        id="deselect-character-button-top"
        class="red-button"
        :title="
          $t('character_creation.classes.modal.buttons.titles.deselect_class')
        "
        @click="deselectClass"
      >
        {{ $t("character_creation.classes.modal.buttons.deselect_class") }}
      </button>

      <section id="classes-cards-area">
        <button
          :id="`${characterClass.id}-button`"
          class="class-card card"
          :class="{
            'selected-class':
              selectedClass.id === characterClass.id || selectedClass.id === 0,
          }"
          :title="`${
            characterClass.name
              ? characterClass.name
              : $t('character_creation.classes.buttons.titles.custom')
          } ${$t('character_creation.classes.buttons.titles.default')}`"
          v-for="(characterClass, index) in classes"
          :key="characterClass.id"
          :disabled="selectedClass.id && selectedClass.id !== characterClass.id"
          @click="openModalWithClassData(index)"
        >
          <p class="class-name">
            {{
              characterClass.name ? characterClass.name : $t("classes.custom")
            }}
          </p>
          <component
            v-if="characterClass.icon"
            class="class-icon"
            :is="characterClass.icon"
          />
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

    <div
      v-if="showClassData"
      id="class-data-modal"
      class="modal"
      :class="{ 'spell-modal-open': spellModalOpen }"
    >
      <div id="class-data-card" class="card" v-on-clickaway="closeModal">
        <div id="class-data-header-area">
          <h1 id="class-data-header" class="card-header">
            {{
              displayedClassData.name
                ? displayedClassData.name
                : $t("classes.custom")
            }}
          </h1>

          <button
            class="close-modal-button icon-button"
            :title="$t('character_creation.classes.modal.buttons.titles.close')"
            @click="closeModal"
          >
            <mdicon name="close" />
          </button>
        </div>

        <div id="class-data-body-area">
          <ClassFeatures :classData="displayedClassData" />

          <div class="divider" v-if="displayedClassData.id !== 'custom'" />

          <ClassBonusSelections
            v-if="displayedClassData.bonuses"
            :classData="displayedClassData"
            @allBonusesSelected="setBonusesAreValid"
            @updateSpellModalIsOpen="spellModalOpen = $event"
          />

          <div class="divider" v-if="displayedClassData.id !== 'custom'" />

          <ClassLevelFeatures :classData="displayedClassData" />
        </div>

        <div id="class-data-footer-area" class="card-footer">
          <button
            v-if="selectedClass.id !== displayedClassData.id"
            id="select-character-button"
            class="primary-button"
            :title="
              $t('character_creation.classes.modal.buttons.titles.select_class')
            "
            :disabled="displayedClassData.bonuses && !bonusesAreValid"
            @click="selectClass"
          >
            {{ $t("character_creation.classes.modal.buttons.select_class") }}
          </button>

          <button
            v-else
            id="deselect-character-button"
            class="red-button"
            :title="
              $t(
                'character_creation.classes.modal.buttons.titles.deselect_class'
              )
            "
            @click="deselectClass"
          >
            {{ $t("character_creation.classes.modal.buttons.deselect_class") }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mixin as clickaway } from "vue-clickaway";
import classesJSON from "@/dataJSON/classesJSON";
import ClassBonusSelections from "@/components/featuresAndTraits/ClassBonusSelections.vue";
import ClassFeatures from "@/components/featuresAndTraits/ClassFeatures.vue";
import ClassLevelFeatures from "@/components/featuresAndTraits/ClassLevelFeatures.vue";

export default {
  name: "CharacterCreationClasses",
  mixins: [clickaway],
  components: {
    ClassBonusSelections,
    ClassFeatures,
    ClassLevelFeatures,
  },
  data() {
    return {
      bonusesAreValid: false,
      displayedClassData: {},
      classes: [],
      selectedClass: {},
      showClassData: false,
      spellModalOpen: false,
    };
  },
  created() {
    this.classes = classesJSON.map((characterClass) => {
      return {
        id: characterClass.id,
        name: characterClass.name,
        icon: characterClass.icon,
      };
    });
  },
  methods: {
    closeModal() {
      this.showClassData = false;
      this.displayedClassData = {};
    },
    deselectClass() {
      this.selectedClass = {};
      this.closeModal();
      this.$emit("updateClass", false);
    },
    openModalWithClassData(index) {
      this.displayedClassData = classesJSON[index];
      this.showClassData = true;
    },
    selectClass() {
      this.selectedClass = this.displayedClassData;
      this.closeModal();
      this.$emit("updateClass", true);
    },
    setBonusesAreValid(e) {
      this.bonusesAreValid = e;
    },
  },
};
</script>

<style lang="scss" scoped>
#character-creation-classes-area {
  height: 94%;
  margin-top: -42px;

  #character-creation-classes {
    overflow: auto;
    height: 100%;

    #deselect-character-button-top {
      margin: 0 auto;
      margin-bottom: 16px;
    }

    #classes-cards-area {
      display: flex;
      flex-direction: row;
      justify-content: center;
      text-align: center;
      flex-wrap: wrap;
      padding: 0 16px;
      overflow: auto;

      .class-card {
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

          .class-name {
            color: var(--secondary-text-color);
          }

          .class-icon {
            fill: var(--secondary-text-color);

            ::v-deep .cls-1,
            ::v-deep .cls-2,
            ::v-deep .cls-3,
            ::v-deep .cls-4 {
              stroke: var(--secondary-text-color);
            }
          }

          .custom-icon {
            color: var(--secondary-text-color);
          }
        }

        .class-name {
          font-size: 32px;
          color: var(--primary-text-color);
          margin: 8px 0;
        }

        .class-icon {
          padding: 8px 0;
          fill: var(--primary-text-color);

          ::v-deep .cls-1,
          ::v-deep .cls-2,
          ::v-deep .cls-3,
          ::v-deep .cls-4 {
            stroke: var(--primary-text-color);
          }
        }
      }
      .selected-class {
        border: solid 4px var(--primary-text-color);
      }
    }
  }

  #class-data-card {
    width: 60%;
    max-height: 80%;

    #class-data-header-area {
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

    #class-data-body-area {
      overflow: auto;
    }
  }

  .spell-modal-open {
    visibility: hidden;

    ::v-deep .bonus-selections {
      visibility: visible;
    }

    #class-data-footer-area,
    #class-data-header-area,
    ::v-deep .bonus-section,
    ::v-deep .bonus-header,
    ::v-deep .input-area {
      opacity: 0;
    }

    ::v-deep .spell-data-modal {
      visibility: visible;
    }
  }
}
</style>
