import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level3 = [
  {
    id: "animate-dead",
    name: i18n.t("spells.level_3.animate_dead.name"),
    school: i18n.t("spells.schools.necromancy"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.animate_dead_1"),
      i18n.t("spells.components.animate_dead_2"),
      i18n.t("spells.components.animate_dead_3"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: `2 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_3.animate_dead.description"),
  },

  {
    id: "beacon-of-hope",
    name: i18n.t("spells.level_3.beacon_of_hope.name"),
    school: i18n.t("spells.schools.abjuration"),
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
    description: i18n.t("spells.level_3.beacon_of_hope.description"),
  },

  {
    id: "bestow-curse",
    name: i18n.t("spells.level_3.bestow_curse.name"),
    school: i18n.t("spells.schools.necromancy"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_3.bestow_curse.description"),
    descriptionList: i18n.t("spells.level_3.bestow_curse.description_list"),
    descriptionAfter: i18n.t("spells.level_3.bestow_curse.description_after"),
  },

  {
    id: "blink",
    name: i18n.t("spells.level_3.blink.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: `1 ${i18n.t("spells.durations.minute")}`,
    description: i18n.t("spells.level_3.blink.description"),
  },

  {
    id: "call-lightning",
    name: i18n.t("spells.level_3.call_lightning.name"),
    school: i18n.t("spells.schools.conjuration"),
    damage: {
      description: `3d10 ${i18n.t("damage_types.lightning")} or 4d10 ${i18n.t(
        "damage_types.lightning"
      )} ${i18n.t("spells.general_descriptions.if_naturally_stormy")}`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_3.call_lightning.description"),
  },

  {
    id: "clairvoyance",
    name: i18n.t("spells.level_3.clairvoyance.name"),
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.clairvoyance_1"),
      i18n.t("spells.components.clairvoyance_2"),
    ],
    castingTime: `10 ${i18n.t("spells.durations.minutes")}`,
    range: {
      description: `1 ${i18n.t("general_labels.mile")} ${i18n.t(
        "general_labels.or"
      )} 1.5 ${i18n.t("general_labels.kilometers")}`,
    },
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_3.clairvoyance.description"),
  },

  {
    id: "conjure-animals",
    name: i18n.t("spells.level_3.conjure_animals.name"),
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_3.conjure_animals.description"),
    descriptionList: i18n.t("spells.level_3.conjure_animals.description_list"),
    descriptionAfter: i18n.t(
      "spells.level_3.conjure_animals.description_after"
    ),
  },

  {
    id: "counterspell",
    name: i18n.t("spells.level_3.counterspell.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [i18n.t("spells.components.verbal")],
    castingTime: {
      description: `1 ${i18n.t("general_labels.reaction")} - ${i18n.t(
        "spells.reactions.counterspell"
      )}`,
    },
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_3.counterspell.description"),
  },

  {
    id: "create-food-and-water",
    name: i18n.t("spells.level_3.create_food_and_water.name"),
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_3.create_food_and_water.description"),
  },

  {
    id: "daylight",
    name: i18n.t("spells.level_3.daylight.name"),
    school: i18n.t("spells.schools.evocation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_3.daylight.description"),
  },

  {
    id: "dispel-magic",
    name: i18n.t("spells.level_3.dispel_magic.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_3.dispel_magic.description"),
  },
];

export default level3;
