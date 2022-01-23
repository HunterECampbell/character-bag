<template>
  <div id="empty-character-bag">
    <h1 id="empty-header-welcome">
      {{ $t("character_bag.empty.welcome_start") }} {{ username
      }}{{ $t("character_bag.empty.welcome_end") }}
    </h1>
    <h1 id="empty-header-click">
      {{ $t("character_bag.empty.press_button") }}
    </h1>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "CharacterBagEmpty",
  computed: {
    ...mapGetters("users", ["username"]),
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#empty-character-bag {
  text-align: center;

  #empty-header-welcome {
    margin: 0;
  }

  #empty-header-click {
    margin-top: 0;
    margin-bottom: 32px;
  }
}

@media (max-width: $phone) {
  #empty-header-click {
    margin-bottom: 0 !important;
  }

  .add-character-icon {
    transform: scale(0.8);
  }
}
</style>
