<template>
  <div id="spell-library-cantrips-area">
    <section id="spell-library-cantrips" class="card">
      <h1 id="library-cantrips-header" class="card-header">
        {{ $t("spell_library.titles.cantrips") }}
      </h1>

      <section id="spells-cards-area">
        <button
          :id="`${spell.id}-button`"
          class="spells-card card"
          :title="`${spell.name} ${$t('spell_library.buttons.titles.default')}`"
          v-for="(spell, index) in spells"
          :key="spell.id"
          @click="openModalWithSpellData(index)"
        >
          <p class="spell-name">
            {{ spell.name }}
          </p>
        </button>
      </section>
    </section>

    <div v-if="showSpellData" id="spell-data-modal" class="modal">
      <div id="spell-data-card" class="card" v-on-clickaway="closeModal">
        <div id="spell-data-header-area">
          <h1 id="spell-data-header" class="card-header">
            {{ displayedSpellData.name }}
          </h1>

          <button
            class="close-modal-button icon-button"
            :title="$t('spell_library.buttons.titles.close')"
            @click="closeModal"
          >
            <mdicon name="close" />
          </button>
        </div>

        <div id="spell-data-body-area">
          <SpellData :spellData="displayedSpellData" />
        </div>

        <div id="spell-data-footer-area" class="card-footer">
          <button
            v-if="!displayedSpellData.learned"
            id="learn-cantrip-button"
            class="primary-button"
            :title="$t('spell_library.buttons.titles.learn_spell')"
            @click="learnSpell"
          >
            {{ $t("spell_library.buttons.learn_spell") }}
          </button>
          <button
            v-else
            id="unlearn-cantrip-button"
            class="red-button"
            :title="$t('spell_library.buttons.titles.forget_spell')"
            @click="forgetSpell"
          >
            {{ $t("spell_library.buttons.forget_spell") }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mixin as clickaway } from "vue-clickaway";
import cantripsJSON from "@/dataJSON/spellsJSON/cantripsJSON";
import SpellData from "@/components/spellLibrary/SpellData.vue";

export default {
  name: "Cantrips",
  mixins: [clickaway],
  components: {
    SpellData,
  },
  data() {
    return {
      displayedSpellData: {},
      spells: [],
      showSpellData: false,
    };
  },
  created() {
    this.spells = cantripsJSON.map((spell) => {
      return { id: spell.id, name: spell.name };
    });
  },
  methods: {
    closeModal() {
      this.showSpellData = false;
      this.displayedSpellData = {};
    },
    forgetSpell() {
      console.log("Forget Spell Click");
    },
    learnSpell() {
      console.log("Learn Spell Click");
    },
    openModalWithSpellData(index) {
      this.displayedSpellData = cantripsJSON[index];
      this.showSpellData = true;
    },
  },
};
</script>

<style lang="scss" scoped>
#spell-library-cantrips-area {
  height: 94%;
  margin-top: -42px;

  #spell-library-cantrips {
    overflow: auto;
    height: 100%;

    #spells-cards-area {
      display: flex;
      flex-direction: row;
      justify-content: center;
      text-align: center;
      flex-wrap: wrap;
      padding: 0 16px;
      overflow: auto;

      .spells-card {
        height: 175px;
        width: 175px;
        display: flex;
        justify-content: center;
        align-items: center;
        align-self: center;
        border: solid 4px transparent;
        background: var(--primary-color-transparent);
        margin: 16px;
        padding: 0;
        transition-duration: 0.3s;
        cursor: pointer;

        &:hover {
          border: solid 4px var(--primary-text-color);
        }

        &:disabled {
          background: $disabled;
          cursor: default !important;
          border: solid 4px transparent !important;
          box-shadow: none !important;

          .spell-name {
            color: var(--secondary-text-color);
          }
        }

        .spell-name {
          font-size: 20px;
          color: var(--primary-text-color);
          margin: 8px 0;
        }
      }
    }
  }

  #spell-data-card {
    width: 60%;
    max-height: 80%;

    #spell-data-header-area {
      display: flex;
      justify-content: flex-end;
      align-items: center;

      .card-header {
        width: 100%;
        margin-right: -48px;
      }

      .close-modal-button {
        align-self: flex-start;
      }
    }

    #spell-data-body-area {
      overflow: auto;
    }
  }
}
</style>
