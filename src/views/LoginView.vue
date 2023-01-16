<script lang="ts" setup>
import BagLoginIcon from '@/assets/svg-components/bag-login-icon.vue';
import MyCard from '@/components/my-components/MyCard.vue';
</script>

<template>
  <my-card id="login-view" height="80%" width="40%">
    <section id="login-main-top-area" class="flex-center-column">
      <BagLoginIcon id="login-icon" />
      <h1 class="h-main">{{ $t('login.header') }}</h1>
    </section>

    <section id="login-main-bottom-area"></section>
  </my-card>
</template>

<style lang="scss" scoped>
#login-view {
  #login-main-top-area {
    #login-icon {
      fill: none;
      height: 300px;
    }
  }
}
</style>
