import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const cantrips = [
  {
    id: "acid-splash",
    name: i18n.t("spells.cantrips.acid_splash.name"),
    type: i18n.t("spells.types.conjuration"),
    damage: `1d6 ${i18n.t("damage_types.acid")}`,
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.cantrips.acid_splash.description"),
    levelUpDescription: i18n.t(
      "spells.cantrips.acid_splash.level_up_description"
    ),
  },

  {
    id: "chill-touch",
    name: i18n.t("spells.cantrips.chill_touch.name"),
    type: i18n.t("spells.types.necromancy"),
    damage: `1d8 ${i18n.t("damage_types.necrotic")}`,
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.turn")}`,
    description: i18n.t("spells.cantrips.chill_touch.description"),
    levelUpDescription: i18n.t(
      "spells.cantrips.chill_touch.level_up_description"
    ),
  },

  {
    id: "dancing-lights",
    name: i18n.t("spells.cantrips.dancing_lights.name"),
    type: i18n.t("spells.types.evocation"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.cantrips.dancing_lights.description"),
  },

  {
    id: "druidcraft",
    name: i18n.t("spells.cantrips.druidcraft.name"),
    type: i18n.t("spells.types.transmutation"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.cantrips.druidcraft.description"),
    descriptionList: [
      i18n.t("spells.cantrips.druidcraft.description_list.value_1"),
      i18n.t("spells.cantrips.druidcraft.description_list.value_2"),
      i18n.t("spells.cantrips.druidcraft.description_list.value_3"),
      i18n.t("spells.cantrips.druidcraft.description_list.value_4"),
    ],
  },

  {
    id: "eldritch-blast",
    name: i18n.t("spells.cantrips.eldritch_blast.name"),
    type: i18n.t("spells.types.evocation"),
    damage: `1d10 ${i18n.t("damage_types.force")}`,
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.cantrips.eldritch_blast.description"),
    levelUpDescription: i18n.t(
      "spells.cantrips.eldritch_blast.level_up_description"
    ),
  },

  {
    id: "fire-bolt",
    name: i18n.t("spells.cantrips.fire_bolt.name"),
    type: i18n.t("spells.types.evocation"),
    damage: `1d10 ${i18n.t("damage_types.fire")}`,
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.cantrips.fire_bolt.description"),
    levelUpDescription: i18n.t(
      "spells.cantrips.fire_bolt.level_up_description"
    ),
  },

  {
    id: "guidance",
    name: i18n.t("spells.cantrips.guidance.name"),
    type: i18n.t("spells.types.divination"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.cantrips.guidance.description"),
  },

  {
    id: "light",
    name: i18n.t("spells.cantrips.light.name"),
    type: i18n.t("spells.types.evocation"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.cantrips.light.description"),
  },

  {
    id: "mage-hand",
    name: i18n.t("spells.cantrips.mage_hand.name"),
    type: i18n.t("spells.types.conjuration"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.minute")}`,
    description: i18n.t("spells.cantrips.mage_hand.description"),
  },
];

export default cantrips;
