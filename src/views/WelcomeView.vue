<script lang="ts" setup>
import { RouteNameOptions } from '@/types';
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';

const { t } = useI18n();

useHead({
  title: t('pages.welcome_page'),
  meta: [
    {
      name: t('pages.meta_tags.welcome_page.name'),
      content: t('pages.meta_tags.welcome_page.content'),
    },
  ],
});
</script>

<template>
  <div id="welcome-view" class="text-left overflow">
    <div id="width-wrapper" class="mb-12 mx-auto">
      <h1 id="welcome">{{ $t('welcome.header') }}</h1>

      <h2 id="alpha-title" class="mb-2">{{ $t('pages.developing.message_title') }}</h2>
      <p id="alpha-message" class="mt-0 mb-8">
        {{ $t('pages.developing.message') }}
        <router-link
          class="contact-us-link px-2 rounded"
          :to="{ name: RouteNameOptions.ContactUs }"
        >
          {{ $t('footer.links.contact_us') }} </router-link
        >!
      </p>

      <p id="brief-summary">{{ $t('welcome.summary') }}</p>

      <section id="what-is-area" class="section-area">
        <img
          class="img"
          src="@/assets/images/what_is_character_bag.png"
          :alt="$t('welcome.what_is.header')"
        />

        <div class="message-area message-right">
          <h2 class="message-header">{{ $t('welcome.what_is.header') }}</h2>
          <p class="message-description">{{ $t('welcome.what_is.description') }}</p>
        </div>
      </section>

      <section id="xp-management-area" class="section-area">
        <div class="message-area message-left">
          <h2 class="message-header">{{ $t('welcome.xp_management.header') }}</h2>
          <p class="message-description">{{ $t('welcome.xp_management.description') }}</p>
        </div>

        <img
          class="img"
          src="@/assets/images/xp_management.png"
          :alt="$t('welcome.xp_management.header')"
        />
      </section>

      <section id="health-area" class="section-area">
        <div class="message-area message-left">
          <h2 class="message-header">{{ $t('welcome.health.header') }}</h2>
          <p class="message-description">{{ $t('welcome.health.description') }}</p>
        </div>

        <img
          class="img"
          src="@/assets/images/health_management.png"
          :alt="$t('welcome.health.header')"
        />
      </section>

      <section id="quick-stats-area" class="section-area">
        <img
          class="img"
          src="@/assets/images/quick_stats.png"
          :alt="$t('welcome.quick_stats.header')"
        />

        <div class="message-area message-right">
          <h2 class="message-header">{{ $t('welcome.quick_stats.header') }}</h2>
          <p class="message-description">{{ $t('welcome.quick_stats.description') }}</p>
        </div>
      </section>

      <section id="coins-area" class="section-area">
        <img
          class="img"
          src="@/assets/images/coin_management.png"
          :alt="$t('welcome.coins.header')"
        />

        <div class="message-area message-right">
          <h2 class="message-header">{{ $t('welcome.coins.header') }}</h2>
          <p class="message-description">{{ $t('welcome.coins.description') }}</p>
        </div>
      </section>

      <section id="spells-area" class="section-area">
        <div class="message-area message-left">
          <h2 class="message-header">{{ $t('welcome.spells.header') }}</h2>
          <p class="message-description">{{ $t('welcome.spells.description') }}</p>
        </div>

        <img
          class="img"
          src="@/assets/images/spell_management.png"
          :alt="$t('welcome.spells.header')"
        />
      </section>

      <section id="abilities-and-skills-area" class="section-area">
        <div class="message-area message-left">
          <h2 class="message-header">{{ $t('welcome.abilities.header') }}</h2>
          <p class="message-description">{{ $t('welcome.abilities.description') }}</p>
        </div>

        <img
          class="img"
          src="@/assets/images/ability_scores_and_skills.png"
          :alt="$t('welcome.abilities.header')"
        />
      </section>

      <section id="themes-area" class="section-area">
        <img class="img" src="@/assets/images/themes.png" :alt="$t('welcome.themes.header')" />

        <div class="message-area message-right">
          <h2 class="message-header">{{ $t('welcome.themes.header') }}</h2>
          <p class="message-description">{{ $t('welcome.themes.description') }}</p>
        </div>
      </section>

      <p id="conclusion">{{ $t('welcome.conclusion') }}</p>

      <section id="faqs-area">
        <h2 class="message-header mt-8 mb-0">{{ $t('welcome.faqs.header') }}</h2>

        <div class="q-and-a-area">
          <p class="question mt-3">{{ $t('welcome.faqs.faq_1.question') }}</p>
          <p class="answer">{{ $t('welcome.faqs.faq_1.answer') }}</p>
        </div>

        <div class="q-and-a-area">
          <p class="question">{{ $t('welcome.faqs.faq_2.question') }}</p>
          <p class="answer">{{ $t('welcome.faqs.faq_2.answer') }}</p>
        </div>

        <div class="q-and-a-area">
          <p class="question">{{ $t('welcome.faqs.faq_3.question') }}</p>
          <p class="answer">{{ $t('welcome.faqs.faq_3.answer') }}</p>
        </div>

        <div class="q-and-a-area">
          <p class="question">{{ $t('welcome.faqs.faq_4.question') }}</p>
          <p class="answer">{{ $t('welcome.faqs.faq_4.answer') }}</p>
        </div>

        <div class="q-and-a-area">
          <p class="question">{{ $t('welcome.faqs.faq_5.question') }}</p>
          <p class="answer">
            {{ $t('welcome.faqs.faq_5.answer_1') }}
            <router-link
              class="contact-us-link px-2 rounded"
              :to="{ name: RouteNameOptions.ContactUs }"
            >
              {{ $t('footer.links.contact_us') }}
            </router-link>
            {{ $t('welcome.faqs.faq_5.answer_2') }}
          </p>
        </div>
      </section>
    </div>
  </div>
</template>

<style lang="scss" scoped>
#welcome-view {
  max-height: 100%;

  #width-wrapper {
    max-width: 80%;

    #welcome {
      font-size: 48px;
      text-align: center;
    }

    #alpha-message {
      font-size: 22px;
    }

    .contact-us-link {
      background: rgba($primary-text, 0.9);
    }

    #brief-summary,
    #conclusion {
      font-size: 18px;
    }

    #what-is-area {
      @extend .mt-12;
    }

    #themes-area {
      @extend .mb-12;
    }

    #faqs-area {
      .message-header {
        font-size: 32px;
      }

      .q-and-a-area {
        @extend .mb-4;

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
      @extend .my-16;

      .img {
        @extend .rounded;
        @extend .pa-3;

        $img-width: 700px;
        $img-height: calc($img-width / 2);
        height: $img-height;
        min-height: $img-height;
        max-height: $img-height;
        width: $img-width;
        min-width: $img-width;
        max-width: $img-width;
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
  .section-area {
    flex-direction: column;

    .img {
      $img-width: 600px !important;
      $img-height: 300px !important;
      height: $img-height;
      min-height: $img-height;
      max-height: $img-height;
      width: $img-width;
      min-width: $img-width;
      max-width: $img-width;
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
  .section-area {
    flex-direction: column;

    .img {
      $img-width: 275px !important;
      $img-height: 137.5px !important;
      height: $img-height;
      min-height: $img-height;
      max-height: $img-height;
      width: $img-width;
      min-width: $img-width;
      max-width: $img-width;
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
