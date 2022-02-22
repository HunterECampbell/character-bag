<template>
  <section class="color-picker-component">
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.jasper") }}
      </p>
      <div
        id="jasper"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'jasper' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'jasper' })
        "
      >
        <div
          v-if="currentColor === 'jasper'"
          id="jasper-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.ruby") }}
      </p>
      <div
        id="ruby"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'ruby' })
        "
        @click="setBackgroundColor({ testing: $event.testing, color: 'ruby' })"
      >
        <div
          v-if="currentColor === 'ruby'"
          id="ruby-selected"
          class="selected"
        />
      </div>
    </div>

    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.amber") }}
      </p>
      <div
        id="amber"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'amber' })
        "
        @click="setBackgroundColor({ testing: $event.testing, color: 'amber' })"
      >
        <div
          v-if="currentColor === 'amber'"
          id="amber-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.carnelian") }}
      </p>
      <div
        id="carnelian"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'carnelian' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'carnelian' })
        "
      >
        <div
          v-if="currentColor === 'carnelian'"
          id="carnelian-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label">
        {{ $t("settings.colors.dissonant_diamond") }}
      </p>
      <div
        id="dissonant-diamond"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({
            testing: $event.testing,
            color: 'dissonantDiamond',
          })
        "
        @click="
          setBackgroundColor({
            testing: $event.testing,
            color: 'dissonantDiamond',
          })
        "
      >
        <div
          v-if="currentColor === 'dissonantDiamond'"
          id="dissonant-diamond-selected"
          class="selected"
        />
      </div>
    </div>

    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.agate") }}
      </p>
      <div
        id="agate"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'agate' })
        "
        @click="setBackgroundColor({ testing: $event.testing, color: 'agate' })"
      >
        <div
          v-if="currentColor === 'agate'"
          id="agate-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label">
        {{ $t("settings.colors.citrine_amethyst") }}
      </p>
      <div
        id="citrine-amethyst"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({
            testing: $event.testing,
            color: 'citrineAmethyst',
          })
        "
        @click="
          setBackgroundColor({
            testing: $event.testing,
            color: 'citrineAmethyst',
          })
        "
      >
        <div
          v-if="currentColor === 'citrineAmethyst'"
          id="citrine-amethyst-selected"
          class="selected"
        />
      </div>
    </div>

    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.emerald") }}
      </p>
      <div
        id="emerald"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'emerald' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'emerald' })
        "
      >
        <div
          v-if="currentColor === 'emerald'"
          id="emerald-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.opal") }}
      </p>
      <div
        id="opal"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'opal' })
        "
        @click="setBackgroundColor({ testing: $event.testing, color: 'opal' })"
      >
        <div
          v-if="currentColor === 'opal'"
          id="opal-selected"
          class="selected"
        />
      </div>
    </div>

    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.blue_topaz") }}
      </p>
      <div
        id="blue-topaz"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'blueTopaz' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'blueTopaz' })
        "
      >
        <div
          v-if="currentColor === 'blueTopaz'"
          id="blue-topaz-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.lapis_lazuli") }}
      </p>
      <div
        id="lapis-lazuli"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'lapisLazuli' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'lapisLazuli' })
        "
      >
        <div
          v-if="currentColor === 'lapisLazuli'"
          id="lapis-lazuli-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.sapphire") }}
      </p>
      <div
        id="sapphire"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'sapphire' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'sapphire' })
        "
      >
        <div
          v-if="currentColor === 'sapphire'"
          id="sapphire-selected"
          class="selected"
        />
      </div>
    </div>

    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.amethyst") }}
      </p>
      <div
        id="amethyst"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'amethyst' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'amethyst' })
        "
      >
        <div
          v-if="currentColor === 'amethyst'"
          id="amethyst-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.alexandrite") }}
      </p>
      <div
        id="alexandrite"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'alexandrite' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'alexandrite' })
        "
      >
        <div
          v-if="currentColor === 'alexandrite'"
          id="alexandrite-selected"
          class="selected"
        />
      </div>
    </div>

    <div class="color-div-area">
      <p class="color-div-label">{{ $t("settings.colors.rose_quartz") }}</p>
      <div
        id="rose-quartz"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'roseQuartz' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'roseQuartz' })
        "
      >
        <div
          v-if="currentColor === 'roseQuartz'"
          id="rose-quartz-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.tourmaline") }}
      </p>
      <div
        id="tourmaline"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'tourmaline' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'tourmaline' })
        "
      >
        <div
          v-if="currentColor === 'tourmaline'"
          id="tourmaline-selected"
          class="selected"
        />
      </div>
    </div>

    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.granite") }}
      </p>
      <div
        id="granite"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'granite' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'granite' })
        "
      >
        <div
          v-if="currentColor === 'granite'"
          id="granite-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.moonstone") }}
      </p>
      <div
        id="moonstone"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'moonstone' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'moonstone' })
        "
      >
        <div
          v-if="currentColor === 'moonstone'"
          id="moonstone-selected"
          class="selected"
        />
      </div>
    </div>

    <div class="color-div-area">
      <p class="color-div-label">
        {{ $t("settings.colors.crystallized_lava_rock") }}
      </p>
      <div
        id="crystallized-lava-rock"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({
            testing: $event.testing,
            color: 'crystallizedLavaRock',
          })
        "
        @click="
          setBackgroundColor({
            testing: $event.testing,
            color: 'crystallizedLavaRock',
          })
        "
      >
        <div
          v-if="currentColor === 'crystallizedLavaRock'"
          id="crystallized-lava-rock-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.tigers_eye") }}
      </p>
      <div
        id="tigers-eye"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'tigersEye' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'tigersEye' })
        "
      >
        <div
          v-if="currentColor === 'tigersEye'"
          id="tigers-eye-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.bronzite") }}
      </p>
      <div
        id="bronzite"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'bronzite' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'bronzite' })
        "
      >
        <div
          v-if="currentColor === 'bronzite'"
          id="bronzite-selected"
          class="selected"
        />
      </div>
    </div>

    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.onyx") }}
      </p>
      <div
        id="onyx"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'onyx' })
        "
        @click="setBackgroundColor({ testing: $event.testing, color: 'onyx' })"
      >
        <div
          v-if="currentColor === 'onyx'"
          id="onyx-selected"
          class="selected"
        />
      </div>
    </div>
    <div class="color-div-area">
      <p class="color-div-label one-line-label">
        {{ $t("settings.colors.obsidian") }}
      </p>
      <div
        id="obsidian"
        class="color-div"
        tabindex="0"
        @keydown.enter="
          setBackgroundColor({ testing: $event.testing, color: 'obsidian' })
        "
        @click="
          setBackgroundColor({ testing: $event.testing, color: 'obsidian' })
        "
      >
        <div
          v-if="currentColor === 'obsidian'"
          id="obsidian-selected"
          class="selected"
        />
      </div>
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

<style lang="scss" scoped>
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
    background: linear-gradient(
      to bottom right,
      #67dac9,
      #dd53a3,
      #812170,
      #c2b6fd,
      #35758c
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
  #tigers-eye {
    background: linear-gradient(
      to bottom right,
      #734b02,
      #f2c46d,
      #d9a05b,
      #a67458,
      #8c5c4a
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

  #onyx {
    background: linear-gradient(
      to bottom right,
      #8c8c8c,
      #595959,
      #3b3b40,
      #0d0d0d
    );
  }
  #obsidian {
    background: linear-gradient(
      to bottom right,
      #3e1f6c,
      #201736,
      #100b16,
      #020103
    );
  }
}
</style>
