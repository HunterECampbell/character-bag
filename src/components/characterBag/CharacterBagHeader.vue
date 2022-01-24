<template>
  <div id="character-bag-header">
    <div id="character-bag-left-area" class="header-section" />

    <div id="character-bag-center-area" class="header-section">
      <button id="add-character-button" @click="createCharacter">
        <BagAddCharacterIcon id="add-character-icon-button" />
      </button>
    </div>

    <div id="character-bag-right-area" class="header-section"></div>
  </div>
</template>

<script>
import BagAddCharacterIcon from "@/assets/icons/BagIcons/BagAddCharacterIcon.svg";

export default {
  name: "CharacterBagHeader",
  components: {
    BagAddCharacterIcon,
  },
  methods: {
    createCharacter() {
      // TODO: Create character
      console.log("Create Character");
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#character-bag-header {
  display: flex;
  justify-content: center;
  margin-top: 32px;

  .header-section {
    width: 33%;
  }

  #character-bag-center-area {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 48px;

    #add-character-button {
      height: 121px;
      width: 121px;
      border-radius: 50%;
      background: var(--primary-color);
      box-shadow: $box-shadow;
      display: flex;
      justify-content: center;
      align-items: center;

      &:hover {
        background: var(--primary-color-lighter);
      }
    }
  }
}
</style>
