<template>
  <div id="character-creation-description-area">
    <section id="character-creation-description" class="card">
      <h1 id="creation-description-header" class="card-header">
        {{ $t('character_creation.description.header') }}
      </h1>

      <div id="description-character-name-area">
        <label for="description-character-name">
          {{ $t('character_creation.description.labels.name') }}
        </label>
        <input id="description-character-name" />
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'CharacterCreationDescription',
};
</script>

<style lang="scss" scoped>
#character-creation-description-area {
  height: 94%;
  margin-top: -42px;

  #character-creation-description {
    overflow: auto;
    height: 100%;

    #description-character-name-area {
      display: flex;
      flex-direction: column;
      justify-content: center;

      #description-character-name {
        width: inherit;
      }
    }
  }
}
</style>
