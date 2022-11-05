<script lang="ts" setup>
import { computed } from 'vue';

import DescriptionDisplay from '@/components/general/DescriptionDisplay.vue';
import GeneralTitleDisplay from '@/components/general/generalDisplays/GeneralTitleDisplay.vue';
import GeneralTitleListbodyDisplay from '@/components/general/generalDisplays/GeneralTitleListbodyDisplay.vue';
import GeneralTitleTextbodyDisplay from '@/components/general/generalDisplays/GeneralTitleTextbodyDisplay.vue';
import LanguageDisplay from '@/components/general/LanguageDisplay.vue';
import SpellDisplay from '@/components/general/SpellDisplay.vue';

import cantripsJSON from '@/dataJSON/spellsJSON/cantripsJSON';
import level1JSON from '@/dataJSON/spellsJSON/level1JSON';
import level2JSON from '@/dataJSON/spellsJSON/level2JSON';

import type { Race, Skills, Spell } from '@/global-types';
import type { Entries } from 'type-fest';

export interface Props {
  racialData: Race;
}
const componentProps = withDefaults(defineProps<Props>(), {});

const emit = defineEmits(['spell-modal-open']);

const advantages = computed((): string[] => {
  return componentProps.racialData?.racialTraits?.advantages || [];
});
const disadvantages = computed((): string[] => {
  return componentProps.racialData?.racialTraits?.disadvantages || [];
});
const generalTraits = computed((): { title: string; value: string; description?: boolean }[] => {
  return componentProps.racialData?.racialTraits?.general || [];
});
const languages = computed((): string[] => {
  return componentProps.racialData?.racialTraits?.languages || [];
});
const proficiencies = computed((): string[] => {
  return componentProps.racialData?.racialTraits?.proficiencies || [];
});
const resistances = computed((): string[] => {
  return componentProps.racialData?.racialTraits?.resistances || [];
});
const spells = computed((): Spell[] => {
  const fullSpellsData: Spell[] = [];
  componentProps.racialData?.racialTraits?.spells?.forEach((spellID) => {
    cantripsJSON.forEach((cantrip) => {
      if (spellID === cantrip.id) fullSpellsData.push(cantrip as unknown as Spell);
    });
    level1JSON.forEach((level1Spell) => {
      if (spellID === level1Spell.id) fullSpellsData.push(level1Spell as unknown as Spell);
    });
    level2JSON.forEach((level2Spell) => {
      if (spellID === level2Spell.id) fullSpellsData.push(level2Spell as unknown as Spell);
    });
  });
  return fullSpellsData;
});
const stats = computed((): Entries<Skills> => {
  return componentProps.racialData?.racialTraits?.stats
    ? (Object.entries(componentProps.racialData.racialTraits.stats) as Entries<Skills>)
    : [];
});

const learnedSpellIDs = (): string[] => {
  return componentProps.racialData?.racialTraits?.spells || [];
};
const waitAndThenEmitSpellModalIsOpen = (e: Event) => {
  setTimeout(() => {
    emit('spell-modal-open', e);
  }, 10);
};
</script>

<template>
  <!-- TODO: Break into sections like ClassFeatures.vue -->
  <section
    v-if="componentProps.racialData?.racialTraits"
    class="pb-4 racial-traits-area overflow-auto"
  >
    <DescriptionDisplay :description="(componentProps.racialData?.description as string)" />

    <div id="size-area" class="trait-section">
      <h2>{{ $t('general_labels.size', 1) }}</h2>

      <section class="racial-traits-subarea">
        <GeneralTitleDisplay
          class="display-item"
          :title="(componentProps.racialData.racialTraits.size as string)"
        />
      </section>
    </div>

    <div id="skill-area" class="trait-section">
      <h2>{{ $t('general_labels.skill', 2) }}</h2>

      <section class="racial-traits-subarea">
        <GeneralTitleTextbodyDisplay
          v-for="(stat, index) in stats"
          :key="`stats-${index}`"
          class="display-item"
          :title="$t(`stats.${stat[0]}`)"
          :textbody="`${stat[1] && stat[1] > 0 ? '+' : ''}${stat[1]}`"
          textbodyLarge
        />
      </section>
    </div>

    <div id="characteristics-area" class="trait-section">
      <h2>{{ $t('general_labels.characteristics') }}</h2>

      <section class="racial-traits-subarea">
        <GeneralTitleTextbodyDisplay
          v-for="(characteristic, index) in generalTraits"
          :key="`general-items-${index}`"
          class="display-item"
          :title="characteristic.title"
          :textbody="characteristic.value"
          :textbodySmall="characteristic?.description"
        />
      </section>
    </div>

    <div id="traits-area" class="trait-section">
      <h2>{{ $t('general_labels.traits') }}</h2>

      <section class="racial-traits-subarea">
        <GeneralTitleListbodyDisplay
          class="display-item"
          :title="$t('general_labels.proficiency', 2)"
          :list="proficiencies.length ? proficiencies : [$t('general_labels.na')]"
        />

        <GeneralTitleListbodyDisplay
          class="display-item"
          :title="$t('general_labels.advantages')"
          :list="advantages.length ? advantages : [$t('general_labels.na')]"
        />

        <GeneralTitleListbodyDisplay
          class="display-item"
          :title="$t('general_labels.disadvantages')"
          :list="disadvantages.length ? disadvantages : [$t('general_labels.na')]"
        />

        <GeneralTitleListbodyDisplay
          class="display-item"
          :title="$t('general_labels.resistance', 2)"
          :list="resistances.length ? resistances : [$t('general_labels.na')]"
        />
      </section>
    </div>

    <div id="languages-area" class="trait-section">
      <h2>{{ $t('general_labels.inherited_languages') }}</h2>

      <section class="racial-traits-subarea">
        <LanguageDisplay
          v-for="(language, index) in languages"
          :key="`language-${index}`"
          class="display-item"
          :languageID="language"
          displayOnly
        />
      </section>
    </div>

    <div v-if="spells.length" id="spells-area" class="trait-section">
      <h2>{{ $t('general_labels.inherited_spells') }}</h2>
      <p id="click-to-view" class="mt-n1">({{ $t('character_creation.races.spell_subtitle') }})</p>

      <section class="racial-traits-subarea">
        <SpellDisplay
          v-for="(spell, index) in spells"
          :key="`spell-${index}`"
          class="display-item"
          :spell="spell"
          disableLearnForgetButton
          @spell-modal-open="waitAndThenEmitSpellModalIsOpen($event)"
        />
      </section>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.trait-section {
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  .racial-traits-subarea {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;

    .display-item {
      margin: 8px;
    }
  }
}

#click-to-view {
  color: rgba(black, 0.6);
  font-size: 14px;
}
</style>
