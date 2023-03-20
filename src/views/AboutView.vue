<script lang="ts" setup></script>

<template>
  <div id="about-view" class="overflow">
    <h1 id="welcome">{{ $t('about.header') }}</h1>

    <p id="brief-summary">{{ $t('about.summary') }}</p>

    <section id="create-your-character-area" class="section-area">
      <img class="gif" src="@/assets/gifs/create-your-character.gif" />

      <div class="message-area message-right">
        <h2 class="message-header">{{ $t('about.create_character.header') }}</h2>
        <p class="message-description">{{ $t('about.create_character.description') }}</p>
      </div>
    </section>
  </div>
</template>

<style lang="scss" scoped>
#about-view {
  #welcome {
    font-size: 48px;
  }

  .section-area {
    @extend .flex;

    .gif {
      @extend .rounded;
      @extend .pa-3;

      height: 350px;
      width: 700px;
      border: solid 3px $primary;
    }

    .message-right {
      @extend .pl-4;
    }
    .message-left {
      @extend .pr-4;
    }

    .message-area {
      @extend .flex;
      @extend .flex-column;
      @extend .justify-center;
      @extend .text-left;

      .message-header {
        @extend .mt-0;
        @extend .mb-2;
      }

      .message-description {
        @extend .my-0;
      }
    }
  }
}
</style>
