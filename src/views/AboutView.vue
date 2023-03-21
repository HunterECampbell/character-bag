<script lang="ts" setup></script>

<template>
  <div id="about-view" class="text-left overflow">
    <div id="width-wrapper" class="mx-auto">
      <h1 id="welcome">{{ $t('about.header') }}</h1>

      <p id="brief-summary">{{ $t('about.summary') }}</p>

      <section id="what-is-area" class="section-area">
        <img class="gif" src="@/assets/gifs/character-creation.gif" />

        <div class="message-area message-right">
          <h2 class="message-header">{{ $t('about.what_is.header') }}</h2>
          <p class="message-description">{{ $t('about.what_is.description') }}</p>
        </div>
      </section>

      <section id="xp-management-area" class="section-area">
        <div class="message-area message-left">
          <h2 class="message-header">{{ $t('about.xp_management.header') }}</h2>
          <p class="message-description">{{ $t('about.xp_management.description') }}</p>
        </div>

        <img class="gif" src="@/assets/gifs/xp-management.gif" />
      </section>

      <section id="health-area" class="section-area">
        <div class="message-area message-left">
          <h2 class="message-header">{{ $t('about.health.header') }}</h2>
          <p class="message-description">{{ $t('about.health.description') }}</p>
        </div>

        <img class="gif" src="@/assets/gifs/health.gif" />
      </section>

      <section id="quick-stats-area" class="section-area">
        <img class="gif" src="@/assets/gifs/quick-stats.gif" />

        <div class="message-area message-right">
          <h2 class="message-header">{{ $t('about.quick_stats.header') }}</h2>
          <p class="message-description">{{ $t('about.quick_stats.description') }}</p>
        </div>
      </section>

      <section id="coins-area" class="section-area">
        <img class="gif" src="@/assets/gifs/coins.gif" />

        <div class="message-area message-right">
          <h2 class="message-header">{{ $t('about.coins.header') }}</h2>
          <p class="message-description">{{ $t('about.coins.description') }}</p>
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#about-view {
  max-height: 100%;

  #width-wrapper {
    max-width: 80%;

    #welcome {
      font-size: 48px;
      text-align: center;
    }

    #brief-summary {
      font-size: 18px;
    }

    #what-is-area {
      margin-top: 100px;
    }

    .section-area {
      @extend .flex;

      $section-margin: 120px;
      margin-top: $section-margin;
      margin-bottom: $section-margin;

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

        .message-header {
          @extend .mt-0;
          @extend .mb-2;

          font-size: 32px;
        }

        .message-description {
          @extend .my-0;

          font-size: 18px;
        }
      }
    }
  }
}
</style>
