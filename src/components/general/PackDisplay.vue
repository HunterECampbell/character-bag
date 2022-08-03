<template>
  <div class="pack-display" :class="{ 'no-wrapper card': !hasWrapper }">
    <p class="pack-display-label">
      {{ label }}
    </p>

    <div class="pack-items-list">
      <ul>
        <li v-for="(packItem, packIndex) in packs[pack]" :key="`pack-item-${packIndex}`">
          {{ packItem }}
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PackDisplay',
  props: {
    hasWrapper: {
      type: Boolean,
      required: false,
      default: false,
    },
    label: {
      type: String,
      required: true,
    },
    pack: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      packs: {
        burglars_pack: [
          this.$t('packs.burglars_pack.backpack'),
          this.$t('packs.burglars_pack.ball_bearings'),
          this.$t('packs.burglars_pack.string'),
          this.$t('packs.burglars_pack.bell'),
          this.$t('packs.burglars_pack.candles'),
          this.$t('packs.burglars_pack.crowbar'),
          this.$t('packs.burglars_pack.hammer'),
          this.$t('packs.burglars_pack.pitons'),
          this.$t('packs.burglars_pack.hooded_lantern'),
          this.$t('packs.burglars_pack.oil_flasks'),
          this.$t('packs.burglars_pack.rations'),
          this.$t('packs.burglars_pack.tinderbox'),
          this.$t('packs.burglars_pack.waterskin'),
          this.$t('packs.burglars_pack.hempen_rope'),
        ],
        diplomats_pack: [
          this.$t('packs.diplomats_pack.chest'),
          this.$t('packs.diplomats_pack.maps_and_scrolls'),
          this.$t('packs.diplomats_pack.fine_clothes'),
          this.$t('packs.diplomats_pack.bottle_of_ink'),
          this.$t('packs.diplomats_pack.ink_pen'),
          this.$t('packs.diplomats_pack.lamp'),
          this.$t('packs.diplomats_pack.oil_flasks'),
          this.$t('packs.diplomats_pack.paper'),
          this.$t('packs.diplomats_pack.perfume'),
          this.$t('packs.diplomats_pack.sealing_wax'),
          this.$t('packs.diplomats_pack.soap'),
        ],
        dungeoneers_pack: [
          this.$t('packs.dungeoneers_pack.backpack'),
          this.$t('packs.dungeoneers_pack.crowbar'),
          this.$t('packs.dungeoneers_pack.hammer'),
          this.$t('packs.dungeoneers_pack.pitons'),
          this.$t('packs.dungeoneers_pack.torches'),
          this.$t('packs.dungeoneers_pack.tinderbox'),
          this.$t('packs.dungeoneers_pack.rations'),
          this.$t('packs.dungeoneers_pack.waterskin'),
          this.$t('packs.dungeoneers_pack.hempen_rope'),
        ],
        entertainers_pack: [
          this.$t('packs.entertainers_pack.backpack'),
          this.$t('packs.entertainers_pack.bedroll'),
          this.$t('packs.entertainers_pack.costumes'),
          this.$t('packs.entertainers_pack.candles'),
          this.$t('packs.entertainers_pack.rations'),
          this.$t('packs.entertainers_pack.waterskin'),
          this.$t('packs.entertainers_pack.disguise_kit'),
        ],
        explorers_pack: [
          this.$t('packs.explorers_pack.backpack'),
          this.$t('packs.explorers_pack.bedroll'),
          this.$t('packs.explorers_pack.mess_kit'),
          this.$t('packs.explorers_pack.tinderbox'),
          this.$t('packs.explorers_pack.torches'),
          this.$t('packs.explorers_pack.rations'),
          this.$t('packs.explorers_pack.waterskin'),
          this.$t('packs.explorers_pack.hempen_rope'),
        ],
        priests_pack: [
          this.$t('packs.priests_pack.backpack'),
          this.$t('packs.priests_pack.blanket'),
          this.$t('packs.priests_pack.candles'),
          this.$t('packs.priests_pack.tinderbox'),
          this.$t('packs.priests_pack.alms_box'),
          this.$t('packs.priests_pack.incense_blocks'),
          this.$t('packs.priests_pack.censer'),
          this.$t('packs.priests_pack.vestments'),
          this.$t('packs.priests_pack.rations'),
          this.$t('packs.priests_pack.waterskin'),
        ],
        scholars_pack: [
          this.$t('packs.scholars_pack.backpack'),
          this.$t('packs.scholars_pack.book_of_lore'),
          this.$t('packs.scholars_pack.bottle_of_ink'),
          this.$t('packs.scholars_pack.ink_pen'),
          this.$t('packs.scholars_pack.parchment'),
          this.$t('packs.scholars_pack.bag_of_sand'),
          this.$t('packs.scholars_pack.knife'),
        ],
      },
    };
  },
};
</script>

<style lang="scss" scoped>
.pack-display {
  height: 250px !important;
  width: 200px !important;

  .pack-display-label {
    font-size: 28px;
    margin-top: 0;
    margin-bottom: 4px;
  }

  .pack-items-list {
    overflow: auto;
    max-height: 70%;
    margin-top: 16px;

    ul {
      margin: 0;
      padding-left: 24px;
      padding-right: 8px;

      li {
        text-align: left;
        font-size: 20px;
      }
    }
  }
  ::-webkit-scrollbar-thumb {
    background: rgba(white, 0.7);
  }
}
.no-wrapper {
  background: var(--primary-color-transparent) !important;
}
</style>
