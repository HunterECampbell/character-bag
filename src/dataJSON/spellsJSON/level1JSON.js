import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level1 = [
  {
    id: "alarm",
    name: i18n.t("spells.level_1.alarm.name"),
    type: i18n.t("spells.types.abjuration"),
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `8 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_1.alarm.description"),
  },

  {
    id: "animal-friendship",
    name: i18n.t("spells.level_1.animal_friendship.name"),
    type: i18n.t("spells.types.enchantment"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `24 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_1.animal_friendship.description"),
  },

  {
    id: "bane",
    name: i18n.t("spells.level_1.bane.name"),
    type: i18n.t("spells.types.enchantment"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_1.bane.description"),
  },

  {
    id: "bless",
    name: i18n.t("spells.level_1.bless.name"),
    type: i18n.t("spells.types.enchantment"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_1.bless.description"),
  },

  {
    id: "burning-hands",
    name: i18n.t("spells.level_1.burning_hands.name"),
    type: i18n.t("spells.types.evocation"),
    damage: `3d6 ${i18n.t("damage_types.fire")}`,
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `3 ${i18n.t("damage_types.cone")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.burning_hands.description"),
  },

  {
    id: "charm-person",
    name: i18n.t("spells.level_1.charm_person.name"),
    type: i18n.t("spells.types.enchantment"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.charm_person.description"),
  },

  {
    id: "chromatic-orb",
    name: i18n.t("spells.level_1.chromatic_orb.name"),
    type: i18n.t("spells.types.evocation"),
    damage: {
      description: `3d8 ${i18n.t("damage_types.acid")}, ${i18n.t(
        "damage_types.cold"
      )}, ${i18n.t("damage_types.fire")}, ${i18n.t(
        "damage_types.lightning"
      )}, ${i18n.t("damage_types.poison")}, ${i18n.t(
        "general_labels.or"
      )} ${i18n.t("damage_types.thunder")}`,
    },
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.chromatic_orb.description"),
  },

  {
    id: "color-spray",
    name: i18n.t("spells.level_1.color_spray.name"),
    type: i18n.t("spells.types.illusion"),
    damage: `${i18n.t("spells.durations.up_to")} 6d10`,
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `3 ${i18n.t("damage_types.cone")}`,
    duration: `1 ${i18n.t("spells.durations.round")}`,
    description: i18n.t("spells.level_1.color_spray.description"),
  },

  {
    id: "command",
    name: i18n.t("spells.level_1.command.name"),
    type: i18n.t("spells.types.enchantment"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.round")}`,
    description: i18n.t("spells.level_1.command.description"),
    descriptionList: i18n.t("spells.level_1.command.description_list"),
    descriptionAfter: i18n.t("spells.level_1.command.description_after"),
  },

  {
    id: "comprehend-languages",
    name: i18n.t("spells.level_1.comprehend_languages.name"),
    type: i18n.t("spells.types.divination"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.comprehend_languages.description"),
  },

  {
    id: "create-or-destroy-water",
    name: i18n.t("spells.level_1.create_or_destroy_water.name"),
    type: i18n.t("spells.types.transmutation"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.create_or_destroy_water.description"),
    descriptionList: i18n.t(
      "spells.level_1.create_or_destroy_water.description_list"
    ),
    descriptionAfter: i18n.t(
      "spells.level_1.create_or_destroy_water.description_after"
    ),
  },
];

export default level1;
