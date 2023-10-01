<script lang="ts" setup>
import { RouteNameOptions } from '@/types';
</script>

<template>
  <div id="footer-bar" class="flex align-center">
    <router-link
      id="privacy-policy-link"
      class="router-link pl-6"
      :to="{ name: RouteNameOptions.PrivacyPolicy }"
    >
      {{ $t('footer.links.privacy_policy') }}
    </router-link>

    <router-link
      id="terms-and-conditions-link"
      class="router-link pl-6"
      :to="{ name: RouteNameOptions.TermsAndConditions }"
    >
      {{ $t('footer.links.terms_and_conditions') }}
    </router-link>

    <router-link
      id="contact-us-link"
      class="router-link pl-6"
      :to="{ name: RouteNameOptions.ContactUs }"
    >
      {{ $t('footer.links.contact_us') }}
    </router-link>
  </div>
</template>

<style lang="scss" scoped>
#footer-bar {
  height: 64px;
  width: 100vw;
  background: $secondary-background;
  z-index: 1000;

  .router-link {
    color: $primary-text;
    font-size: 12px;
  }
}
</style>
