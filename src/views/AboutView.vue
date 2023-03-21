<script lang="ts" setup></script>

<template>
  <div id="about-view" class="text-left overflow">
    <div id="width-wrapper" class="mb-12 mx-auto">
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

      <section id="abilities-and-skills-area" class="section-area">
        <div class="message-area message-left">
          <h2 class="message-header">{{ $t('about.abilities.header') }}</h2>
          <p class="message-description">{{ $t('about.abilities.description') }}</p>
        </div>

        <img class="gif" src="@/assets/gifs/abilities-and-skills.gif" />
      </section>

      <section id="themes-area" class="section-area">
        <div class="message-area message-left">
          <h2 class="message-header">{{ $t('about.themes.header') }}</h2>
          <p class="message-description">{{ $t('about.themes.description') }}</p>
        </div>

        <img class="gif" src="@/assets/gifs/themes.gif" />
      </section>

      <p id="conclusion">{{ $t('about.conclusion') }}</p>

      <section id="faqs-area">
        <h2 class="message-header mt-16">{{ $t('about.faqs.header') }}</h2>

        <div class="q-and-a-area">
          <p class="question">{{ $t('about.faqs.faq_1.question') }}</p>
          <p class="answer">{{ $t('about.faqs.faq_1.answer') }}</p>
        </div>

        <div class="q-and-a-area">
          <p class="question">{{ $t('about.faqs.faq_2.question') }}</p>
          <p class="answer">{{ $t('about.faqs.faq_2.answer') }}</p>
        </div>

        <div class="q-and-a-area">
          <p class="question">{{ $t('about.faqs.faq_3.question') }}</p>
          <p class="answer">{{ $t('about.faqs.faq_3.answer') }}</p>
        </div>

        <div class="q-and-a-area">
          <p class="question">{{ $t('about.faqs.faq_4.question') }}</p>
          <p class="answer">{{ $t('about.faqs.faq_4.answer') }}</p>
        </div>

        <div class="q-and-a-area">
          <p class="question">{{ $t('about.faqs.faq_5.question') }}</p>
          <p class="answer">{{ $t('about.faqs.faq_5.answer') }}</p>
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

    #brief-summary,
    #conclusion {
      font-size: 18px;
    }

    #what-is-area {
      @extend .mt-16;
    }

    #themes-area {
      @extend .mb-16;
    }

    #faqs-area {
      .message-header {
        font-size: 32px;
      }

      .q-and-a-area {
        @extend .mb-8;

        .question {
          @extend .mb-1;

          font-size: 22px;
        }

        .answer {
          @extend .mt-0;

          font-size: 18px;
        }
      }
    }

    .section-area {
      @extend .flex;

      $section-margin: 120px;
      margin-top: $section-margin;
      margin-bottom: $section-margin;

      .gif {
        @extend .rounded;
        @extend .pa-3;

        $gif-width: 700px;
        $gif-height: calc($gif-width / 2);
        height: $gif-height;
        min-height: $gif-height;
        max-height: $gif-height;
        width: $gif-width;
        min-width: $gif-width;
        max-width: $gif-width;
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

@media (min-width: $phone) and (max-width: $tablet) {
  #what-is-area {
    margin-top: 48px !important;
  }

  #themes-area {
    margin-bottom: 48px !important;
  }

  .section-area {
    flex-direction: column;
    margin: 64px 0 !important;

    .gif {
      $gif-width: 600px !important;
      $gif-height: 300px !important;
      height: $gif-height;
      min-height: $gif-height;
      max-height: $gif-height;
      width: $gif-width;
      min-width: $gif-width;
      max-width: $gif-width;
      order: 2;
    }

    .message-area {
      order: 1;
      margin-bottom: 16px;
      padding: 0 !important;
    }
  }

  .q-and-a-area {
    margin-bottom: 12px !important;
  }
}

@media (max-width: $phone) {
  #what-is-area {
    margin-top: 48px !important;
  }

  #themes-area {
    margin-bottom: 48px !important;
  }

  .section-area {
    flex-direction: column;
    margin: 64px 0 !important;

    .gif {
      $gif-width: 300px !important;
      $gif-height: 150px !important;
      height: $gif-height;
      min-height: $gif-height;
      max-height: $gif-height;
      width: $gif-width;
      min-width: $gif-width;
      max-width: $gif-width;
      order: 2;
    }

    .message-area {
      order: 1;
      margin-bottom: 16px;
      padding: 0 !important;
    }
  }

  .q-and-a-area {
    margin-bottom: 12px !important;
  }
}
</style>
