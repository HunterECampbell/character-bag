<script lang="ts" setup>
import { useI18n } from 'vue-i18n';
import { useUserStore } from '@/stores/user/user.store';
import { ThemeOptions, type Theme } from '@/types';

const { t } = useI18n();
const userStore = useUserStore();

const themes: { id: Theme; name: string; color: Theme }[] = [
  {
    id: 'ruby',
    name: t('settings.theme.themes.ruby'),
    color: ThemeOptions.Ruby,
  },
  {
    id: 'garnet',
    name: t('settings.theme.themes.garnet'),
    color: ThemeOptions.Garnet,
  },

  {
    id: 'carnelian',
    name: t('settings.theme.themes.carnelian'),
    color: ThemeOptions.Carnelian,
  },
  {
    id: 'sunstone',
    name: t('settings.theme.themes.sunstone'),
    color: ThemeOptions.Sunstone,
  },

  {
    id: 'amber',
    name: t('settings.theme.themes.amber'),
    color: ThemeOptions.Amber,
  },
  {
    id: 'pyrite',
    name: t('settings.theme.themes.pyrite'),
    color: ThemeOptions.Pyrite,
  },

  {
    id: 'emerald',
    name: t('settings.theme.themes.emerald'),
    color: ThemeOptions.Emerald,
  },
  {
    id: 'jade',
    name: t('settings.theme.themes.jade'),
    color: ThemeOptions.Jade,
  },

  {
    id: 'celestite',
    name: t('settings.theme.themes.celestite'),
    color: ThemeOptions.Celestite,
  },
  {
    id: 'sapphire',
    name: t('settings.theme.themes.sapphire'),
    color: ThemeOptions.Sapphire,
  },

  {
    id: 'charoite',
    name: t('settings.theme.themes.charoite'),
    color: ThemeOptions.Charoite,
  },
  {
    id: 'amethyst',
    name: t('settings.theme.themes.amethyst'),
    color: ThemeOptions.Amethyst,
  },

  {
    id: 'kunzite',
    name: t('settings.theme.themes.kunzite'),
    color: ThemeOptions.Kunzite,
  },
  {
    id: 'rhodochrosite',
    name: t('settings.theme.themes.rhodochrosite'),
    color: ThemeOptions.Rhodochrosite,
  },

  {
    id: 'diamond',
    name: t('settings.theme.themes.diamond'),
    color: ThemeOptions.Diamond,
  },
  {
    id: 'azeztulite',
    name: t('settings.theme.themes.azeztulite'),
    color: ThemeOptions.Azeztulite,
  },

  {
    id: 'bronzite',
    name: t('settings.theme.themes.bronzite'),
    color: ThemeOptions.Bronzite,
  },
  {
    id: 'simbirsite',
    name: t('settings.theme.themes.simbirsite'),
    color: ThemeOptions.Simbirsite,
  },
];
</script>

<template>
  <div
    v-for="theme in themes"
    :id="theme.id"
    :key="theme.id"
    class="theme-picker ma-2"
    :class="{ selected: userStore.theme === theme.color }"
    :name="theme.name"
    :color="theme.color"
  >
    <h3 class="theme-name mb-2">{{ theme.name }}</h3>

    <button
      class="theme-button rounded-circle cursor-hover transition button-hover-disabled"
      @click="userStore.setTheme({ theme: theme.color, useAPI: true })"
    />
  </div>
</template>

<style lang="scss" scoped>
.theme-picker {
  width: 135px;
  text-align: center;

  $button-size: 100px;
  .theme-button {
    &:hover {
      @extend .raised;
    }

    height: $button-size;
    width: $button-size;
    border: solid 20px;
    background: transparent;
  }
}

#ruby {
  ::v-deep(.theme-button) {
    border-color: $ruby;
  }
}
#ruby.selected {
  ::v-deep(.theme-button) {
    background: $ruby;
  }
}

#garnet {
  ::v-deep(.theme-button) {
    border-color: $garnet;
  }
}
#garnet.selected {
  ::v-deep(.theme-button) {
    background: $garnet;
  }
}

#carnelian {
  ::v-deep(.theme-button) {
    border-color: $carnelian;
  }
}
#carnelian.selected {
  ::v-deep(.theme-button) {
    background: $carnelian;
  }
}

#sunstone {
  ::v-deep(.theme-button) {
    border-color: $sunstone;
  }
}
#sunstone.selected {
  ::v-deep(.theme-button) {
    background: $sunstone;
  }
}

#amber {
  ::v-deep(.theme-button) {
    border-color: $amber;
  }
}
#amber.selected {
  ::v-deep(.theme-button) {
    background: $amber;
  }
}

#pyrite {
  ::v-deep(.theme-button) {
    border-color: $pyrite;
  }
}
#pyrite.selected {
  ::v-deep(.theme-button) {
    background: $pyrite;
  }
}

#emerald {
  ::v-deep(.theme-button) {
    border-color: $emerald;
  }
}
#emerald.selected {
  ::v-deep(.theme-button) {
    background: $emerald;
  }
}

#jade {
  ::v-deep(.theme-button) {
    border-color: $jade;
  }
}
#jade.selected {
  ::v-deep(.theme-button) {
    background: $jade;
  }
}

#celestite {
  ::v-deep(.theme-button) {
    border-color: $celestite;
  }
}
#celestite.selected {
  ::v-deep(.theme-button) {
    background: $celestite;
  }
}

#sapphire {
  ::v-deep(.theme-button) {
    border-color: $sapphire;
  }
}
#sapphire.selected {
  ::v-deep(.theme-button) {
    background: $sapphire;
  }
}

#charoite {
  ::v-deep(.theme-button) {
    border-color: $charoite;
  }
}
#charoite.selected {
  ::v-deep(.theme-button) {
    background: $charoite;
  }
}

#amethyst {
  ::v-deep(.theme-button) {
    border-color: $amethyst;
  }
}
#amethyst.selected {
  ::v-deep(.theme-button) {
    background: $amethyst;
  }
}

#kunzite {
  ::v-deep(.theme-button) {
    border-color: $kunzite;
  }
}
#kunzite.selected {
  ::v-deep(.theme-button) {
    background: $kunzite;
  }
}

#rhodochrosite {
  ::v-deep(.theme-button) {
    border-color: $rhodochrosite;
  }
}
#rhodochrosite.selected {
  ::v-deep(.theme-button) {
    background: $rhodochrosite;
  }
}

#diamond {
  ::v-deep(.theme-button) {
    border-color: $diamond;
  }
}
#diamond.selected {
  ::v-deep(.theme-button) {
    background: $diamond;
  }
}

#azeztulite {
  ::v-deep(.theme-button) {
    border-color: $azeztulite;
  }
}
#azeztulite.selected {
  ::v-deep(.theme-button) {
    background: $azeztulite;
  }
}

#bronzite {
  ::v-deep(.theme-button) {
    border-color: $bronzite;
  }
}
#bronzite.selected {
  ::v-deep(.theme-button) {
    background: $bronzite;
  }
}

#simbirsite {
  ::v-deep(.theme-button) {
    border-color: $simbirsite;
  }
}
#simbirsite.selected {
  ::v-deep(.theme-button) {
    background: $simbirsite;
  }
}
</style>
