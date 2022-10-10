<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import { useSpellsStore } from '@/stores/spells';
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
// import SpellData from '@/components/spellLibrary/SpellData.vue';
// import SpellDisplay from '@/components/general/SpellDisplay.vue';

import type { Spell } from '@/global-types';

export interface Props {
  spellLevel: string;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const displayedSpellData = ref<Spell>({});
const spells = ref<Spell[]>([]);
const spellsStore = useSpellsStore();
const showSpellData = ref(false);

type learnedSpellsKey = keyof typeof spellsStore.learnedSpells;

const learnedSpellIDs = computed(() => {
  const spellIDs = spellsStore.learnedSpells[componentProps.spellLevel as learnedSpellsKey].map(
    (spell: Spell) => spell.id,
  );
  return spellIDs;
});

onMounted(() => {
  spells.value = getSpellsJSON().map((spell) => {
    return {
      id: spell.id,
      name: spell.name,
      damage: spell.damage,
      healing: spell.healing,
    };
  });
});

const closeModal = () => {
  showSpellData.value = false;
  displayedSpellData.value = {};
};
const getSpellsJSON = () => {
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
  type spellsJSONsKey = keyof typeof spellJSONs;
  return spellJSONs[componentProps.spellLevel as spellsJSONsKey];
};
const openModalWithSpellData = (spellIndex: number) => {
  displayedSpellData.value = getSpellsJSON()[spellIndex];
  showSpellData.value = true;
};
</script>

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
          <!-- <SpellDisplay :spell="spell" :learnedSpellIDs="learnedSpellIDs" hasWrapper /> -->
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
          <!-- <SpellData :spellData="displayedSpellData" /> -->
        </div>

        <div id="spell-data-footer-area" class="card-footer">
          <button
            v-if="
              spellsStore.learnedSpells[spellLevel as learnedSpellsKey] &&
              !spellsStore.learnedSpells[spellLevel as learnedSpellsKey].includes(displayedSpellData)
            "
            id="learn-cantrip-button"
            class="primary-button"
            :title="$t('spell_library.buttons.titles.learn_spell')"
            @click="
              spellsStore.learnSpell({ level: spellLevel, payload: displayedSpellData });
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
              spellsStore.forgetSpell({ level: spellLevel, payload: displayedSpellData });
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

<style lang="scss" scoped>
// #spell-library-level-area {
//   height: 94%;
//   margin-top: -42px;

//   #spell-library-level {
//     overflow: auto;
//     height: 100%;

//     .spells-cards-area {
//       display: flex;
//       flex-direction: row;
//       justify-content: center;
//       text-align: center;
//       flex-wrap: wrap;
//       padding: 0 16px;
//       overflow: auto;

//       .spells-card {
//         height: 175px;
//         width: 175px;
//         display: flex;
//         justify-content: center;
//         align-items: center;
//         align-self: center;
//         border: solid 4px transparent;
//         background: var(--primary-color);
//         margin: 16px;
//         padding: 0;
//         position: relative;
//         transition-duration: 0.3s;
//         cursor: pointer;

//         &:hover {
//           background: var(--primary-color-lighter);
//           border: solid 4px var(--secondary-text-color);
//         }

//         &:disabled {
//           background: $disabled;
//           cursor: default !important;
//           border: solid 4px transparent !important;
//           box-shadow: none !important;

//           ::v-deep .spell-name {
//             color: var(--secondary-text-color);
//           }
//         }
//       }
//       .learned {
//         border: solid 4px var(--secondary-text-color);
//       }
//     }
//   }

//   #spell-data-card {
//     width: 70%;
//     max-height: 80%;

//     #spell-data-header-area {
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

//     #spell-data-body-area {
//       overflow: auto;
//     }
//   }
// }
</style>
