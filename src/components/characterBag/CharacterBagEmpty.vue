<script lang="ts" setup>
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
</script>

<template>
  <div id="empty-character-bag">
    <h1 id="empty-header-welcome" class="ma-0">
      {{ $t('character_bag.empty.welcome_start') }} {{ userStore.usernameGetter
      }}{{ $t('character_bag.empty.welcome_end') }}
    </h1>
    <h1 id="empty-header-click" class="mt-0 mb-8">
      {{ $t('character_bag.empty.press_button') }}
    </h1>
  </div>
</template>

<style lang="scss" scoped>
@import '@/styles/index.scss';

#empty-character-bag {
  text-align: center;
}

@media (max-width: $phone) {
  #empty-header-click {
    margin-bottom: 0 !important;
  }
}
</style>
