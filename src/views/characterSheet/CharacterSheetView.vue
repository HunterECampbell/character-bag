<script lang="ts" setup>
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { emptyCharacterMock } from '@/mocks/allCharacters';
import { useCharacterStore } from '@/stores/character/character.store';
import { useUserStore } from '@/stores/user/user.store';
import { type RouteName, RouteNameOptions } from '@/types';

import DiceRollerDisplay from '@/components/general/DiceRollerDisplay.vue';
import MyButton from '@/components/my-components/MyButton.vue';
import MyCard from '@/components/my-components/MyCard.vue';

const characterStore = useCharacterStore();
const router = useRouter();
const { t } = useI18n();
const userStore = useUserStore();

useHead({
  title: t('pages.character_sheet'),
  meta: [
    {
      name: 'description',
      content: t('pages.meta_tags.character_sheet.content'),
    },
  ],
});

onMounted(async () => {
  const currentPath: string = router.currentRoute.value.path;
  const params: string[] = currentPath.split('/').filter((path: string) => path);

  const availableTabs: Record<string, RouteName> = {
    'character-details': RouteNameOptions.CharacterDetails,
    combat: RouteNameOptions.Combat,
    'skills-and-attributes': RouteNameOptions.SkillsAndAttributes,
    inventory: RouteNameOptions.Inventory,
    notes: RouteNameOptions.Notes,
  };
  currentTab.value = availableTabs[params[2]];

  if (!characterStore.currentCharacter.characterUUID) {
    const urlCharacterUUID = params[1];

    await characterStore.getCharacter({
      userID: userStore.userData.id,
      characterUUID: urlCharacterUUID,
    });
  }
});
onBeforeUnmount(() => {
  characterStore.setCurrentCharacterData(emptyCharacterMock);
});

const currentTab = ref<RouteName>();

const changeTabs = (tab: RouteName) => {
  currentTab.value = tab;
  router.push({ name: tab });
};
</script>

<template>
  <MyCard
    id="character-sheet-view"
    class="pa-4 pb-6 overflow flex flex-column"
    height="90%"
    width="80%"
  >
    <div id="tabs-area" class="mt-1 mb-8 flex flex-wrap justify-center">
      <MyButton
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.CharacterDetails }"
        width="200px"
        @click="changeTabs(RouteNameOptions.CharacterDetails)"
      >
        {{ $t('character_sheet.tabs.character_details') }}
      </MyButton>

      <MyButton
        :key="currentTab"
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.Combat }"
        width="200px"
        @click="changeTabs(RouteNameOptions.Combat)"
      >
        {{ $t('character_sheet.tabs.combat') }}
      </MyButton>

      <MyButton
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.SkillsAndAttributes }"
        width="200px"
        @click="changeTabs(RouteNameOptions.SkillsAndAttributes)"
      >
        {{ $t('character_sheet.tabs.skills_and_attributes') }}
      </MyButton>

      <MyButton
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.Inventory }"
        width="200px"
        @click="changeTabs(RouteNameOptions.Inventory)"
      >
        {{ $t('character_sheet.tabs.inventory') }}
      </MyButton>

      <MyButton
        class="character-sheet-tab"
        :class="{ 'active-tab': currentTab === RouteNameOptions.Notes }"
        width="200px"
        @click="changeTabs(RouteNameOptions.Notes)"
      >
        {{ $t('character_sheet.tabs.notes') }}
      </MyButton>
    </div>

    <div id="character-sheet-body" class="flex-grow-1">
      <RouterView />
    </div>

    <DiceRollerDisplay />
  </MyCard>
</template>

<style lang="scss" scoped>
#tabs-area {
  .character-sheet-tab {
    @extend .ma-2;
  }
  .active-tab {
    background: $primary;
  }
}

@media (min-height: 1000px) {
  #character-sheet-view {
    overflow: hidden;

    #character-sheet-body {
      overflow: auto;
    }
  }
}
</style>
