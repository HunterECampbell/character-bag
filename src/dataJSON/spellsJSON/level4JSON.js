import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level4 = [
  {
    id: "arcane-eye",
    name: i18n.t("spells.level_4.arcane_eye.name"),
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.arcane_eye"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_4.arcane_eye.description"),
  },

  {
    id: "banishment",
    name: i18n.t("spells.level_4.banishment.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.banishment"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_4.banishment.description"),
  },

  {
    id: "black-tentacles",
    name: i18n.t("spells.level_4.black_tentacles.name"),
    school: i18n.t("spells.schools.conjuration"),
    damage: {
      description: `3d6 ${i18n.t("damage_types.bludgeoning")} ${i18n.t(
        "spells.general_descriptions.black_tentacles"
      )}`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.black_tentacles"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_4.black_tentacles.description"),
  },

  {
    id: "blight",
    name: i18n.t("spells.level_4.blight.name"),
    school: i18n.t("spells.schools.necromancy"),
    damage: `8d8 ${i18n.t("damage_types.necrotic")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_4.blight.description"),
  },

  {
    id: "compulsion",
    name: i18n.t("spells.level_4.compulsion.name"),
    school: i18n.t("spells.schools.enchantment"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_4.compulsion.description"),
  },

  {
    id: "confusion",
    name: i18n.t("spells.level_4.confusion.name"),
    school: i18n.t("spells.schools.enchantment"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.confusion"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_4.confusion.description"),
    descriptionList: i18n.t("spells.level_4.confusion.description_list"),
    descriptionAfter: i18n.t("spells.level_4.confusion.description_after"),
  },

  {
    id: "conjure-minor-elementals",
    name: i18n.t("spells.level_4.conjure_minor_elementals.name"),
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_4.conjure_minor_elementals.description"),
    descriptionList: i18n.t(
      "spells.level_4.conjure_minor_elementals.description_list"
    ),
    descriptionAfter: i18n.t(
      "spells.level_4.conjure_minor_elementals.description_after"
    ),
  },

  {
    id: "conjure-woodland-beings",
    name: i18n.t("spells.level_4.conjure_woodland_beings.name"),
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.conjure_woodland_beings"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_4.conjure_woodland_beings.description"),
    descriptionList: i18n.t(
      "spells.level_4.conjure_woodland_beings.description_list"
    ),
    descriptionAfter: i18n.t(
      "spells.level_4.conjure_woodland_beings.description_after"
    ),
  },

  {
    id: "control-water",
    name: i18n.t("spells.level_4.control_water.name"),
    school: i18n.t("spells.schools.transmutation"),
    damage: {
      description: `2d8 ${i18n.t("damage_types.bludgeoning")} ${i18n.t(
        "spells.general_descriptions.control_water"
      )}`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.control_water_1"),
      i18n.t("spells.components.control_water_2"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `60 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_4.control_water.description"),
    descriptionList: i18n.t("spells.level_4.control_water.description_list"),
  },

  {
    id: "death-ward",
    name: i18n.t("spells.level_4.death_ward.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: `8 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_4.death_ward.description"),
  },

  {
    id: "dimension-door",
    name: i18n.t("spells.level_4.dimension_door.name"),
    school: i18n.t("spells.schools.conjuration"),
    components: [i18n.t("spells.components.verbal")],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `100 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_4.dimension_door.description"),
  },

  {
    id: "divination",
    name: i18n.t("spells.level_4.divination.name"),
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.divination"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_4.divination.description"),
  },

  {
    id: "dominate-beast",
    name: i18n.t("spells.level_4.dominate_beast.name"),
    school: i18n.t("spells.schools.enchantment"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_4.dominate_beast.description"),
  },

  {
    id: "fabricate",
    name: i18n.t("spells.level_4.fabricate.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `10 ${i18n.t("spells.durations.minutes")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_4.fabricate.description"),
  },

  {
    id: "faithful-hound",
    name: i18n.t("spells.level_4.faithful_hound.name"),
    school: i18n.t("spells.schools.conjuration"),
    damage: `4d8 ${i18n.t("damage_types.piercing")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.faithful_hound_1"),
      i18n.t("spells.components.faithful_hound_2"),
      i18n.t("spells.components.faithful_hound_3"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `8 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_4.faithful_hound.description"),
  },
];

export default level4;
