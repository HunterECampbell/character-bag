<template>
  <div id="character-creation-page" class="view">
    <CharacterCreationRaces />
  </div>
</template>

<script>
import CharacterCreationRaces from "@/components/characterCreation/CharacterCreationRaces.vue";

export default {
  name: "CharacterCreation",
  components: {
    CharacterCreationRaces,
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#character-creation-page {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow: auto;
  padding: 48px 32px;
}
</style>
