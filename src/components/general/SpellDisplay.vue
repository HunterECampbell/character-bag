<template>
  <div class="spell-display" :class="{ 'no-button-wrapper card': !hasWrapper }">
    <div class="spell-icons-area">
      <mdicon
        v-if="learnedSpellIDs && learnedSpellIDs.includes(spell.id)"
        class="learned-icon spell-icon"
        name="check-bold"
      />
      <div
        v-show="learnedSpellIDs && learnedSpellIDs.includes(spell.id)"
        class="tooltip learned-tooltip"
      >
        {{ $t('spell_library.tooltips.learned_spell') }}
      </div>

      <mdicon
        v-if="spell.damage"
        class="attack-icon spell-icon"
        :class="{ 'attack-icon-next-to-heal-icon': spell.damage && spell.healing }"
        name="sword-cross"
      />
      <div v-show="spell.damage" class="tooltip">
        {{ $t('spell_library.tooltips.attack_spell') }}
      </div>

      <mdicon v-if="spell.healing" class="heal-icon spell-icon" name="bottle-tonic-plus" />
      <div v-show="spell.healing" class="tooltip">
        {{ $t('spell_library.tooltips.healing_spell') }}
      </div>
    </div>
    <p class="spell-name">
      {{ spell.name }}
    </p>
  </div>
</template>

<script>
export default {
  name: 'SpellDisplay',
  props: {
    hasWrapper: {
      type: Boolean,
      required: false,
      default: false,
    },
    learnedSpellIDs: {
      type: Array,
      required: true,
    },
    spell: {
      type: Object,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.spell-display {
  height: 175px !important;
  width: 175px !important;
  display: flex;
  justify-content: center;
  align-items: center;

  .spell-icons-area {
    width: 90%;
    position: absolute;
    top: 4px;
    display: flex;
    justify-content: flex-end;

    .tooltip {
      position: absolute;
      width: 100px;
      margin-top: 32px;
      margin-right: 1px;
    }
    .learned-tooltip {
      right: 18px;
      margin-left: 2px;
    }
    .learned-icon {
      &:hover + .tooltip {
        visibility: visible;
        animation: fade-in 0.3s;
        animation-fill-mode: forwards;
      }
      &:not(:hover) + .tooltip {
        animation: fade-out 0.3s;
        animation-fill-mode: forwards;
      }
    }
    .attack-icon {
      &:hover + .tooltip {
        visibility: visible;
        animation: fade-in 0.3s;
        animation-fill-mode: forwards;
      }
      &:not(:hover) + .tooltip {
        animation: fade-out 0.3s;
        animation-fill-mode: forwards;
      }
    }
    .attack-icon-next-to-heal-icon + .tooltip {
      margin-right: 29px;
    }
    .heal-icon {
      padding-left: 4px;

      &:hover + .tooltip {
        visibility: visible;
        animation: fade-in 0.3s;
        animation-fill-mode: forwards;
      }
      &:not(:hover) + .tooltip {
        animation: fade-out 0.3s;
        animation-fill-mode: forwards;
      }
    }

    .learned-icon {
      position: absolute;
      left: 0;
    }
  }

  .spell-name {
    font-size: 20px;
    color: var(--primary-text-color);
    margin: 8px 0;
    padding: 4px;
  }
}
.no-button-wrapper {
  background: var(--primary-color) !important;
}
</style>
