<template>
  <div id="character-bag-page" class="view">
    <CharacterBagHeader />

    <CharacterBagEmpty v-if="characters.length === 0" />
    <CharacterBagTileView v-else :characters="characters" />
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import CharacterBagHeader from "@/components/characterBag/CharacterBagHeader.vue";
import CharacterBagEmpty from "@/components/characterBag/CharacterBagEmpty.vue";
import CharacterBagTileView from "@/components/characterBag/CharacterBagTileView.vue";

export default {
  name: "CharacterBag",
  components: {
    CharacterBagHeader,
    CharacterBagEmpty,
    CharacterBagTileView,
  },
  computed: {
    ...mapGetters("characters", ["characters"]),
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#character-bag-page {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
</style>
