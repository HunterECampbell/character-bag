<script lang="ts" setup>
import MyCard from '@/components/my-components/MyCard.vue';

import NameAndXP from '@/components/character-sheet/NameAndXP.vue';
</script>

<template>
  <my-card id="character-sheet-view" class="pa-4 overflow flex" height="90%" width="80%">
    <NameAndXP />
  </my-card>
</template>
