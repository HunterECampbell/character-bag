<script lang="ts" setup>
import { useGeneralStore } from '@/stores/general';

const generalStore = useGeneralStore();

import type { Color } from '@/global-types';

const btnSize = '100px';
const colors: Color[] = [
  'jasper',
  'ruby',
  'amber',
  'carnelian',
  'dissonantDiamond',
  'agate',
  'citrineAmethyst',
  'emerald',
  'opal',
  'blueTopaz',
  'lapisLazuli',
  'sapphire',
  'moonstone',
  'amethyst',
  'alexandrite',
  'roseQuartz',
  'tourmaline',
  'tigersEye',
  'bronzite',
  'cacholong',
  'cabochon',
  'onyx',
  'obsidian',
];
</script>

<template>
  <section class="color-picker-component d-flex justify-center flex-wrap">
    <div v-for="color in colors" :key="color" class="color-div-area">
      <p
        class="color-div-label"
        :class="{
          'two-line-label':
            color === 'dissonantDiamond' || color === 'citrineAmethyst' || color === 'roseQuartz',
        }"
      >
        {{ $t(`settings.colors.${color}`) }}
      </p>
      <v-btn
        :id="color"
        class="color-div"
        :height="btnSize"
        :width="btnSize"
        @click="generalStore.setThemeColor({ color })"
      >
        <div
          v-if="generalStore.currentColorGetter === color"
          :id="`${color}-selected`"
          class="selected rounded-circle"
        />
      </v-btn>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.color-picker-component {
  .color-div-area {
    width: 150px;
    margin: 24px;
    display: flex;
    align-items: center;
    flex-direction: column;

    .color-div {
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;

      $selected-size: 50px;
      .selected {
        height: $selected-size;
        width: $selected-size;
        background: white;
        opacity: 0.6;
      }
    }

    .color-div-label {
      text-align: center;
      margin-bottom: 4px;
      height: 38px;
      font-size: 28px;
      line-height: 1.25;
    }
    .two-line-label {
      margin-bottom: 40px;
      margin-top: -36px;
    }
  }

  #jasper {
    background: linear-gradient(to bottom right, #d9a3ac, #a63737, #730202, #bf2011);
  }
  #ruby {
    background: linear-gradient(to bottom right, #7c3f3c, #c23339, #640f0a, #a01a14, #43080a);
  }

  #amber {
    background: linear-gradient(to bottom right, #f2b705, #d98e04, #d97904, #bf4904, #a62103);
  }
  #carnelian {
    background: linear-gradient(to bottom right, #f2e2ce, #f2bf91, #f2845c, #a67e76, #bf4c41);
  }
  #dissonantDiamond {
    background: linear-gradient(to bottom right, #eaeb9b, #687f85, #a43d39, #e8af6b, #da4271);
  }

  #agate {
    background: linear-gradient(to bottom right, #7698a6, #f2be5c, #f29c50, #f2d5c4, #734b43);
  }
  #citrineAmethyst {
    background: linear-gradient(to bottom right, #9144a6, #f2d377, #bfa834, #736002);
  }

  #emerald {
    background: linear-gradient(to bottom right, #05f240, #04bf45, #038c33, #025928, #014029);
  }
  #opal {
    background: linear-gradient(to bottom right, #f2c4b3, #f2eda0, #05f29b, #82d9c9, #05f2c7);
  }

  #blueTopaz {
    background: linear-gradient(to bottom right, #9bf2ea, #80e7f2, #77c7d9, #2d6673);
  }
  #lapisLazuli {
    background: linear-gradient(to bottom right, #f0ce35, #8382ff, #3535f0, #1414a3);
  }
  #sapphire {
    background: linear-gradient(to bottom right, #05c7f2, #0468bf, #0455bf, #023059, #011126);
  }

  #moonstone {
    background: linear-gradient(to bottom right, #f2f2f2, #f2ccb6, #a39fbf, #6f618c, #8c6983);
  }
  #amethyst {
    background: linear-gradient(to bottom right, #d4b4d9, #b988bf, #7d458c, #532259);
  }
  #alexandrite {
    background: linear-gradient(to bottom right, #67dac9, #dd53a3, #812170, #c2b6fd, #35758c);
  }

  #roseQuartz {
    background: linear-gradient(to bottom right, #f2f2f2, #f2bdbd, #f2b3bf, #f28d8d, #f2808a);
  }
  #tourmaline {
    background: linear-gradient(to bottom right, #73672f, #f2f2f2, #bf959d, #bf3f6e, #a63856);
  }

  #tigersEye {
    background: linear-gradient(
      to bottom right,
      #734b02,
      #040002,
      #f2c46d,
      #3d1309,
      #d9a05b,
      #a67458,
      #d9d9d9,
      #8c5c4a
    );
  }
  #bronzite {
    background: linear-gradient(to bottom right, #bf7e45, #a66b49, #8c5e4d, #592c22);
  }

  #cacholong {
    background: linear-gradient(to bottom right, #bfbc8e, #bfbfbf, #a69f94, #f2f2f2, #595959);
  }
  #cabochon {
    background: linear-gradient(to bottom right, #becac0, #5c6568, #e8e6da, #798c89, #384043);
  }

  #onyx {
    background: linear-gradient(to bottom right, #364959, #171f26, #070b0d);
  }
  #obsidian {
    background: linear-gradient(to bottom right, #3e1f6c, #201736, #100b16, #020103);
  }
}
</style>
