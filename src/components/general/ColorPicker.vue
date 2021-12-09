<template>
  <section class="color-picker-component">
    <div class="color-div-area">
      <p class="color-div-label one-line-label">{{ $t('settings.colors.jasper') }}</p>
      <div
        id="jasper"
        class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('jasper')"
        @click="setBackgroundColor('jasper')"
      ><div v-if="currentColor === 'jasper'" class="selected" /></div>
    </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.ruby') }}</p>
        <div
          id="ruby"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('ruby')"
          @click="setBackgroundColor('ruby')"
      ><div v-if="currentColor === 'ruby'" class="selected" /></div>
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.amber') }}</p>
        <div
          id="amber"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('amber')"
          @click="setBackgroundColor('amber')"
      ><div v-if="currentColor === 'amber'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.carnelian') }}</p>
        <div
          id="carnelian"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('carnelian')"
          @click="setBackgroundColor('carnelian')"
      ><div v-if="currentColor === 'carnelian'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label">{{ $t('settings.colors.dissonant_diamond') }}</p>
        <div
          id="dissonant-diamond"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('dissonantDiamond')"
          @click="setBackgroundColor('dissonantDiamond')"
      ><div v-if="currentColor === 'dissonantDiamond'" class="selected" /></div>
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.agate') }}</p>
        <div
          id="agate"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('agate')"
          @click="setBackgroundColor('agate')"
      ><div v-if="currentColor === 'agate'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label">{{ $t('settings.colors.citrine_amethyst') }}</p>
        <div
          id="citrine-amethyst"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('citrineAmethyst')"
          @click="setBackgroundColor('citrineAmethyst')"
      ><div v-if="currentColor === 'citrineAmethyst'" class="selected" /></div>
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.emerald') }}</p>
        <div
          id="emerald"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('emerald')"
          @click="setBackgroundColor('emerald')"
      ><div v-if="currentColor === 'emerald'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.opal') }}</p>
        <div
          id="opal"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('opal')"
          @click="setBackgroundColor('opal')"
      ><div v-if="currentColor === 'opal'" class="selected" /></div>
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.blue_topaz') }}</p>
        <div
          id="blue-topaz"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('blueTopaz')"
          @click="setBackgroundColor('blueTopaz')"
      ><div v-if="currentColor === 'blueTopaz'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.lapis_lazuli') }}</p>
        <div
          id="lapis-lazuli"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('lapisLazuli')"
          @click="setBackgroundColor('lapisLazuli')"
      ><div v-if="currentColor === 'lapisLazuli'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.sapphire') }}</p>
        <div
          id="sapphire"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('sapphire')"
          @click="setBackgroundColor('sapphire')"
      ><div v-if="currentColor === 'sapphire'" class="selected" /></div>
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.amethyst') }}</p>
        <div
          id="amethyst"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('amethyst')"
          @click="setBackgroundColor('amethyst')"
      ><div v-if="currentColor === 'amethyst'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.alexandrite') }}</p>
        <div
          id="alexandrite"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('alexandrite')"
          @click="setBackgroundColor('alexandrite')"
      ><div v-if="currentColor === 'alexandrite'" class="selected" /></div>
      </div>

      <div class="color-div-area">
        <p class="color-div-label">{{ $t('settings.colors.rose_quartz') }}</p>
        <div
          id="rose-quartz"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('roseQuartz')"
          @click="setBackgroundColor('roseQuartz')"
      ><div v-if="currentColor === 'roseQuartz'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.tourmaline') }}</p>
        <div
          id="tourmaline"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('tourmaline')"
          @click="setBackgroundColor('tourmaline')"
      ><div v-if="currentColor === 'tourmaline'" class="selected" /></div>
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.granite') }}</p>
        <div
          id="granite"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('granite')"
          @click="setBackgroundColor('granite')"
      ><div v-if="currentColor === 'granite'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.moonstone') }}</p>
        <div
          id="moonstone"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('moonstone')"
          @click="setBackgroundColor('moonstone')"
      ><div v-if="currentColor === 'moonstone'" class="selected" /></div>
      </div>

      <div class="color-div-area">
        <p class="color-div-label">{{ $t('settings.colors.crystallized_lava_rock') }}</p>
        <div
          id="crystallized-lava-rock"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('crystallizedLavaRock')"
          @click="setBackgroundColor('crystallizedLavaRock')"
      ><div v-if="currentColor === 'crystallizedLavaRock'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.onyx') }}</p>
        <div
          id="onyx"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('onyx')"
          @click="setBackgroundColor('onyx')"
      ><div v-if="currentColor === 'onyx'" class="selected" /></div>
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.bronzite') }}</p>
        <div
          id="bronzite"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('bronzite')"
          @click="setBackgroundColor('bronzite')"
      ><div v-if="currentColor === 'bronzite'" class="selected" /></div>
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">{{ $t('settings.colors.brick') }}</p>
        <div
          id="brick"
          class="color-div"
        tabindex="0"
        @keydown.enter="setBackgroundColor('brick')"
          @click="setBackgroundColor('brick')"
      ><div v-if="currentColor === 'brick'" class="selected" /></div>
      </div>
  </section>
</template>

<script>
import { mapGetters, mapMutations, mapState } from "vuex";

export default {
  name: "ColorPicker",
  computed: {
    ...mapGetters("general", ["currentColor"]),
    ...mapState("general", ["colorArrays"]),
  },
  methods: {
    ...mapMutations("general", ["setBackgroundColor"]),
  },
};
</script>

<style lang="scss">
@import "@/styles/index.scss";

.color-picker-component {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;

  .color-div-area {
    width: 150px;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 24px;

    .color-div {
      height: 100px;
      width: 100px;
      border-radius: 50%;
      cursor: pointer;
      transition-duration: 0.3s;
      display: flex;
      justify-content: center;
      align-items: center;

      &:hover {
        box-shadow: 2px 3px 5px 0 rgba(0, 0, 0, 0.3);
      }

      .selected {
        height: 50px;
        width: 50px;
        border-radius: 50%;
        background: white;
        opacity: 0.6;
      }
    }

    .color-div-label {
      text-align: center;
      margin-bottom: 32px;
      margin-top: 0px;
      height: 38px;
      font-size: 28px;
    }
    .one-line-label {
      margin-bottom: 0px;
      margin-top: 32px;
    }
  }

  #jasper {
    background: linear-gradient(
      to bottom right,
      #d9a3ac,
      #a63737,
      #730202,
      #bf2011
    );
  }
  #ruby {
    background: linear-gradient(
      to bottom right,
      #7c3f3c,
      #c23339,
      #640f0a,
      #a01a14,
      #43080a
    );
  }

  #amber {
    background: linear-gradient(
      to bottom right,
      #f2b705,
      #d98e04,
      #d97904,
      #bf4904,
      #a62103
    );
  }
  #carnelian {
    background: linear-gradient(
      to bottom right,
      #f2e2ce,
      #f2bf91,
      #f2845c,
      #a67e76,
      #bf4c41
    );
  }
  #dissonant-diamond {
    background: linear-gradient(
      to bottom right,
      #eaeb9b,
      #687f85,
      #a43d39,
      #e8af6b,
      #da4271
    );
  }

  #agate {
    background: linear-gradient(
      to bottom right,
      #7698a6,
      #f2be5c,
      #f29c50,
      #f2d5c4,
      #734b43
    );
  }
  #citrine-amethyst {
    background: linear-gradient(
      to bottom right,
      #9144a6,
      #f2d377,
      #bfa834,
      #736002
    );
  }

  #emerald {
    background: linear-gradient(
      to bottom right,
      #05f240,
      #04bf45,
      #038c33,
      #025928,
      #014029
    );
  }
  #opal {
    background: linear-gradient(
      to bottom right,
      #f2c4b3,
      #f2eda0,
      #05f29b,
      #82d9c9,
      #05f2c7
    );
  }

  #blue-topaz {
    background: linear-gradient(
      to bottom right,
      #9bf2ea,
      #80e7f2,
      #77c7d9,
      #2d6673
    );
  }
  #lapis-lazuli {
    background: linear-gradient(
      to bottom right,
      #f0ce35,
      #8382ff,
      #3535f0,
      #1414a3
    );
  }
  #sapphire {
    background: linear-gradient(
      to bottom right,
      #05c7f2,
      #0468bf,
      #0455bf,
      #023059,
      #011126
    );
  }

  #amethyst {
    background: linear-gradient(
      to bottom right,
      #d4b4d9,
      #b988bf,
      #7d458c,
      #532259
    );
  }
  #alexandrite {
    background: linear-gradient(to bottom right, #67DAC9, #DD53A3, #812170, #C2B6FD, #35758C);
  }

  #rose-quartz {
    background: linear-gradient(
      to bottom right,
      #f2f2f2,
      #f2bdbd,
      #f2b3bf,
      #f28d8d,
      #f2808a
    );
  }
  #tourmaline {
    background: linear-gradient(
      to bottom right,
      #73672f,
      #f2f2f2,
      #bf959d,
      #bf3f6e,
      #a63856
    );
  }

  #granite {
    background: linear-gradient(
      to bottom right,
      #d9d8d7,
      #bfbfbd,
      #403f3e,
      #a6a29f
    );
  }
  #moonstone {
    background: linear-gradient(
      to bottom right,
      #f2f2f2,
      #f2ccb6,
      #a39fbf,
      #6f618c,
      #8c6983
    );
  }

  #crystallized-lava-rock {
    background: linear-gradient(
      to bottom right,
      #65498c,
      #bfb965,
      #260101,
      #404040,
      #0d0d0d
    );
  }
  #onyx {
    background: linear-gradient(
      to bottom right,
      #8c8c8c,
      #595959,
      #3b3b40,
      #0d0d0d
    );
  }

  #bronzite {
    background: linear-gradient(
      to bottom right,
      #bf7e45,
      #a66b49,
      #8c5e4d,
      #592c22
    );
  }
  #brick {
    background: linear-gradient(
      to bottom right,
      #bf814b,
      #8c4c27,
      #a64f03,
      #401e01,
      #260f01
    );
  }
}
</style>
