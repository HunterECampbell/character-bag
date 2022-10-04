<template>
  <div class="skill-updater" :class="{ 'no-wrapper card': !hasWrapper, disabled: disabled }">
    <p class="skill-label">
      {{ skill }}
    </p>
    <p :key="skill.toLowerCase()" class="skill-value">
      {{ value }}
    </p>
    <div class="updater-area">
      <button
        class="icon-button minus-button"
        :title="`${skill} ${$t('character_creation.races.modal.buttons.titles.skill_minus')}`"
        :disabled="disabledMinus"
        @click="$emit('decrement')"
      >
        <mdicon name="minus" />
      </button>
      <button
        class="icon-button plus-button"
        :title="`${skill} ${$t('character_creation.races.modal.buttons.titles.skill_plus')}`"
        :disabled="disabledPlus"
        @click="$emit('increment')"
      >
        <mdicon name="plus" />
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SkillUpdater',
  props: {
    disabled: {
      type: Boolean,
      required: false,
      default: false,
    },
    disabledMinus: {
      type: Boolean,
      required: false,
      default: false,
    },
    disabledPlus: {
      type: Boolean,
      required: false,
      default: false,
    },
    hasWrapper: {
      type: Boolean,
      required: false,
      default: false,
    },
    skill: {
      type: String,
      required: true,
    },
    value: {
      type: Number,
      required: true,
    },
  },
};
</script>

<style lang="scss" scoped>
.skill-updater {
  height: 150px;
  width: 150px;
  border: solid 4px transparent;
  background: var(--primary-color);

  .skill-label {
    text-align: center;
    font-size: 18px;
    margin: 0;
    font-weight: bold;
  }

  .skill-value {
    text-align: center;
    font-size: 48px;
    margin: 24px 0 8px 0;
  }

  .updater-area {
    display: flex;
    justify-content: space-between;

    .minus-button,
    .plus-button {
      background-color: rgba(255, 255, 255, 0.3) !important;

      &:disabled {
        background: transparent !important;
        cursor: default;

        &:hover {
          background: transparent !important;
        }
      }

      &:hover {
        background-color: rgba(255, 255, 255, 0.5) !important;
      }
    }
  }
}
.disabled {
  background: $disabled;
  color: var(--secondary-text-color);
  box-shadow: none !important;

  .minus-button,
  .plus-button {
    color: $global-white;
  }
}
</style>
