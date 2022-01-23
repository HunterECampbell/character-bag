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
          color: "jasper",
          class: "Barbarian",
          race: "Goliath",
        },
        {
          uuid: "2",
          name: "Pickle Dragoo",
          color: "ruby",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "3",
          name: "Pickle Dragoo",
          color: "amber",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "4",
          name: "Pickle Dragoo",
          color: "carnelian",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "5",
          name: "Pickle Dragoo",
          color: "dissonantDiamond",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "6",
          name: "Pickle Dragoo",
          color: "agate",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "7",
          name: "Pickle Dragoo",
          color: "citrineAmethyst",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "8",
          name: "Pickle Dragoo",
          color: "emerald",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "9",
          name: "Pickle Dragoo",
          color: "opal",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "10",
          name: "Pickle Dragoo",
          color: "blueTopaz",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "11",
          name: "Pickle Dragoo",
          color: "lapisLazuli",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "12",
          name: "Pickle Dragoo",
          color: "sapphire",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "13",
          name: "Pickle Dragoo",
          color: "amethyst",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "14",
          name: "Pickle Dragoo",
          color: "alexandrite",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "15",
          name: "Pickle Dragoo",
          color: "roseQuartz",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "16",
          name: "Pickle Dragoo",
          color: "tourmaline",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "17",
          name: "Pickle Dragoo",
          color: "granite",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "18",
          name: "Pickle Dragoo",
          color: "moonstone",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "19",
          name: "Pickle Dragoo",
          color: "crystallizedLavaRock",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "20",
          name: "Pickle Dragoo",
          color: "onyx",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "21",
          name: "Pickle Dragoo",
          color: "bronzite",
          class: "Sorcerer",
          race: "Dragonborn",
        },
        {
          uuid: "22",
          name: "Pickle Dragoo",
          color: "brick",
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
