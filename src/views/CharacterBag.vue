<template>
  <div id="character-bag-page" class="view">
    <WeaponDisplay
      proficient
      name="Light Crossbow"
      damage="1d6"
      damageType="Bludgeoning"
      :properties="['2 Handed', 'Ammunition', 'Heavy']"
    />
    <WeaponDisplay
      equipped
      name="Morningstar"
      damage="1d6"
      damageType="Bludgeoning"
      :properties="['2 Handed', 'Ammunition']"
    />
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
import WeaponDisplay from '../components/general/WeaponDisplay.vue';

export default {
  name: 'CharacterBag',
  components: {
    CharacterBagHeader,
    CharacterBagEmpty,
    CharacterBagTileView,
    WeaponDisplay,
  },
  computed: {
    ...mapGetters('characters', ['characters']),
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
