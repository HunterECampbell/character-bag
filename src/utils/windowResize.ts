import { ref } from 'vue';

export const phone = 450;
export const tablet = 900;
export const windowHeight = ref(window.innerHeight);
export const windowWidth = ref(window.innerWidth);

window.addEventListener(
  'resize',
  function () {
    windowHeight.value = window.innerHeight;
    windowWidth.value = window.innerWidth;
  },
  true,
);
