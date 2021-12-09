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

.color-div-area {
  width: 100px;

  .color-div {
    height: 100px;
    width: 100px;
    border-radius: 50%;
    border-width: 20px;
    cursor: pointer;
    transition-duration: 0.3s;

    &:hover {
      box-shadow: 2px 3px 5px 0 rgba(0, 0, 0, 0.3);
    }
  }

  .color-div-label {
    text-align: center;
    margin-bottom: 4px;
    height: 38px;
  }
  .one-line-label {
    margin-bottom: -16px;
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
</style>
