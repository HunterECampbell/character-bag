<template>
  <div id="character-bag-page" class="view">
    <CharacterBagHeader />

    <CharacterBagEmpty v-if="MOCK_characters.length === 0" />
    <CharacterBagTileView v-else :characters="MOCK_characters" />
  </div>
</template>

<script>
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
  data() {
    return {
      MOCK_characters: [
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "1",
          name: "Ragnar the Wise",
          color: "ruby",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
      ],
    };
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
