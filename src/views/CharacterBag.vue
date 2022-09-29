<template>
  <div id="character-bag-page" class="view">
    <ArmorDisplay :armorDetails="armors[0]" :dexterity="1" proficient />
    <ArmorDisplay :armorDetails="armors[1]" equipped />
    <ArmorDisplay :armorDetails="armors[5]" />
    <ArmorDisplay :armorDetails="armors[10]" />
    <ArmorDisplay :armorDetails="armors[13]" :dexterity="2" proficient equipped />
    <CharacterBagHeader />

    <CharacterBagEmpty v-if="characters.length === 0" />
    <CharacterBagTileView v-else />
  </div>
</template>

<script>
import { mapGetters } from 'vuex';
import CharacterBagHeader from '@/components/characterBag/CharacterBagHeader.vue';
import CharacterBagEmpty from '@/components/characterBag/CharacterBagEmpty.vue';
import CharacterBagTileView from '@/components/characterBag/CharacterBagTileView.vue';
import ArmorDisplay from '@/components/general/ArmorDisplay.vue';
import armorsJSON from '@/dataJSON/armorsJSON';

export default {
  name: 'CharacterBag',
  components: {
    ArmorDisplay,
    CharacterBagHeader,
    CharacterBagEmpty,
    CharacterBagTileView,
  },
  computed: {
    ...mapGetters('characters', ['characters']),
    armors() {
      return armorsJSON;
    },
  },
};
</script>

<style lang="scss" scoped>
#character-bag-page {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
</style>
