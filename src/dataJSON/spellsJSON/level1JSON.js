import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level1 = [
  {
    id: "alarm",
    name: i18n.t("spells.level_1.alarm.name"),
    school: i18n.t("spells.types.abjuration"),
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `8 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_1.alarm.description"),
  },

  {
    id: "animal-friendship",
    name: i18n.t("spells.level_1.animal_friendship.name"),
    school: i18n.t("spells.types.enchantment"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `24 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_1.animal_friendship.description"),
  },

  {
    id: "bane",
    name: i18n.t("spells.level_1.bane.name"),
    school: i18n.t("spells.types.enchantment"),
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
    school: i18n.t("spells.types.enchantment"),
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
    school: i18n.t("spells.types.evocation"),
    damage: `3d6 ${i18n.t("damage_types.fire")}`,
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `3 ${i18n.t("damage_types.cone")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.burning_hands.description"),
  },

  {
    id: "charm-person",
    name: i18n.t("spells.level_1.charm_person.name"),
    school: i18n.t("spells.types.enchantment"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.charm_person.description"),
  },

  {
    id: "chromatic-orb",
    name: i18n.t("spells.level_1.chromatic_orb.name"),
    school: i18n.t("spells.types.evocation"),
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
    school: i18n.t("spells.types.illusion"),
    damage: `${i18n.t("spells.durations.up_to")} 6d10`,
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `3 ${i18n.t("damage_types.cone")}`,
    duration: `1 ${i18n.t("spells.durations.round")}`,
    description: i18n.t("spells.level_1.color_spray.description"),
  },

  {
    id: "command",
    name: i18n.t("spells.level_1.command.name"),
    school: i18n.t("spells.types.enchantment"),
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
    school: i18n.t("spells.types.divination"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.comprehend_languages.description"),
  },

  {
    id: "create-or-destroy-water",
    name: i18n.t("spells.level_1.create_or_destroy_water.name"),
    school: i18n.t("spells.types.transmutation"),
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

  {
    id: "cure-wounds",
    name: i18n.t("spells.level_1.cure_wounds.name"),
    school: i18n.t("spells.types.evocation"),
    healing: {
      description: `1d8 + ${i18n.t(
        "general_labels.spellcasting_ability_modifier"
      )}`,
    },
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.cure_wounds.description"),
  },

  {
    id: "detect-evil-and-good",
    name: i18n.t("spells.level_1.detect_evil_and_good.name"),
    school: i18n.t("spells.types.divination"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_1.detect_evil_and_good.description"),
  },

  {
    id: "detect-magic",
    name: i18n.t("spells.level_1.detect_magic.name"),
    school: i18n.t("spells.types.divination"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_1.detect_magic.description"),
  },

  {
    id: "detect-poison-and-disease",
    name: i18n.t("spells.level_1.detect_poison_and_disease.name"),
    school: i18n.t("spells.types.divination"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_1.detect_poison_and_disease.description"),
  },

  {
    id: "disguise-self",
    name: i18n.t("spells.level_1.disguise_self.name"),
    school: i18n.t("spells.types.illusion"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `1 ${i18n.t("spells.durations.hour")}`,
    },
    description: i18n.t("spells.level_1.disguise_self.description"),
  },

  {
    id: "divine-favor",
    name: i18n.t("spells.level_1.divine_favor.name"),
    school: i18n.t("spells.types.evocation"),
    damage: `1d4 ${i18n.t("damage_types.radiant")}`,
    castingTime: `1 ${i18n.t("general_labels.bonus_action")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_1.divine_favor.description"),
  },

  {
    id: "entangle",
    name: i18n.t("spells.level_1.entangle.name"),
    school: i18n.t("spells.types.conjuration"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_1.entangle.description"),
  },

  {
    id: "expeditious-retreat",
    name: i18n.t("spells.level_1.expeditious_retreat.name"),
    school: i18n.t("spells.types.transmutation"),
    castingTime: `1 ${i18n.t("general_labels.bonus_action")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_1.expeditious_retreat.description"),
  },

  {
    id: "faerie-fire",
    name: i18n.t("spells.level_1.faerie_fire.name"),
    school: i18n.t("spells.types.evocation"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_1.faerie_fire.description"),
  },

  {
    id: "false-life",
    name: i18n.t("spells.level_1.false_life.name"),
    school: i18n.t("spells.types.necromancy"),
    healing: {
      description: `${i18n.t("general_labels.gain")} 1d4 + 4 Temporary HP`,
    },
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.false_life.description"),
  },

  {
    id: "feather-fall",
    name: i18n.t("spells.level_1.feather_fall.name"),
    school: i18n.t("spells.types.transmutation"),
    castingTime: {
      description: `1 ${i18n.t("general_labels.reaction")} - ${i18n.t(
        "spells.reactions.falls"
      )}`,
    },
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.minute")}`,
    description: i18n.t("spells.level_1.feather_fall.description"),
  },

  {
    id: "find-familiar",
    name: i18n.t("spells.level_1.find_familiar.name"),
    school: i18n.t("spells.types.conjuration"),
    castingTime: `1 ${i18n.t("spells.durations.hour")}`,
    range: `2 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.find_familiar.description"),
    descriptionList: i18n.t("spells.level_1.find_familiar.description_list"),
  },

  {
    id: "floating-disk",
    name: i18n.t("spells.level_1.floating_disk.name"),
    school: i18n.t("spells.types.conjuration"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.floating_disk.description"),
  },

  {
    id: "fog-cloud",
    name: i18n.t("spells.level_1.fog_cloud.name"),
    school: i18n.t("spells.types.conjuration"),
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_1.fog_cloud.description"),
  },
];

export default level1;
