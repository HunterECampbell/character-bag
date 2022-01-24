<template>
  <div>
    <section id="nav-menu-component" class="card">
      <div id="nav-buttons-area">
        <nav
          id="character-bag-button"
          class="nav-button card"
          :class="{ active: $route.name === 'CharacterBag' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.character_bag')"
          @click="routeTo('CharacterBag')"
        >
          <BagLogoIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.character_bag") }}</p>
        </nav>

        <nav
          id="stats-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Stats' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.stats')"
          @click="routeTo('Stats')"
        >
          <StatsIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.stats") }}</p>
        </nav>

        <nav
          id="features-and-traits-button"
          class="nav-button card"
          :class="{ active: $route.name === 'FeaturesAndTraits' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.features_and_traits')"
          @click="routeTo('FeaturesAndTraits')"
        >
          <FeaturesAndTraitsIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.features_and_traits") }}</p>
        </nav>

        <nav
          id="treasure-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Treasure' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.treasure')"
          @click="routeTo('Treasure')"
        >
          <TreasureIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.treasure") }}</p>
        </nav>

        <nav
          id="inventory-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Inventory' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.inventory')"
          @click="routeTo('Inventory')"
        >
          <InventoryIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.inventory") }}</p>
        </nav>

        <nav
          id="weapons-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Weapons' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.weapons')"
          @click="routeTo('Weapons')"
        >
          <WeaponsIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.weapons") }}</p>
        </nav>

        <nav
          id="armor-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Armor' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.armor')"
          @click="routeTo('Armor')"
        >
          <ArmorIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.armor") }}</p>
        </nav>

        <nav
          id="spells-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Spells' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.spells')"
          @click="routeTo('Spells')"
        >
          <SpellsIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.spells") }}</p>
        </nav>

        <nav
          id="spell-library-button"
          class="nav-button card"
          :class="{ active: $route.name === 'SpellLibrary' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.spell_library')"
          @click="routeTo('SpellLibrary')"
        >
          <SpellLibraryIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.spell_library") }}</p>
        </nav>

        <nav
          id="defeated-creatures-button"
          class="nav-button card"
          :class="{ active: $route.name === 'DefeatedCreatures' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.defeated_creatures')"
          @click="routeTo('DefeatedCreatures')"
        >
          <DefeatedCreaturesIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.defeated_creatures") }}</p>
        </nav>

        <nav
          id="notes-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Notes' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.notes')"
          @click="routeTo('Notes')"
        >
          <NotesIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.notes") }}</p>
        </nav>

        <nav
          id="journal-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Journal' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.journal')"
          @click="routeTo('Journal')"
        >
          <JournalIcon class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.journal") }}</p>
        </nav>

        <nav
          id="settings-button"
          class="nav-button card"
          :class="{ active: $route.name === 'Settings' }"
          tabindex="0"
          :aria-label="$t('header.nav_accessibility.settings')"
          @click="routeTo('Settings')"
        >
          <mdicon name="cog-outline" class="nav-icon" />
          <p class="icon-title">{{ $t("page_titles.settings") }}</p>
        </nav>
      </div>
    </section>
  </div>
</template>

<script>
import ArmorIcon from "@/assets/icons/NavMenuIcons/Armor.svg";
import BagLogoIcon from "@/assets/icons/BagIcons/BagLogoIcon.svg";
import DefeatedCreaturesIcon from "@/assets/icons/NavMenuIcons/DefeatedCreatures.svg";
import FeaturesAndTraitsIcon from "@/assets/icons/NavMenuIcons/FeaturesAndTraits.svg";
import InventoryIcon from "@/assets/icons/NavMenuIcons/Inventory.svg";
import JournalIcon from "@/assets/icons/NavMenuIcons/Journal.svg";
import NotesIcon from "@/assets/icons/NavMenuIcons/Notes.svg";
import SpellLibraryIcon from "@/assets/icons/NavMenuIcons/SpellLibrary.svg";
import SpellsIcon from "@/assets/icons/NavMenuIcons/Spells.svg";
import StatsIcon from "@/assets/icons/NavMenuIcons/Stats.svg";
import TreasureIcon from "@/assets/icons/NavMenuIcons/Treasure.svg";
import WeaponsIcon from "@/assets/icons/NavMenuIcons/Weapons.svg";

export default {
  name: "NavMenu",
  components: {
    ArmorIcon,
    BagLogoIcon,
    DefeatedCreaturesIcon,
    FeaturesAndTraitsIcon,
    InventoryIcon,
    JournalIcon,
    NotesIcon,
    SpellLibraryIcon,
    SpellsIcon,
    StatsIcon,
    TreasureIcon,
    WeaponsIcon,
  },
  methods: {
    routeTo(routeName) {
      this.$emit("routeChange");
      if (this.$route.name !== routeName)
        this.$router.push({ name: routeName });
      else window.location.reload();
    },
  },
};
</script>

<style lang="scss" scoped>
@import "@/styles/index.scss";

#nav-menu-component {
  position: absolute;
  top: 0px;
  bottom: 0px;
  left: 0px;
  right: 0px;
  margin: auto;
  max-width: 80%;
  max-height: 60%;
  overflow: auto;
  z-index: 10000;

  #nav-buttons-area {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;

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
        padding-left: 12px;

        path {
          transform: scale(0.4);
        }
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

      path {
        transform: scale(4.5);
        stroke: var(--primary-text-color);
      }
    }

    #defeated-creatures-button .icon-title {
      font-size: 22px;
    }

    #settings-button .nav-icon {
      padding-left: 0;

      svg {
        height: 150px;
        width: 150px;
      }

      path {
        transform: scale(1);
      }
    }
  }
}
</style>
