<template>
  <div id="character-creation-page" class="d-flex flex-column flex-grow-1">
    <div v-if="screenSize > 450" id="character-creation-header">
      <section id="tabs-area">
        <button
          id="races-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 0 }"
          type="button"
          :title="$t('character_creation.buttons.titles.races')"
          @click="updateTabIndexes(0)"
        >
          {{ $t('character_creation.buttons.races') }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="classes-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 1 }"
          type="button"
          :title="$t('character_creation.buttons.titles.classes')"
          @click="updateTabIndexes(1)"
        >
          {{ $t('character_creation.buttons.classes') }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="abilities-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 2 }"
          type="button"
          :title="$t('character_creation.buttons.titles.abilities')"
          @click="updateTabIndexes(2)"
        >
          {{ $t('character_creation.buttons.abilities') }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="description-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 3 }"
          type="button"
          :title="$t('character_creation.buttons.titles.description')"
          @click="updateTabIndexes(3)"
        >
          {{ $t('character_creation.buttons.description') }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="gold-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 4 }"
          type="button"
          :title="$t('character_creation.buttons.titles.gold')"
          @click="updateTabIndexes(4)"
        >
          {{ $t('character_creation.buttons.gold') }}
        </button>

        <mdicon class="next-icon" name="chevron-right" />

        <button
          id="themes-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 5 }"
          type="button"
          :title="$t('character_creation.buttons.titles.theme')"
          @click="updateTabIndexes(5)"
        >
          {{ $t('character_creation.buttons.theme') }}
        </button>
      </section>
    </div>

    <div id="character-creation-body">
      <transition-group
        id="creation-transition-area"
        :name="previousTabIndex < currentTabIndex ? 'slide-left' : 'slide-right'"
      >
        <CharacterCreationRaces
          v-show="currentTabIndex === 0"
          key="0"
          @updateRace="racesAreValid = $event"
        />
        <CharacterCreationClasses
          v-show="currentTabIndex === 1"
          key="1"
          @updateClass="classesAreValid = $event"
        />
        <CharacterCreationAbilities
          v-show="currentTabIndex === 2"
          key="2"
          @abilitiesAreValid="abilitiesAreValid = $event"
        />
        <CharacterCreationDescription
          v-show="currentTabIndex === 3"
          key="3"
          @descriptionIsValid="descriptionIsValid = $event"
        />
        <CharacterCreationGold
          v-show="currentTabIndex === 4"
          key="4"
          @goldIsValid="goldIsValid = $event"
        />
        <CharacterCreationTheme v-show="currentTabIndex === 5" key="5" />
      </transition-group>
    </div>

    <div id="character-creation-footer">
      <section id="dot-buttons-area" class="card">
        <div id="previous-section-area">
          <button
            id="previous-section-button"
            class="icon-button-with-background"
            type="button"
            :title="$t('character_creation.buttons.titles.previous')"
            :disabled="currentTabIndex === 0"
            @click="decrementTabIndex"
          >
            <mdicon name="chevron-left" />
          </button>
        </div>

        <div
          v-if="!racesAreValid"
          id="races-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 0 }"
          :title="`${$t('character_creation.buttons.races')} ${$t(
            'character_creation.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(0)"
          @keydown.enter="updateTabIndexes(0)"
        />
        <div
          v-else
          id="races-check-button"
          class="check-icon-area"
          :title="`${$t('character_creation.buttons.races')} ${$t(
            'character_creation.buttons.titles.complete',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(0)"
          @keydown.enter="updateTabIndexes(0)"
        >
          <mdicon
            class="dot-complete"
            :class="{ 'active-dot-complete': currentTabIndex === 0 }"
            name="check-bold"
          />
        </div>

        <div
          v-if="!classesAreValid"
          id="classes-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 1 }"
          :title="`${$t('character_creation.buttons.classes')} ${$t(
            'character_creation.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(1)"
          @keydown.enter="updateTabIndexes(1)"
        />
        <div
          v-else
          id="classes-check-button"
          class="check-icon-area"
          :title="`${$t('character_creation.buttons.classes')} ${$t(
            'character_creation.buttons.titles.complete',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(1)"
          @keydown.enter="updateTabIndexes(1)"
        >
          <mdicon
            class="dot-complete"
            :class="{ 'active-dot-complete': currentTabIndex === 1 }"
            name="check-bold"
          />
        </div>

        <div
          v-if="!abilitiesAreValid"
          id="abilities-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 2 }"
          :title="`${$t('character_creation.buttons.abilities')} ${$t(
            'character_creation.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(2)"
          @keydown.enter="updateTabIndexes(2)"
        />
        <div
          v-else
          id="abilities-check-button"
          class="check-icon-area"
          :title="`${$t('character_creation.buttons.abilities')} ${$t(
            'character_creation.buttons.titles.complete',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(2)"
          @keydown.enter="updateTabIndexes(2)"
        >
          <mdicon
            class="dot-complete"
            :class="{ 'active-dot-complete': currentTabIndex === 2 }"
            name="check-bold"
          />
        </div>

        <div
          v-if="!descriptionIsValid"
          id="description-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 3 }"
          :title="`${$t('character_creation.buttons.description')} ${$t(
            'character_creation.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(3)"
          @keydown.enter="updateTabIndexes(3)"
        />
        <div
          v-else
          id="description-check-button"
          class="check-icon-area"
          :title="`${$t('character_creation.buttons.description')} ${$t(
            'character_creation.buttons.titles.complete',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(3)"
          @keydown.enter="updateTabIndexes(3)"
        >
          <mdicon
            class="dot-complete"
            :class="{ 'active-dot-complete': currentTabIndex === 3 }"
            name="check-bold"
          />
        </div>

        <div
          v-if="!goldIsValid"
          id="gold-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 4 }"
          :title="`${$t('character_creation.buttons.gold')} ${$t(
            'character_creation.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(4)"
          @keydown.enter="updateTabIndexes(4)"
        />
        <div
          v-else
          id="gold-check-button"
          class="check-icon-area"
          :title="`${$t('character_creation.buttons.gold')} ${$t(
            'character_creation.buttons.titles.complete',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(4)"
          @keydown.enter="updateTabIndexes(4)"
        >
          <mdicon
            class="dot-complete"
            :class="{ 'active-dot-complete': currentTabIndex === 4 }"
            name="check-bold"
          />
        </div>

        <div
          v-if="!themeIsValid"
          id="themes-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 5 }"
          :title="`${$t('character_creation.buttons.theme')} ${$t(
            'character_creation.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(5)"
          @keydown.enter="updateTabIndexes(5)"
        />
        <div
          v-else
          id="themes-check-button"
          class="check-icon-area"
          :title="`${$t('character_creation.buttons.theme')} ${$t(
            'character_creation.buttons.titles.complete',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(5)"
          @keydown.enter="updateTabIndexes(5)"
        >
          <mdicon
            class="dot-complete"
            :class="{ 'active-dot-complete': currentTabIndex === 5 }"
            name="check-bold"
          />
        </div>

        <div id="next-section-area">
          <button
            id="next-section-button"
            class="icon-button-with-background"
            type="button"
            :title="$t('character_creation.buttons.titles.next')"
            :disabled="currentTabIndex === 5"
            @click="incrementTabIndex"
          >
            <mdicon name="chevron-right" />
          </button>
        </div>
      </section>

      <div id="finish-area">
        <button
          id="finish-button"
          class="primary-button"
          type="button"
          :title="$t('character_creation.buttons.titles.finish')"
          :disabled="
            !racesAreValid ||
            !classesAreValid ||
            !abilitiesAreValid ||
            !descriptionIsValid ||
            !goldIsValid
          "
          @click="createCharacter"
        >
          {{ $t('character_creation.buttons.finish') }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import CharacterCreationRaces from '@/components/characterCreation/CharacterCreationRaces.vue';
import CharacterCreationClasses from '@/components/characterCreation/CharacterCreationClasses.vue';
import CharacterCreationAbilities from '@/components/characterCreation/CharacterCreationAbilities.vue';
import CharacterCreationDescription from '@/components/characterCreation/CharacterCreationDescription.vue';
import CharacterCreationGold from '@/components/characterCreation/CharacterCreationGold.vue';
import CharacterCreationTheme from '@/components/characterCreation/CharacterCreationTheme.vue';

export default {
  name: 'CharacterCreation',
  components: {
    CharacterCreationRaces,
    CharacterCreationClasses,
    CharacterCreationAbilities,
    CharacterCreationDescription,
    CharacterCreationGold,
    CharacterCreationTheme,
  },
  data() {
    return {
      abilitiesAreValid: false,
      classesAreValid: false,
      currentTabIndex: 0,
      descriptionIsValid: false,
      goldIsValid: false,
      previousTabIndex: 0,
      screenSize: 0,
      racesAreValid: false,
      themeIsValid: false,
    };
  },
  computed: {
    ...mapGetters('general', ['currentColor']),
  },
  watch: {
    currentColor() {
      this.themeIsValid = this.currentColor !== '';
    },
  },
  created() {
    this.screenSize = window.innerWidth;
  },
  methods: {
    createCharacter() {
      console.log('Create Character Click');
    },
    decrementTabIndex() {
      this.previousTabIndex = this.currentTabIndex;
      this.currentTabIndex--;
    },
    incrementTabIndex() {
      this.previousTabIndex = this.currentTabIndex;
      this.currentTabIndex++;
    },
    updateTabIndexes(newIndex) {
      this.previousTabIndex = this.currentTabIndex;
      this.currentTabIndex = newIndex;
    },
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
        color: $global-dark;
        padding: 4px 8px;
        margin: 0 8px;

        &:hover {
          background: var(--primary-color);
          color: var(--primary-text-color);
        }
      }
      .active-tab {
        background: var(--primary-color);
        color: var(--primary-text-color);
        box-shadow: $box-shadow;

        &:hover {
          background: var(--primary-color-lighter);
        }
      }

      .next-icon ::v-deep svg {
        height: 36px;
        width: 36px;
        margin-top: -6px;
        color: $global-dark;
      }
    }
  }

  #character-creation-body {
    height: 65%;
    max-height: 65%;
    display: flex;
    align-items: center;
    overflow: hidden;
    margin-top: -16px;

    #creation-transition-area {
      height: 95%;
      margin-top: 85px;
      width: 100%;
      display: grid;

      div {
        grid-column: 1;
        grid-row: 1;
        padding: 0 16px;
        height: 53vh;
      }
    }

    .slide-left-enter-active,
    .slide-left-leave-active,
    .slide-right-enter-active,
    .slide-right-leave-active {
      transition: 0.3s;
    }
    .slide-left-enter {
      transform: translate(100%, 0);
    }
    .slide-left-leave-to {
      transform: translate(-100%, 0);
    }
    .slide-right-enter {
      transform: translate(-100%, 0);
    }
    .slide-right-leave-to {
      transform: translate(100%, 0);
    }
  }

  #character-creation-footer {
    height: 20%;
    max-height: 20%;

    #dot-buttons-area {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      width: 370px;
      padding: 16px 0;
      margin: 0 auto 16px auto;

      .dot-button {
        height: 16px;
        width: 16px;
        border-radius: 50%;
        background: $disabled;
        box-shadow: $box-shadow;
        margin: 0 8px;
        cursor: pointer;
        transition-duration: 0.3s;

        &:hover {
          background: var(--primary-color);
        }
      }
      .active-dot-button {
        background: var(--primary-color);

        &:hover {
          background: var(--primary-color-lighter);
        }
      }

      .check-icon-area {
        margin-top: -4px;
        cursor: pointer;

        &:hover .dot-complete {
          color: var(--primary-color);
        }

        .dot-complete {
          filter: drop-shadow(1px 3.5px 3px rgba(0, 0, 0, 0.4));
          color: $disabled;
          transition-duration: 0.3s;
        }
        .active-dot-complete {
          color: var(--primary-color);

          &:hover {
            color: var(--primary-color-lighter);
          }
        }
      }

      #previous-section-area {
        padding-right: 16px;
      }

      #next-section-area {
        padding-left: 16px;
      }
    }

    #finish-area {
      display: flex;
      justify-content: center;

      #finish-button {
        height: 175px;
        width: 175px;
        border-radius: 50%;
      }
    }
  }
}

@media (max-width: $phone) {
  #character-creation-page {
    padding: 8px;

    #character-creation-body {
      padding-top: 24px;
      margin-bottom: 16px;

      #creation-transition-area div {
        padding: 0 8px;
      }
    }

    #finish-area {
      margin-top: 0 !important;

      #finish-button {
        height: 125px !important;
        width: 125px !important;
        font-size: 20px;
      }
    }
  }
}

@media (max-width: $tablet) {
  #character-creation-page {
    padding: 8px !important;

    #character-creation-body {
      padding-bottom: 0;
    }

    #tabs-area {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;

      .tab-button {
        font-size: 18px;
        margin-bottom: 8px !important;
      }
    }

    #dot-buttons-area {
      width: 325px !important;

      #previous-section-area {
        padding-right: 8px !important;
      }
      #next-section-area {
        padding-left: 8px !important;
      }
    }

    #finish-button {
      height: 150px !important;
      width: 150px !important;
    }
  }
}
</style>
