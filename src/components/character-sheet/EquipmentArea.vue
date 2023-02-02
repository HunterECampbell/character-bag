<script lang="ts" setup>
import { computed } from 'vue';
import { useEquipmentStore } from '@/stores/character/equipment/equipment.store';

import MyTextarea from '../my-components/MyTextarea.vue';

const equipmentStore = useEquipmentStore();

const equipmentComputed = computed({
  get(): string {
    return equipmentStore.equipment;
  },
  set(value: string): void {
    equipmentStore.setEquipment(value);
  },
});

const setEquipment = (value: string): void => {
  equipmentComputed.value = value;
};
</script>

<template>
  <section id="equipment-area" class="width-100-percent flex-column-center">
    <h1 id="equipment-title" class="header my-0">
      {{ $t('character_sheet.equipment.title') }}
    </h1>

    <my-textarea
      class="mt-6"
      :name="$t('character_sheet.equipment.title')"
      :value="equipmentComputed"
      @input="setEquipment"
    />
  </section>
</template>

<style lang="scss" scoped></style>
