<script lang="ts" setup>
export interface Props {
  isButton?: boolean;
  textbody: string;
  textbodyAsDescription?: boolean;
  title: string;
}
const componentProps = withDefaults(defineProps<Props>(), {
  isButton: false,
  textbodyAsDescription: false,
});

const size = '200px';
</script>

<template>
  <v-card
    v-if="!isButton"
    color="primary"
    class="pa-3 elevation-4 rounded-lg text-uppercase d-flex justify-center align-center"
    :height="size"
    :width="size"
  >
    <p class="title mt-0 mb-1">
      {{ componentProps.title }}
    </p>

    <p class="textbody" :class="{ 'textbody-as-description': textbodyAsDescription }">
      {{ componentProps.textbody }}
    </p>
  </v-card>

  <v-btn
    v-else
    color="primary"
    class="pa-3 elevation-4 rounded-lg d-flex justify-center align-center"
    :size="size"
  >
    <p class="title mt-0 mb-1">
      {{ componentProps.title }}
    </p>

    <p class="textbody" :class="{ 'textbody-as-description': textbodyAsDescription }">
      {{ componentProps.textbody }}
    </p>
  </v-btn>
</template>

<style lang="scss" scoped>
.title {
  position: absolute;
  top: 12px;
  font-size: 16px;
}

.title,
.textbody {
  letter-spacing: 1px;
  line-height: 1.15;
  font-weight: bold;
  color: var(--primary-text-color);
  text-align: center;
}

.textbody {
  font-size: 18px;
  white-space: pre-line;
}
.textbody-as-description {
  font-size: 16px !important;
}
</style>
