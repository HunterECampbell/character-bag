<script lang="ts" setup>
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';

import MyCard from '@/components/my-components/MyCard.vue';
import PrivacyPolicy from '@/components/consent-forms/PrivacyPolicy.vue';

const { t } = useI18n();

useHead({
  title: t('pages.privacy_policy'),
  meta: [
    {
      name: t('pages.meta_tags.privacy_policy.name'),
      content: t('pages.meta_tags.privacy_policy.content'),
    },
  ],
});
</script>

<template>
  <my-card height="90%" width="80%" class="overflow">
    <PrivacyPolicy id="privacy-policy-view" class="pa-8" />
  </my-card>
</template>

<style lang="scss" scoped></style>
