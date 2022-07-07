<template>
  <div class="modal">
    <section
      id="nav-menu-component"
      v-on-clickaway="closeMenu"
      class="card"
    >
      <div id="nav-header-area">
        <h1
          id="navigation-header"
          class="card-header"
        >
          {{ $t("header.nav_accessibility.character_apps") }}
        </h1>

        <button
          class="close-modal-button icon-button"
          :title="$t('header.nav_accessibility.close')"
          @click="closeMenu"
        >
          <mdicon name="close" />
        </button>
      </div>

      <div id="nav-buttons-area">
        <nav
          id="character-bag-button"
          class="nav-button card"
          :class="{ active: $route.name === 'CharacterBag' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.character_bag')"
          @click="routeTo('CharacterBag')"
        >
          <BagLogoIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.character_bag") }}
          </p>
        </nav>

        <nav
          id="stats-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Stats' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.stats')"
          @click="routeTo('Stats')"
        >
          <StatsIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.stats") }}
          </p>
        </nav>

        <nav
          id="features-and-traits-button"
          class="nav-button card"
          :class="{ active: $route.name === 'FeaturesAndTraits' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.features_and_traits')"
          @click="routeTo('FeaturesAndTraits')"
        >
          <FeaturesAndTraitsIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.features_and_traits") }}
          </p>
        </nav>

        <nav
          id="treasure-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Treasure' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.treasure')"
          @click="routeTo('Treasure')"
        >
          <TreasureIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.treasure") }}
          </p>
        </nav>

        <nav
          id="inventory-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Inventory' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.inventory')"
          @click="routeTo('Inventory')"
        >
          <InventoryIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.inventory") }}
          </p>
        </nav>

        <nav
          id="weapons-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Weapons' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.weapons')"
          @click="routeTo('Weapons')"
        >
          <WeaponsIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.weapons") }}
          </p>
        </nav>

        <nav
          id="armor-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Armor' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.armor')"
          @click="routeTo('Armor')"
        >
          <ArmorIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.armor") }}
          </p>
        </nav>

        <nav
          id="spells-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Spells' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.spells')"
          @click="routeTo('Spells')"
        >
          <SpellsIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.spells") }}
          </p>
        </nav>

        <nav
          id="spell-library-button"
          class="nav-button card"
          :class="{ active: $route.name === 'SpellLibrary' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.spell_library')"
          @click="routeTo('SpellLibrary')"
        >
          <SpellLibraryIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.spell_library") }}
          </p>
        </nav>

        <nav
          id="defeated-creatures-button"
          class="nav-button card"
          :class="{ active: $route.name === 'DefeatedCreatures' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.defeated_creatures')"
          @click="routeTo('DefeatedCreatures')"
        >
          <DefeatedCreaturesIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.defeated_creatures") }}
          </p>
        </nav>

        <nav
          id="notes-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Notes' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.notes')"
          @click="routeTo('Notes')"
        >
          <NotesIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.notes") }}
          </p>
        </nav>

        <nav
          id="journal-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Journal' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.journal')"
          @click="routeTo('Journal')"
        >
          <JournalIcon class="nav-icon" />
          <p class="icon-title">
            {{ $t("page_titles.journal") }}
          </p>
        </nav>

        <nav
          id="settings-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Settings' }"
          tabindex="0"
          :title="$t('header.nav_accessibility.settings')"
          @click="routeTo('Settings')"
        >
          <mdicon
            name="cog-outline"
            class="nav-icon"
          />
          <p class="icon-title">
            {{ $t("page_titles.settings") }}
          </p>
        </nav>
      </div>
    </section>
  </div>
</template>

<script>
import { mixin as clickaway } from "vue-clickaway";

export default {
  name: "NavMenu",
  mixins: [clickaway],
  methods: {
    closeMenu() {
      this.$emit("closeMenu");
    },
    routeTo(routeName) {
      this.closeMenu();
      if (this.$route.name !== routeName)
        this.$router.push({ name: routeName });
      else window.location.reload();
    },
  },
};
</script>

<style lang="scss" scoped>
#nav-menu-component {
  position: absolute;
  top: 0px;
  bottom: 0px;
  left: 0px;
  right: 0px;
  margin: auto;
  max-width: 80%;
  max-height: 60%;
  z-index: 10000;

  #nav-header-area {
    display: flex;
    justify-content: center;

    .close-modal-button {
      position: absolute;
      right: 16px;
    }
  }

  #nav-buttons-area {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    overflow: auto;

    .nav-button {
      height: 200px;
      width: 200px;
      margin: 16px;
      display: flex;
      justify-content: center;
      text-align: center;
      padding: 16px !important;
      background: var(--primary-color-transparent);
      border: solid 5px transparent;
      transition-duration: 0.3s;
      cursor: pointer;

      &:hover,
      &:focus {
        border: solid 5px var(--secondary-color);
      }

      .nav-icon {
        height: 150px;
        width: 150px;
        margin: 0 auto;
        fill: var(--primary-text-color);
      }

      .icon-title {
        width: 100%;
        font-size: 24px;
        margin: 0;
        margin-top: 16px;
        white-space: nowrap;
      }
    }
    .active {
      border: solid 5px var(--secondary-color);
    }

    #character-bag-button .nav-icon {
      fill: none;
      stroke: var(--primary-text-color);
    }

    #defeated-creatures-button .icon-title {
      font-size: 22px;
    }

    #settings-button .nav-icon {
      padding-left: 0;

      ::v-deep svg {
        height: 150px;
        width: 150px;
      }
    }
  }
}
</style>
