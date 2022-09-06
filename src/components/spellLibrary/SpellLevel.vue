<template>
  <div id="spell-library-level-area">
    <section id="spell-library-level" class="card">
      <h1 id="library-level-header" class="card-header">
        {{ $t(`spell_library.titles.${spellLevel}`) }}
      </h1>

      <section class="spells-cards-area">
        <button
          v-for="(spell, index) in spells"
          :id="`${spell.id}-button`"
          :key="spell.id"
          class="spells-card card"
          :class="{
            learned: learnedSpellIDs && learnedSpellIDs.includes(spell.id),
          }"
          :title="`${spell.name} ${$t('spell_library.buttons.titles.default')}`"
          @click="openModalWithSpellData(index)"
        >
          <div class="spell-icons-area">
            <mdicon
              v-if="learnedSpellIDs && learnedSpellIDs.includes(spell.id)"
              class="learned-icon spell-icon"
              name="check-bold"
            />
            <div
              v-show="learnedSpellIDs && learnedSpellIDs.includes(spell.id)"
              class="tooltip learned-tooltip"
            >
              {{ $t('spell_library.tooltips.learned_spell') }}
            </div>

            <mdicon v-if="spell.damage" class="attack-icon spell-icon" name="sword-cross" />
            <div v-show="spell.damage" class="tooltip">
              {{ $t('spell_library.tooltips.attack_spell') }}
            </div>

            <mdicon v-if="spell.healing" class="heal-icon spell-icon" name="bottle-tonic-plus" />
            <div v-show="spell.healing" class="tooltip">
              {{ $t('spell_library.tooltips.healing_spell') }}
            </div>
          </div>
          <p class="spell-name">
            {{ spell.name }}
          </p>
        </button>
      </section>
    </section>

    <div v-if="showSpellData" id="spell-data-modal" class="modal">
      <div id="spell-data-card" v-on-clickaway="closeModal" class="card">
        <div id="spell-data-header-area">
          <h1 id="spell-data-header" class="card-header">
            {{ displayedSpellData.name }}
          </h1>

          <button
            class="close-modal-button icon-button"
            :title="$t('spell_library.buttons.titles.close')"
            @click="closeModal"
          >
            <mdicon name="close" />
          </button>
        </div>

        <div id="spell-data-body-area">
          <SpellData :spellData="displayedSpellData" />
        </div>

        <div id="spell-data-footer-area" class="card-footer">
          <button
            v-if="
              learnedSpells[spellLevel] && !learnedSpells[spellLevel].includes(displayedSpellData)
            "
            id="learn-cantrip-button"
            class="primary-button"
            :title="$t('spell_library.buttons.titles.learn_spell')"
            @click="
              learnSpell({ level: spellLevel, payload: displayedSpellData });
              showSpellData = false;
            "
          >
            {{ $t('spell_library.buttons.learn_spell') }}
          </button>
          <button
            v-else
            id="unlearn-cantrip-button"
            class="red-button"
            :title="$t('spell_library.buttons.titles.forget_spell')"
            @click="
              forgetSpell({ level: spellLevel, payload: displayedSpellData });
              showSpellData = false;
            "
          >
            {{ $t('spell_library.buttons.forget_spell') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mixin as clickaway } from 'vue-clickaway';
import cantripsJSON from '@/dataJSON/spellsJSON/cantripsJSON';
import level1JSON from '@/dataJSON/spellsJSON/level1JSON';
import level2JSON from '@/dataJSON/spellsJSON/level2JSON';
import level3JSON from '@/dataJSON/spellsJSON/level3JSON';
import level4JSON from '@/dataJSON/spellsJSON/level4JSON';
import level5JSON from '@/dataJSON/spellsJSON/level5JSON';
import level6JSON from '@/dataJSON/spellsJSON/level6JSON';
import level7JSON from '@/dataJSON/spellsJSON/level7JSON';
import level8JSON from '@/dataJSON/spellsJSON/level8JSON';
import level9JSON from '@/dataJSON/spellsJSON/level9JSON';
import SpellData from '@/components/spellLibrary/SpellData.vue';
import { mapGetters, mapMutations } from 'vuex';

export default {
  name: 'SpellLevel',
  components: {
    SpellData,
  },
  mixins: [clickaway],
  props: {
    spellLevel: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      displayedSpellData: {},
      spells: [],
      showSpellData: false,
    };
  },
  computed: {
    ...mapGetters('spells', ['learnedSpells']),
    learnedSpellIDs() {
      const spellIDs = this.learnedSpells[this.spellLevel].map((spell) => spell.id);
      return spellIDs;
    },
  },
  created() {
    this.spells = this.getSpellJSON().map((spell) => {
      return {
        id: spell.id,
        name: spell.name,
        damage: spell.damage,
        healing: spell.healing,
      };
    });
  },
  methods: {
    ...mapMutations('spells', ['forgetSpell', 'learnSpell']),
    closeModal() {
      this.showSpellData = false;
      this.displayedSpellData = {};
    },
    getSpellJSON() {
      const spellJSONs = {
        cantrips: cantripsJSON,
        level1: level1JSON,
        level2: level2JSON,
        level3: level3JSON,
        level4: level4JSON,
        level5: level5JSON,
        level6: level6JSON,
        level7: level7JSON,
        level8: level8JSON,
        level9: level9JSON,
      };
      return spellJSONs[this.spellLevel];
    },
    openModalWithSpellData(index) {
      this.displayedSpellData = this.getSpellJSON()[index];
      this.showSpellData = true;
    },
  },
};
</script>

<style lang="scss" scoped>
#spell-library-level-area {
  height: 94%;
  margin-top: -42px;

  #spell-library-level {
    overflow: auto;
    height: 100%;

    .spells-cards-area {
      display: flex;
      flex-direction: row;
      justify-content: center;
      text-align: center;
      flex-wrap: wrap;
      padding: 0 16px;
      overflow: auto;

      .spells-card {
        height: 175px;
        width: 175px;
        display: flex;
        justify-content: center;
        align-items: center;
        align-self: center;
        border: solid 4px transparent;
        background: var(--primary-color);
        margin: 16px;
        padding: 0;
        position: relative;
        transition-duration: 0.3s;
        cursor: pointer;

        &:hover {
          background: var(--primary-color-lighter);
          border: solid 4px var(--secondary-text-color);
        }

        &:disabled {
          background: $disabled;
          cursor: default !important;
          border: solid 4px transparent !important;
          box-shadow: none !important;

          .spell-name {
            color: var(--secondary-text-color);
          }
        }

        .spell-icons-area {
          width: 90%;
          position: absolute;
          top: 4px;
          display: flex;
          justify-content: flex-end;

          .tooltip {
            position: absolute;
            width: 100px;
            top: 25px;
          }
          .learned-tooltip {
            right: 18px;
          }
          .learned-icon:hover ~ .tooltip {
            visibility: visible;
            animation: fade-in 0.3s;
            animation-fill-mode: forwards;
          }
          .learned-icon:not(:hover) ~ .tooltip {
            animation: fade-out 0.3s;
            animation-fill-mode: forwards;
          }
          .attack-icon:hover ~ .tooltip {
            visibility: visible;
            animation: fade-in 0.3s;
            animation-fill-mode: forwards;
          }
          .attack-icon:not(:hover) ~ .tooltip {
            animation: fade-out 0.3s;
            animation-fill-mode: forwards;
          }
          .heal-icon:hover ~ .tooltip {
            visibility: visible;
            animation: fade-in 0.3s;
            animation-fill-mode: forwards;
          }
          .heal-icon:not(:hover) ~ .tooltip {
            animation: fade-out 0.3s;
            animation-fill-mode: forwards;
          }

          .learned-icon {
            position: absolute;
            left: 0;
          }
        }

        .spell-name {
          font-size: 20px;
          color: var(--primary-text-color);
          margin: 8px 0;
        }
      }
      .learned {
        border: solid 4px var(--secondary-text-color);
      }
    }
  }

  #spell-data-card {
    width: 60%;
    max-height: 80%;

    #spell-data-header-area {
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

    #spell-data-body-area {
      overflow: auto;
    }
  }
}
</style>
