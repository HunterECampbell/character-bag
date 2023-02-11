<script lang="ts" setup>
import PrivacyPolicy from '@/components/consent-forms/PrivacyPolicy.vue';

import MyCard from '@/components/my-components/MyCard.vue';
</script>

<template>
  <my-card height="90%" width="80%" class="overflow">
    <PrivacyPolicy id="privacy-policy-view" class="pa-8" />
  </my-card>
</template>

<style lang="scss" scoped></style>
