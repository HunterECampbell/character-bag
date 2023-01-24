<script lang="ts" setup>
import MyModal from '@/components/my-components/MyModal.vue';

const emit = defineEmits(['click-outside']);
const props = defineProps<{
  height?: string;
  size?: string;
  width?: string;
}>();
</script>

<template>
  <my-modal
    id="add-xp-modal"
    :size="props.size"
    :height="props.height"
    :width="props.width"
    @click-outside="emit('click-outside')"
  ></my-modal>
</template>

<style lang="scss" scoped>
#add-xp-modal {
  position: absolute;
  top: 0;
  left: 0;
}
</style>
