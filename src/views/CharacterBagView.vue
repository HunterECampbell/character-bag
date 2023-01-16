<script lang="ts" setup>
import { logout } from '@/utils';

import MyCard from '@/components/my-components/MyCard.vue';
</script>

<template>
  <my-card id="character-bag-view">
    <button @click="logout">Logout</button>
  </my-card>
</template>
