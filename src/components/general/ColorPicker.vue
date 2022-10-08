<script lang="ts" setup>
import { useGeneralStore } from '@/stores/general';

const generalStore = useGeneralStore();
</script>

<template>
  <section class="color-picker-component d-flex justify-center flex-wrap">
    <!-- RED -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.jasper') }}
      </p>
      <v-btn
        id="jasper"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'jasper' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'jasper'"
          id="jasper-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.ruby') }}
      </p>
      <v-btn
        id="ruby"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'ruby' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'ruby'"
          id="ruby-selected"
          class="selected"
        />
      </v-btn>
    </div>

    <!-- ORANGE -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.amber') }}
      </p>
      <v-btn
        id="amber"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'amber' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'amber'"
          id="amber-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.carnelian') }}
      </p>
      <v-btn
        id="carnelian"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'carnelian' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'carnelian'"
          id="carnelian-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-10 mt-n9">
        {{ $t('settings.colors.dissonant_diamond') }}
      </p>
      <v-btn
        id="dissonant-diamond"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'dissonantDiamond' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'dissonantDiamond'"
          id="dissonant-diamond-selected"
          class="selected"
        />
      </v-btn>
    </div>

    <!-- YELLOW -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.agate') }}
      </p>
      <v-btn
        id="agate"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'agate' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'agate'"
          id="agate-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-10 mt-n9">
        {{ $t('settings.colors.citrine_amethyst') }}
      </p>
      <v-btn
        id="citrine-amethyst"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'citrineAmethyst' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'citrineAmethyst'"
          id="citrine-amethyst-selected"
          class="selected"
        />
      </v-btn>
    </div>

    <!-- GREEN -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.emerald') }}
      </p>
      <v-btn
        id="emerald"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'emerald' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'emerald'"
          id="emerald-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.opal') }}
      </p>
      <v-btn
        id="opal"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'opal' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'opal'"
          id="opal-selected"
          class="selected"
        />
      </v-btn>
    </div>

    <!-- BLUE -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.blue_topaz') }}
      </p>
      <v-btn
        id="blue-topaz"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'blueTopaz' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'blueTopaz'"
          id="blue-topaz-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.lapis_lazuli') }}
      </p>
      <v-btn
        id="lapis-lazuli"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'lapisLazuli' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'lapisLazuli'"
          id="lapis-lazuli-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.sapphire') }}
      </p>
      <v-btn
        id="sapphire"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'sapphire' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'sapphire'"
          id="sapphire-selected"
          class="selected"
        />
      </v-btn>
    </div>

    <!-- PURPLE -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.moonstone') }}
      </p>
      <v-btn
        id="moonstone"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'moonstone' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'moonstone'"
          id="moonstone-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.amethyst') }}
      </p>
      <v-btn
        id="amethyst"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'amethyst' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'amethyst'"
          id="amethyst-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.alexandrite') }}
      </p>
      <v-btn
        id="alexandrite"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'alexandrite' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'alexandrite'"
          id="alexandrite-selected"
          class="selected"
        />
      </v-btn>
    </div>

    <!-- PINK -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-10 mt-n9">
        {{ $t('settings.colors.rose_quartz') }}
      </p>
      <v-btn
        id="rose-quartz"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'roseQuartz' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'roseQuartz'"
          id="rose-quartz-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.tourmaline') }}
      </p>
      <v-btn
        id="tourmaline"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'tourmaline' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'tourmaline'"
          id="tourmaline-selected"
          class="selected"
        />
      </v-btn>
    </div>

    <!-- BROWN -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.tigers_eye') }}
      </p>
      <v-btn
        id="tigers-eye"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'tigersEye' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'tigersEye'"
          id="tigers-eye-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.bronzite') }}
      </p>
      <v-btn
        id="bronzite"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'bronzite' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'bronzite'"
          id="bronzite-selected"
          class="selected"
        />
      </v-btn>
    </div>

    <!-- GREY -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.cacholong') }}
      </p>
      <v-btn
        id="cacholong"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'cacholong' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'cacholong'"
          id="cacholong-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.cabochon') }}
      </p>
      <v-btn
        id="cabochon"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'cabochon' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'cabochon'"
          id="cabochon-selected"
          class="selected"
        />
      </v-btn>
    </div>

    <!-- BLACK -->
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.onyx') }}
      </p>
      <v-btn
        id="onyx"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'onyx' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'onyx'"
          id="onyx-selected"
          class="selected"
        />
      </v-btn>
    </div>
    <div class="color-div-area ma-6 d-flex align-center flex-column">
      <p class="color-div-label text-center mb-1">
        {{ $t('settings.colors.obsidian') }}
      </p>
      <v-btn
        id="obsidian"
        class="color-div rounded-circle d-flex justify-center align-center"
        height="100px"
        width="100px"
        @click="generalStore.setThemeColor({ color: 'obsidian' })"
      >
        <div
          v-if="generalStore.currentColorGetter === 'obsidian'"
          id="obsidian-selected"
          class="selected"
        />
      </v-btn>
    </div>
  </section>
</template>

<style lang="scss" scoped>
.color-picker-component {
  .color-div-area {
    width: 150px;

    .color-div {
      $selected-size: 50px;
      .selected {
        height: $selected-size;
        width: $selected-size;
        border-radius: 50%;
        background: white;
        opacity: 0.6;
      }
    }

    .color-div-label {
      height: 38px;
      font-size: 28px;
      line-height: 1.25;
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
  #dissonant-diamond {
    background: linear-gradient(to bottom right, #eaeb9b, #687f85, #a43d39, #e8af6b, #da4271);
  }

  #agate {
    background: linear-gradient(to bottom right, #7698a6, #f2be5c, #f29c50, #f2d5c4, #734b43);
  }
  #citrine-amethyst {
    background: linear-gradient(to bottom right, #9144a6, #f2d377, #bfa834, #736002);
  }

  #emerald {
    background: linear-gradient(to bottom right, #05f240, #04bf45, #038c33, #025928, #014029);
  }
  #opal {
    background: linear-gradient(to bottom right, #f2c4b3, #f2eda0, #05f29b, #82d9c9, #05f2c7);
  }

  #blue-topaz {
    background: linear-gradient(to bottom right, #9bf2ea, #80e7f2, #77c7d9, #2d6673);
  }
  #lapis-lazuli {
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

  #rose-quartz {
    background: linear-gradient(to bottom right, #f2f2f2, #f2bdbd, #f2b3bf, #f28d8d, #f2808a);
  }
  #tourmaline {
    background: linear-gradient(to bottom right, #73672f, #f2f2f2, #bf959d, #bf3f6e, #a63856);
  }

  #tigers-eye {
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
