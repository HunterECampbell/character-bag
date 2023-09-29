<script lang="ts" setup>
import { useHead } from '@unhead/vue';
import { useI18n } from 'vue-i18n';

import MyCard from '@/components/my-components/MyCard.vue';
import TermsAndConditions from '@/components/consent-forms/TermsAndConditions.vue';

const { t } = useI18n();

useHead({
  title: t('pages.terms_and_conditions'),
  meta: [
    {
      name: t('pages.meta_tags.terms_and_conditions.name'),
      content: t('pages.meta_tags.terms_and_conditions.content'),
    },
  ],
});
</script>

<template>
  <my-card height="90%" width="80%" class="overflow">
    <TermsAndConditions id="terms-and-conditions-view" class="pa-8" />
  </my-card>
</template>

<style lang="scss" scoped></style>
