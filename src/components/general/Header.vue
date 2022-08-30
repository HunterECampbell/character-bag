<template>
  <div id="header-area">
    <header id="header">
      <div v-if="$route.name !== 'Login'" id="header-left">
        <button
          v-if="$route.name !== 'CharacterCreation'"
          id="nav-menu-button"
          class="icon-button"
          :title="$t('header.buttons.titles.apps')"
          @click="showNavMenu = !showNavMenu"
        >
          <mdicon name="menu" />
        </button>

        <button
          v-if="$route.name === 'CharacterCreation'"
          id="back-button"
          class="icon-button"
          :title="$t('header.buttons.titles.close')"
          @click="routeTo('CharacterBag')"
        >
          <mdicon name="close" />
        </button>

        <p id="page-header">
          {{ currentPageTitle }}
        </p>
      </div>

      <div id="header-center">
        <button
          id="header-logo-button"
          class="icon-button"
          type="button"
          :title="$t('header.buttons.titles.logo')"
          @click="routeTo('CharacterBag')"
        >
          <BagLogoIcon id="header-bag-logo-button" />
        </button>
      </div>

      <div v-if="$route.name !== 'Login'" id="header-right">
        <button
          id="header-logout-button"
          class="primary-button"
          type="button"
          :title="$t('header.buttons.titles.logout')"
          @click="logout"
        >
          {{ $t('header.buttons.logout') }}
        </button>
      </div>
    </header>

    <NavMenu
      v-if="showNavMenu"
      id="nav-menu-modal"
      v-on-clickaway="closeIfOpen"
      @closeMenu="showNavMenu = false"
      @routeChange="showNavMenu = false"
    />
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex';
import { mixin as clickaway } from 'vue-clickaway';
import NavMenu from '@/components/general/NavMenu.vue';

export default {
  name: 'Header',
  components: {
    NavMenu,
  },
  mixins: [clickaway],
  data() {
    return {
      showNavMenu: false,
    };
  },
  computed: {
    ...mapGetters('users', ['isSignedIn']),
    currentPageTitle() {
      let pageTitle = '';

      if (this.$route.name === 'Armor') pageTitle = this.$t('page_titles.armor');
      if (this.$route.name === 'CharacterBag') pageTitle = this.$t('page_titles.character_bag');
      if (this.$route.name === 'CharacterCreation')
        pageTitle = this.$t('page_titles.character_creation');
      if (this.$route.name === 'DefeatedCreatures')
        pageTitle = this.$t('page_titles.defeated_creatures');
      if (this.$route.name === 'FeaturesAndTraits')
        pageTitle = this.$t('page_titles.features_and_traits');
      if (this.$route.name === 'Inventory') pageTitle = this.$t('page_titles.inventory');
      if (this.$route.name === 'Journal') pageTitle = this.$t('page_titles.journal');
      if (this.$route.name === 'Notes') pageTitle = this.$t('page_titles.notes');
      if (this.$route.name === 'Settings') pageTitle = this.$t('page_titles.settings');
      if (this.$route.name === 'SpellLibrary') pageTitle = this.$t('page_titles.spell_library');
      if (this.$route.name === 'Spells') pageTitle = this.$t('page_titles.spells');
      if (this.$route.name === 'Stats') pageTitle = this.$t('page_titles.stats');
      if (this.$route.name === 'Treasure') pageTitle = this.$t('page_titles.treasure');
      if (this.$route.name === 'Weapons') pageTitle = this.$t('page_titles.weapons');

      return pageTitle;
    },
  },
  methods: {
    ...mapMutations('users', ['setUserData']),
    ...mapMutations('general', ['setBackgroundColor', 'showAlertError']),
    closeIfOpen() {
      if (this.showNavMenu) this.showNavMenu = false;
    },
    async logout() {
      await this.$gapi.logout();

      localStorage.setItem('isSignedIn', await this.$gapi.isSignedIn());

      if (localStorage.getItem('isSignedIn') === 'false') {
        this.setUserData({});
        this.setBackgroundColor();

        this.routeTo('Login');
      } else this.showAlertError(this.$t('header.logout_error'));
    },
    routeTo(routeName) {
      if (this.$route.name !== routeName) this.$router.push({ name: routeName });
      else window.location.reload();
    },
  },
};
</script>

<style lang="scss" scoped>
#header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 64px;
  z-index: 1;
  background-color: $global-white;
  backdrop-filter: blur(5px);
  box-shadow: $box-shadow;

  #header-left {
    align-self: flex-start;
    padding: 0 16px;
    z-index: 2;
    height: 64px;
    display: flex;
    align-items: center;

    .icon-button {
      background: var(--primary-color);

      &:hover {
        background: var(--primary-color-lighter);
      }

      ::v-deep svg {
        fill: var(--primary-text-color);
      }
    }

    #page-header {
      margin-left: 16px;
      font-size: 24px;
      color: $global-dark;
    }
  }

  #header-center {
    position: absolute;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1;
    height: 64px;

    #header-logo-button {
      background: var(--primary-color);

      &:hover {
        background: var(--primary-color-lighter);
      }

      #header-bag-logo-button {
        stroke: var(--primary-text-color);
        stroke-width: 2px;
      }
    }
  }

  #header-right {
    align-self: flex-end;
    display: flex;
    align-items: center;
    height: 100%;
    padding: 0 16px;
    z-index: 2;
    height: 64px;

    button {
      height: 32px;
      font-size: 16px;
    }
  }
}

@media (max-width: $phone) {
  #page-header {
    margin-left: 8px !important;
    font-size: 20px !important;
    max-width: 100px;
  }
}
</style>
