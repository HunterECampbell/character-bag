<template>
  <section class="color-picker-component">
    <div class="color-div-area">
      <p class="color-div-label one-line-label">Jasper</p>
      <div
        id="jasper"
        class="color-div"
        @click="setBackgroundColor('jasper')"
      />
    </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">Ruby</p>
        <div
          id="ruby"
          class="color-div"
          @click="setBackgroundColor('ruby')"
        />
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">Amber</p>
        <div
          id="amber"
          class="color-div"
          @click="setBackgroundColor('amber')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">Carnelian</p>
        <div
          id="carnelian"
          class="color-div"
          @click="setBackgroundColor('carnelian')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label">Dissonant Diamond</p>
        <div
          id="dissonant-diamond"
          class="color-div"
          @click="setBackgroundColor('dissonantDiamond')"
        />
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">Agate</p>
        <div
          id="agate"
          class="color-div"
          @click="setBackgroundColor('agate')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label">Citrine Amethyst</p>
        <div
          id="citrine-amethyst"
          class="color-div"
          @click="setBackgroundColor('citrineAmethyst')"
        />
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">Emerald</p>
        <div
          id="emerald"
          class="color-div"
          @click="setBackgroundColor('emerald')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">Opal</p>
        <div
          id="opal"
          class="color-div"
          @click="setBackgroundColor('opal')"
        />
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">Blue Topaz</p>
        <div
          id="blue-topaz"
          class="color-div"
          @click="setBackgroundColor('blueTopaz')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">Lapis Lazuli</p>
        <div
          id="lapis-lazuli"
          class="color-div"
          @click="setBackgroundColor('lapisLazuli')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">Sapphire</p>
        <div
          id="sapphire"
          class="color-div"
          @click="setBackgroundColor('sapphire')"
        />
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">Amethyst</p>
        <div
          id="amethyst"
          class="color-div"
          @click="setBackgroundColor('amethyst')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label">Purple Tourmaline</p>
        <div
          id="purple-tourmaline"
          class="color-div"
          @click="setBackgroundColor('purpleTourmaline')"
        />
      </div>

      <div class="color-div-area">
        <p class="color-div-label">Rose Quartz</p>
        <div
          id="rose-quartz"
          class="color-div"
          @click="setBackgroundColor('roseQuartz')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">Tourmaline</p>
        <div
          id="tourmaline"
          class="color-div"
          @click="setBackgroundColor('tourmaline')"
        />
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">Granite</p>
        <div
          id="granite"
          class="color-div"
          @click="setBackgroundColor('granite')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">Moonstone</p>
        <div
          id="moonstone"
          class="color-div"
          @click="setBackgroundColor('moonstone')"
        />
      </div>

      <div class="color-div-area">
        <p class="color-div-label">Crystallized Lava Rock</p>
        <div
          id="crystallized-lava-rock"
          class="color-div"
          @click="setBackgroundColor('crystallizedLavaRock')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">Onyx</p>
        <div
          id="onyx"
          class="color-div"
          @click="setBackgroundColor('onyx')"
        />
      </div>

      <div class="color-div-area">
        <p class="color-div-label one-line-label">Bronzite</p>
        <div
          id="bronzite"
          class="color-div"
          @click="setBackgroundColor('bronzite')"
        />
      </div>
      <div class="color-div-area">
        <p class="color-div-label one-line-label">Brick</p>
        <div
          id="brick"
          class="color-div"
          @click="setBackgroundColor('brick')"
        />
      </div>
  </section>
</template>

<script>
import { mapMutations, mapState } from "vuex";

export default {
  name: "ColorPicker",
  computed: {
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
      border-radius: 50% !important;
      cursor: pointer;
      transition-duration: 0.3s;

      &:hover {
        box-shadow: 2px 3px 5px 0 rgba(0, 0, 0, 0.3);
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
  #purple-tourmaline {
    background: linear-gradient(
      to bottom right,
      #a49cd9,
      #9a6cd9,
      #3c038c,
      #6204bf,
      #1d0259
    );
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
