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

  {
    id: "fear",
    name: i18n.t("spells.level_3.fear.name"),
    school: i18n.t("spells.schools.illusion"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.fear"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: {
      description: `${i18n.t("general_labels.self")} (6 ${i18n.t(
        "damage_types.cone"
      )})`,
    },
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_3.fear.description"),
  },

  {
    id: "fireball",
    name: i18n.t("spells.level_3.fireball.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: `8d6 ${i18n.t("damage_types.fire")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.fireball_1"),
      i18n.t("spells.components.fireball_2"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `30 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_3.fireball.description"),
  },

  {
    id: "fly",
    name: i18n.t("spells.level_3.fly.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.fly"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_3.fly.description"),
  },

  {
    id: "gaseous-form",
    name: i18n.t("spells.level_3.gaseous_form.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.gaseous_form_1"),
      i18n.t("spells.components.gaseous_form_2"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_3.gaseous_form.description"),
  },

  {
    id: "glyph-of-warding",
    name: i18n.t("spells.level_3.glyph_of_warding.name"),
    school: i18n.t("spells.schools.abjuration"),
    damage: {
      description: `${i18n.t("spells.general_descriptions.glyph_of_warding")}`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.glyph_of_warding"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.hour")}`,
    range: i18n.t("general_labels.touch"),
    duration: {
      description: `${i18n.t("spells.durations.until_dispelled")} ${i18n.t(
        "general_labels.or"
      )} ${i18n.t("spells.durations.triggered")}`,
    },
    description: i18n.t("spells.level_3.glyph_of_warding.description"),
    descriptionList: i18n.t("spells.level_3.glyph_of_warding.description_list"),
    descriptionAfter: i18n.t(
      "spells.level_3.glyph_of_warding.description_after"
    ),
  },

  {
    id: "haste",
    name: i18n.t("spells.level_3.haste.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.haste"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_3.haste.description"),
  },

  {
    id: "hypnotic-pattern",
    name: i18n.t("spells.level_3.hypnotic_pattern.name"),
    school: i18n.t("spells.schools.illusion"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.hypnotic_pattern"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_3.hypnotic_pattern.description"),
  },

  {
    id: "lightning-bolt",
    name: i18n.t("spells.level_3.lightning_bolt.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: `8d6 ${i18n.t("damage_types.lightning")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.lightning_bolt_1"),
      i18n.t("spells.components.lightning_bolt_2"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: {
      description: `${i18n.t("general_labels.self")} (1x20 ${i18n.t(
        "damage_types.line"
      )})`,
    },
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_3.lightning_bolt.description"),
  },

  {
    id: "magic-circle",
    name: i18n.t("spells.level_3.magic_circle.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.magic_circle"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: `2 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_3.magic_circle.description"),
    descriptionList: i18n.t("spells.level_3.magic_circle.description_list"),
    descriptionAfter: i18n.t("spells.level_3.magic_circle.description_after"),
  },
];

export default level3;
