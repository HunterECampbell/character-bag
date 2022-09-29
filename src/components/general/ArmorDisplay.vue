<template>
  <div class="armor-display" :class="{ 'no-wrapper card': !hasWrapper }">
    <div class="icons-area"></div>

    <div class="scroll-area">
      <div class="main-details-area">
        <h1 class="armor-name">{{ armorDetails.name }}</h1>
        <h2 class="armor-total-ac">{{ TotalAC }} {{ $t('stats.abbreviated.armor_class') }}</h2>
        <p class="armor-ac-calculation-example">
          ({{ armorDetails.armorClass }} {{ dexterity >= 0 ? '+' : '-' }}
          {{ dexterityDisplayValue }}
          {{ $t('stats.abbreviated.dexterity') }})
        </p>
      </div>

      <div v-if="armorDetails.requiredStrength" class="strength-area">
        <p class="strength-title">
          {{ $t('general_labels.required') }} {{ $t('stats.abbreviated.strength') }}
        </p>
        <p class="strength-value">{{ armorDetails.requiredStrength }}</p>
      </div>

      <div class="don-doff-area">
        <div class="don-area">
          <p class="don-doff-title">{{ $t('armors.don_time') }}</p>
          <p class="don-doff-value">{{ armorDetails.donTime }}</p>
        </div>
        <div class="vertical-divider" />
        <div class="doff-area">
          <p class="don-doff-title">{{ $t('armors.doff_time') }}</p>
          <p class="don-doff-value">{{ armorDetails.doffTime }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ArmorDisplay',
  props: {
    armorDetails: {
      type: Object,
      required: true,
    },
    dexterity: {
      type: Number,
      required: false,
      default: 0,
    },
    equipped: {
      type: Boolean,
      required: false,
      default: false,
    },
    hasWrapper: {
      type: Boolean,
      required: false,
      default: false,
    },
    proficient: {
      type: Boolean,
      required: false,
      default: false,
    },
  },
  computed: {
    dexterityDisplayValue() {
      let dexDisplayValue = this.armorDetails.armorClassWithDex ? this.dexterity : 0;

      if (this.armorDetails.dexMax)
        dexDisplayValue =
          this.armorDetails.dexMax && this.armorDetails.dexMax >= this.dexterity
            ? Math.abs(this.dexterity)
            : this.armorDetails.dexMax;

      return dexDisplayValue;
    },
    isAShield() {
      return (
        this.armorDetails.armorType === this.$t('armors.types.shields') ||
        this.armorDetails.armorType === this.$t('armors.types.nonmetal_shields')
      );
    },
    TotalAC() {
      let AC = this.armorDetails.armorClass;

      if (this.armorDetails.armorClassWithDex) {
        if (this.armorDetails.dexMax)
          AC +=
            this.armorDetails.dexMax >= this.dexterity ? this.dexterity : this.armorDetails.dexMax;
        else AC += this.armorDetails.dexMax;
      }

      if (this.isAShield) AC = `+${AC}`;

      return AC;
    },
  },
};
</script>

<style lang="scss" scoped>
.armor-display {
  height: 250px !important;
  max-height: 250px !important;
  width: 200px !important;
  max-width: 200px !important;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  position: relative;

  .scroll-area {
    overflow: auto;
    height: 80%;
    margin-top: 30%;
    padding: 0 8px;

    .main-details-area {
      margin-bottom: 16px;

      .armor-name,
      .armor-total-ac,
      .armor-ac-calculation-example {
        text-align: center;
        color: var(--primary-text-color);
        margin: 0;
        font-size: 16px;
      }

      .armor-name {
        font-size: 28px;
      }

      .armor-total-ac {
        font-size: 36px;
      }

      .armor-ac-calculation-example {
        font-size: 16px;
      }
    }

    .strength-area {
      margin-bottom: 16px;
      text-align: center;

      .strength-title {
        font-size: 20px;
        margin: 0;
      }

      .strength-value {
        font-size: 32px;
        margin: 0;
      }
    }

    .don-doff-area {
      display: flex;
      justify-content: space-between;
      align-items: center;

      .don-doff-title,
      .don-doff-value {
        text-align: center;
        margin: 0;
      }

      .don-doff-title {
        font-size: 16px;
      }

      .don-doff-value {
        font-weight: bold;
      }

      .vertical-divider {
        width: 4px;
        height: 50px;
        border-radius: 8px;
        background: rgba($global-white, 0.5);
        margin: 0 12px;
      }
    }
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(white, 0.7);
  }
}

.no-wrapper {
  background: var(--primary-color) !important;
}
</style>
