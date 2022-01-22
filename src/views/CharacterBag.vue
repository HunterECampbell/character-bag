<template>
  <div id="character-bag-page" class="view">
    <EmptyCharacterBag />
  </div>
</template>

<script>
import EmptyCharacterBag from "@/components/characterBag/EmptyCharacterBag.vue";

export default {
  name: "CharacterBag",
  components: {
    EmptyCharacterBag,
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#character-bag-page {
  justify-content: center;
}
</style>
