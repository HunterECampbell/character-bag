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

import SpellDisplay from '@/components/general/SpellDisplay.vue';

import type { Spell } from '@/global-types';

export interface Props {
  spellLevel: string;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const spellsStore = useSpellsStore();

const isActive = ref(false);
const spells = ref<Spell[]>([]);

type LearnedSpellsKey = keyof typeof spellsStore.learnedSpells;

onMounted(() => {
  spells.value = getSpellsJSON().map((spell) => spell);
});

const learnedSpellIDs = computed(() => {
  const spellIDs = spellsStore.learnedSpells[componentProps.spellLevel as LearnedSpellsKey].map(
    (spell: Spell) => spell.id,
  );
  return spellIDs as string[];
});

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
  type SpellsJSONsKey = keyof typeof spellJSONs;
  return spellJSONs[componentProps.spellLevel as SpellsJSONsKey] as unknown as Spell[];
};
</script>

<template>
  <div id="spell-library-level-area">
    <v-card id="spell-library-level" class="pa-4" color="global-white">
      <h1 id="library-level-header" class="text-center pb-4">
        {{ $t(`spell_library.titles.${spellLevel}`) }}
      </h1>

      <section
        class="spells-cards-area px-10 pb-12 overflow-auto d-flex flex-row justify-center text-center flex-wrap"
      >
        <h1 v-if="!isActive">{{ $t('spell_library.loading') }}</h1>
        <v-lazy v-for="spell in spells" :key="spell.id" v-model="isActive">
          <SpellDisplay
            :spell="spell"
            :spellLevel="componentProps.spellLevel"
            :learnedSpellIDs="learnedSpellIDs"
          />
        </v-lazy>
      </section>
    </v-card>
  </div>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

#spell-library-level {
  height: 80vh;
}

.spells-cards-area {
  max-height: 70vh;
}

@media (max-width: $phone) {
  .spells-cards-area {
    max-height: 65vh !important;
  }
}
</style>
