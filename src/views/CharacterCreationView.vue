<!-- <script>
import { mapGetters } from 'vuex';

export default {
  computed: {
    ...mapGetters('general', ['currentColor']),
  },
  watch: {
    currentColor() {
      this.themeIsValid = this.currentColor !== '';
    },
  },
};
</script> -->

<script lang="ts" setup>
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';

import CharacterCreationRaces from '@/components/characterCreation/CharacterCreationRaces.vue';
import CharacterCreationClasses from '@/components/characterCreation/CharacterCreationClasses.vue';
// import CharacterCreationAbilities from '@/components/characterCreation/CharacterCreationAbilities.vue';
// import CharacterCreationDescription from '@/components/characterCreation/CharacterCreationDescription.vue';
// import CharacterCreationGold from '@/components/characterCreation/CharacterCreationGold.vue';
// import CharacterCreationTheme from '@/components/characterCreation/CharacterCreationTheme.vue';
import HeaderTabs from '@/components/general/HeaderTabs.vue';

import type { Tab } from '@/global-types';

const { t } = useI18n();

type TabIndex = 0 | 1 | 2 | 3 | 4 | 5;

const abilitiesAreValid = ref(false);
const classesAreValid = ref(false);
const currentTabIndex = ref(0);
const descriptionIsValid = ref(false);
const goldIsValid = ref(false);
const screenSize = ref(0);
const racesAreValid = ref(false);
const themeIsValid = ref(false);

onMounted((): void => {
  screenSize.value = window.innerWidth;
});

const tabs: Tab[] = [
  { tabName: t('character_creation.buttons.races'), tabIndex: 0 },
  { tabName: t('character_creation.buttons.classes'), tabIndex: 1 },
  { tabName: t('character_creation.buttons.abilities'), tabIndex: 2 },
  { tabName: t('character_creation.buttons.description'), tabIndex: 3 },
  { tabName: t('character_creation.buttons.gold'), tabIndex: 4 },
  { tabName: t('character_creation.buttons.theme'), tabIndex: 5 },
];

const creationProgress = computed((): number => {
  const allowedProgress = 6; // Total validity checks
  let currentProgress = 0;

  if (abilitiesAreValid.value) currentProgress++;
  if (classesAreValid.value) currentProgress++;
  if (descriptionIsValid.value) currentProgress++;
  if (goldIsValid.value) currentProgress++;
  if (racesAreValid.value) currentProgress++;
  if (themeIsValid.value) currentProgress++;

  return currentProgress === 0 ? 0 : (currentProgress / allowedProgress) * 100;
});
const completedTabs = computed((): Tab[] => {
  const validTabs: Tab[] = [];

  if (abilitiesAreValid.value)
    validTabs.push({ tabName: t('character_creation.buttons.abilities'), tabIndex: 0 });
  if (classesAreValid.value)
    validTabs.push({ tabName: t('character_creation.buttons.classes'), tabIndex: 1 });
  if (descriptionIsValid.value)
    validTabs.push({ tabName: t('character_creation.buttons.description'), tabIndex: 2 });
  if (goldIsValid.value)
    validTabs.push({ tabName: t('character_creation.buttons.gold'), tabIndex: 3 });
  if (racesAreValid.value)
    validTabs.push({ tabName: t('character_creation.buttons.races'), tabIndex: 4 });
  if (themeIsValid.value)
    validTabs.push({ tabName: t('character_creation.buttons.theme'), tabIndex: 5 });

  return validTabs;
});

const createCharacter = (): void => {
  console.log('Create Character Click');
};
const updateTabIndexes = (newIndex: TabIndex): void => {
  currentTabIndex.value = newIndex;
};
</script>

<template>
  <div id="character-creation-page" class="px-8 d-flex flex-column flex-grow-1">
    <div
      v-if="screenSize > 450"
      id="character-creation-header"
      class="py-4 d-flex justify-center align-center flex-column"
    >
      <HeaderTabs
        :tabs="tabs"
        :completedTabs="completedTabs"
        :currentTabIndex="currentTabIndex"
        @tab-change="updateTabIndexes"
      />
    </div>

    <v-progress-linear
      id="creation-progress"
      class="mb-4"
      :modelValue="creationProgress"
      height="16px"
      color="primary"
      bgColor="disabled"
      bgOpacity="1"
      rounded
      roundedBar
    />

    <div
      id="character-creation-body"
      class="overflow-hidden d-flex align-center flex-grow-1 elevation-4 rounded-xl"
    >
      <v-carousel v-model="currentTabIndex" class="rounded-xl" height="100%" color="primary">
        <v-carousel-item>
          <CharacterCreationRaces
            v-show="currentTabIndex === 0"
            @update-race="racesAreValid = $event"
          />
        </v-carousel-item>
        <v-carousel-item>
          <CharacterCreationClasses
            v-show="currentTabIndex === 1"
            @update-class="classesAreValid = $event"
          />
        </v-carousel-item>
        <v-carousel-item>
          <!-- <CharacterCreationAbilities
            v-show="currentTabIndex === 2"
            @abilitiesAreValid="abilitiesAreValid = $event"
          /> -->
        </v-carousel-item>
        <v-carousel-item>
          <!-- <CharacterCreationDescription
            v-show="currentTabIndex === 3"
            @descriptionIsValid="descriptionIsValid = $event"
          /> -->
        </v-carousel-item>
        <v-carousel-item>
          <!-- <CharacterCreationGold
            v-show="currentTabIndex === 4"
            @goldIsValid="goldIsValid = $event"
          /> -->
        </v-carousel-item>
        <v-carousel-item>
          <!-- <CharacterCreationTheme v-show="currentTabIndex === 5" /> -->
        </v-carousel-item>
      </v-carousel>
    </div>

    <div id="character-creation-footer" class="mt-4 d-flex justify-center align-center">
      <v-btn
        id="finish-button"
        :title="$t('character_creation.buttons.titles.finish')"
        :disabled="
          !racesAreValid ||
          !classesAreValid ||
          !abilitiesAreValid ||
          !descriptionIsValid ||
          !goldIsValid
        "
        color="primary"
        @click="createCharacter"
      >
        {{ $t('character_creation.buttons.finish') }}
      </v-btn>
    </div>
  </div>
</template>

<style lang="scss" scoped>
$body-height: 65vh;
#character-creation-body {
  height: $body-height;
  max-height: $body-height;

  ::v-deep(.v-window__controls .v-btn) {
    background: var(--primary-color);

    &:first-child {
      margin-left: 16px;
    }
    &:last-child {
      margin-right: 16px;
    }
  }
}

$footer-height: 20%;
#character-creation-footer {
  height: $footer-height;
  max-height: $footer-height;

  $btn-size: 175px;
  #finish-button {
    font-size: 20px;
    height: $btn-size;
    width: $btn-size;
    border-radius: 50%;
  }
}

@media (max-width: $phone) {
  //   #character-creation-page {
  //     padding: 8px;

  //     #character-creation-body {
  //       padding-top: 24px;
  //       margin-bottom: 16px;

  //       #creation-transition-area div {
  //         padding: 0 8px;
  //       }
  //     }

  #creation-progress {
    margin-top: 8px;
    margin-bottom: -8px !important;
  }

  $btn-size: 125px;
  #finish-button {
    height: $btn-size !important;
    width: $btn-size !important;
  }
  //   }
}

@media (max-width: $phone) {
  #character-creation-page {
    padding: 8px !important;

    #character-creation-body {
      margin-top: 24px;
    }
  }
}

@media (max-width: $tablet) {
  //   #character-creation-page {
  //     padding: 8px !important;

  //     #character-creation-body {
  //       padding-bottom: 0;
  //     }
  //   }

  $btn-size: 150px;
  #finish-button {
    height: $btn-size !important;
    width: $btn-size !important;
  }
}
</style>
