<template>
  <div
    id="spell-library-page"
    class="view"
  >
    <div
      v-if="screenSize > 450"
      id="spell-library-header"
    >
      <section id="tabs-area">
        <button
          id="cantrips-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 0 }"
          type="button"
          :title="$t('spell_library.buttons.titles.cantrips')"
          @click="updateTabIndexes(0)"
        >
          {{ $t('spell_library.buttons.cantrips') }}
        </button>

        <mdicon
          class="next-icon"
          name="chevron-right"
        />

        <button
          id="level-1-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 1 }"
          type="button"
          :title="$t('spell_library.buttons.titles.level_1')"
          @click="updateTabIndexes(1)"
        >
          {{ $t('spell_library.buttons.level_1') }}
        </button>

        <mdicon
          class="next-icon"
          name="chevron-right"
        />

        <button
          id="level-2-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 2 }"
          type="button"
          :title="$t('spell_library.buttons.titles.level_2')"
          @click="updateTabIndexes(2)"
        >
          {{ $t('spell_library.buttons.level_2') }}
        </button>

        <mdicon
          class="next-icon"
          name="chevron-right"
        />

        <button
          id="level-3-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 3 }"
          type="button"
          :title="$t('spell_library.buttons.titles.level_3')"
          @click="updateTabIndexes(3)"
        >
          {{ $t('spell_library.buttons.level_3') }}
        </button>

        <mdicon
          class="next-icon"
          name="chevron-right"
        />

        <button
          id="level-4-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 4 }"
          type="button"
          :title="$t('spell_library.buttons.titles.level_4')"
          @click="updateTabIndexes(4)"
        >
          {{ $t('spell_library.buttons.level_4') }}
        </button>

        <mdicon
          class="next-icon"
          name="chevron-right"
        />

        <button
          id="level-5-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 5 }"
          type="button"
          :title="$t('spell_library.buttons.titles.level_5')"
          @click="updateTabIndexes(5)"
        >
          {{ $t('spell_library.buttons.level_5') }}
        </button>

        <mdicon
          class="next-icon"
          name="chevron-right"
        />

        <button
          id="level-6-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 6 }"
          type="button"
          :title="$t('spell_library.buttons.titles.level_6')"
          @click="updateTabIndexes(6)"
        >
          {{ $t('spell_library.buttons.level_6') }}
        </button>

        <mdicon
          class="next-icon"
          name="chevron-right"
        />

        <button
          id="level-7-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 7 }"
          type="button"
          :title="$t('spell_library.buttons.titles.level_7')"
          @click="updateTabIndexes(7)"
        >
          {{ $t('spell_library.buttons.level_7') }}
        </button>

        <mdicon
          class="next-icon"
          name="chevron-right"
        />

        <button
          id="level-8-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 8 }"
          type="button"
          :title="$t('spell_library.buttons.titles.level_8')"
          @click="updateTabIndexes(8)"
        >
          {{ $t('spell_library.buttons.level_8') }}
        </button>

        <mdicon
          class="next-icon"
          name="chevron-right"
        />

        <button
          id="level-9-section-button"
          class="tab-button"
          :class="{ 'active-tab': currentTabIndex === 9 }"
          type="button"
          :title="$t('spell_library.buttons.titles.level_9')"
          @click="updateTabIndexes(9)"
        >
          {{ $t('spell_library.buttons.level_9') }}
        </button>
      </section>
    </div>

    <div id="spell-library-body">
      <transition-group
        id="library-transition-area"
        :name="previousTabIndex < currentTabIndex ? 'slide-left' : 'slide-right'"
      >
        <Cantrips
          v-show="currentTabIndex === 0"
          key="0"
        />
        <Level1Spells
          v-show="currentTabIndex === 1"
          key="1"
        />
        <Level2Spells
          v-show="currentTabIndex === 2"
          key="2"
        />
        <Level3Spells
          v-show="currentTabIndex === 3"
          key="3"
        />
        <Level4Spells
          v-show="currentTabIndex === 4"
          key="4"
        />
        <Level5Spells
          v-show="currentTabIndex === 5"
          key="5"
        />
        <Level6Spells
          v-show="currentTabIndex === 6"
          key="6"
        />
        <Level7Spells
          v-show="currentTabIndex === 7"
          key="7"
        />
        <Level8Spells
          v-show="currentTabIndex === 8"
          key="8"
        />
        <Level9Spells
          v-show="currentTabIndex === 9"
          key="9"
        />
      </transition-group>
    </div>

    <div id="spell-library-footer">
      <section id="dot-buttons-area">
        <div id="previous-section-area">
          <button
            id="previous-section-button"
            class="icon-button-with-background"
            type="button"
            :title="$t('spell_library.buttons.titles.previous')"
            :disabled="currentTabIndex === 0"
            @click="decrementTabIndex"
          >
            <mdicon name="chevron-left" />
          </button>
        </div>

        <div
          id="cantrips-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 0 }"
          :title="`${$t('spell_library.buttons.races')} ${$t('spell_library.buttons.titles.dot')}`"
          tabindex="0"
          @click="updateTabIndexes(0)"
          @keydown.enter="updateTabIndexes(0)"
        />

        <div
          id="level-1-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 1 }"
          :title="`${$t('spell_library.buttons.level_1')} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(1)"
          @keydown.enter="updateTabIndexes(1)"
        />

        <div
          id="level-2-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 2 }"
          :title="`${$t('spell_library.buttons.level_2')} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(2)"
          @keydown.enter="updateTabIndexes(2)"
        />

        <div
          id="level-3-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 3 }"
          :title="`${$t('spell_library.buttons.level_3')} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(3)"
          @keydown.enter="updateTabIndexes(3)"
        />

        <div
          id="level-4-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 4 }"
          :title="`${$t('spell_library.buttons.level_4')} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(4)"
          @keydown.enter="updateTabIndexes(4)"
        />

        <div
          id="level-5-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 5 }"
          :title="`${$t('spell_library.buttons.level_5')} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(5)"
          @keydown.enter="updateTabIndexes(5)"
        />

        <div
          id="level-6-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 6 }"
          :title="`${$t('spell_library.buttons.level_6')} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(6)"
          @keydown.enter="updateTabIndexes(6)"
        />

        <div
          id="level-7-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 7 }"
          :title="`${$t('spell_library.buttons.level_7')} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(7)"
          @keydown.enter="updateTabIndexes(7)"
        />

        <div
          id="level-8-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 8 }"
          :title="`${$t('spell_library.buttons.level_8')} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(8)"
          @keydown.enter="updateTabIndexes(8)"
        />

        <div
          id="level-9-dot-button"
          class="dot-button"
          :class="{ 'active-dot-button': currentTabIndex === 9 }"
          :title="`${$t('spell_library.buttons.level_9')} ${$t(
            'spell_library.buttons.titles.dot',
          )}`"
          tabindex="0"
          @click="updateTabIndexes(9)"
          @keydown.enter="updateTabIndexes(9)"
        />

        <div id="next-section-area">
          <button
            id="next-section-button"
            class="icon-button-with-background"
            type="button"
            :title="$t('spell_library.buttons.titles.next')"
            :disabled="currentTabIndex === 9"
            @click="incrementTabIndex"
          >
            <mdicon name="chevron-right" />
          </button>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
import Cantrips from '@/components/spellLibrary/Cantrips.vue';
import Level1Spells from '@/components/spellLibrary/Level1Spells.vue';
import Level2Spells from '@/components/spellLibrary/Level2Spells.vue';
import Level3Spells from '@/components/spellLibrary/Level3Spells.vue';
import Level4Spells from '@/components/spellLibrary/Level4Spells.vue';
import Level5Spells from '@/components/spellLibrary/Level5Spells.vue';
import Level6Spells from '@/components/spellLibrary/Level6Spells.vue';
import Level7Spells from '@/components/spellLibrary/Level7Spells.vue';
import Level8Spells from '@/components/spellLibrary/Level8Spells.vue';
import Level9Spells from '@/components/spellLibrary/Level9Spells.vue';

export default {
  name: 'SpellLibrary',
  components: {
    Cantrips,
    Level1Spells,
    Level2Spells,
    Level3Spells,
    Level4Spells,
    Level5Spells,
    Level6Spells,
    Level7Spells,
    Level8Spells,
    Level9Spells,
  },
  data() {
    return {
      currentTabIndex: 0,
      previousTabIndex: 0,
      screenSize: 0,
    };
  },
  created() {
    this.screenSize = window.innerWidth;
  },
  methods: {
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
#spell-library-page {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow: auto;
  padding: 0 32px;

  #spell-library-header {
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
        box-shadow: $box-shadow;
      }

      .next-icon ::v-deep svg {
        height: 36px;
        width: 36px;
        margin-top: -6px;
      }
    }
  }

  #spell-library-body {
    height: 100%;
    max-height: 100%;
    display: flex;
    align-items: center;
    overflow: hidden;
    margin-top: -16px;

    #library-transition-area {
      height: 95%;
      margin-top: 85px;
      width: 100%;
      display: grid;

      div {
        grid-column: 1;
        grid-row: 1;
        padding: 0 16px;
        height: 65vh;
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

  #spell-library-footer {
    height: 20%;
    max-height: 20%;

    #dot-buttons-area {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 16px 0;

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
  }
}

@media (max-width: 1500px) {
  .tab-button {
    font-size: 16px;
  }
}

@media (max-width: $phone) {
  #spell-library-page {
    padding: 8px;

    #spell-library-body {
      padding-top: 24px;
    }

    .dot-button {
      margin: 0 4px !important;
    }
  }
}

@media (max-width: $tablet) {
  #spell-library-page {
    padding: 8px !important;

    #tabs-area {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;

      .tab-button {
        font-size: 18px;
        margin-bottom: 8px !important;
      }
    }
  }
}
</style>
