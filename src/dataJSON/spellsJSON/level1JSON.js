import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level1 = [
  {
    id: "alarm",
    name: i18n.t("spells.level_1.alarm.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.alarm_1"),
      i18n.t("spells.components.alarm_2"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `8 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_1.alarm.description"),
  },

  {
    id: "animal-friendship",
    name: i18n.t("spells.level_1.animal_friendship.name"),
    school: i18n.t("spells.schools.enchantment"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.animal_friendship"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `24 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_1.animal_friendship.description"),
  },

  {
    id: "bane",
    name: i18n.t("spells.level_1.bane.name"),
    school: i18n.t("spells.schools.enchantment"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.bane"),
    ],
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
    school: i18n.t("spells.schools.enchantment"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.bless"),
    ],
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
    school: i18n.t("spells.schools.evocation"),
    damage: `3d6 ${i18n.t("damage_types.fire")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `3 ${i18n.t("damage_types.cone")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.burning_hands.description"),
  },

  {
    id: "charm-person",
    name: i18n.t("spells.level_1.charm_person.name"),
    school: i18n.t("spells.schools.enchantment"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.charm_person.description"),
  },

  {
    id: "chromatic-orb",
    name: i18n.t("spells.level_1.chromatic_orb.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: {
      description: `3d8 ${i18n.t("damage_types.acid")}, ${i18n.t(
        "damage_types.cold"
      )}, ${i18n.t("damage_types.fire")}, ${i18n.t(
        "damage_types.lightning"
      )}, ${i18n.t("damage_types.poison")}, ${i18n.t(
        "general_labels.or"
      )} ${i18n.t("damage_types.thunder")}`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.chromatic_orb.description"),
  },

  {
    id: "color-spray",
    name: i18n.t("spells.level_1.color_spray.name"),
    school: i18n.t("spells.schools.illusion"),
    damage: `${i18n.t("spells.durations.up_to")} 6d10`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.color_spray"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `3 ${i18n.t("damage_types.cone")}`,
    duration: `1 ${i18n.t("spells.durations.round")}`,
    description: i18n.t("spells.level_1.color_spray.description"),
  },

  {
    id: "command",
    name: i18n.t("spells.level_1.command.name"),
    school: i18n.t("spells.schools.enchantment"),
    components: [i18n.t("spells.components.verbal")],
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
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.comprehend_languages"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.comprehend_languages.description"),
  },

  {
    id: "create-or-destroy-water",
    name: i18n.t("spells.level_1.create_or_destroy_water.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.create_water"),
      i18n.t("spells.components.destroy_water"),
    ],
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
    school: i18n.t("spells.schools.evocation"),
    healing: {
      description: `1d8 + ${i18n.t(
        "general_labels.spellcasting_ability_modifier"
      )}`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.cure_wounds.description"),
  },

  {
    id: "detect-evil-and-good",
    name: i18n.t("spells.level_1.detect_evil_and_good.name"),
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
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
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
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
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.detect_poison_and_disease"),
    ],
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
    school: i18n.t("spells.schools.illusion"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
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
    school: i18n.t("spells.schools.evocation"),
    damage: `1d4 ${i18n.t("damage_types.radiant")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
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
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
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
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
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
    school: i18n.t("spells.schools.evocation"),
    components: [i18n.t("spells.components.verbal")],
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
    school: i18n.t("spells.schools.necromancy"),
    healing: {
      description: `${i18n.t("general_labels.gain")} 1d4 + 4 Temporary HP`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.false_life"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.false_life.description"),
  },

  {
    id: "feather-fall",
    name: i18n.t("spells.level_1.feather_fall.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.feather_fall"),
    ],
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
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.find_familiar"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.hour")}`,
    range: `2 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.find_familiar.description"),
    descriptionList: i18n.t("spells.level_1.find_familiar.description_list"),
  },

  {
    id: "floating-disk",
    name: i18n.t("spells.level_1.floating_disk.name"),
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.floating_disk"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.floating_disk.description"),
  },

  {
    id: "fog-cloud",
    name: i18n.t("spells.level_1.fog_cloud.name"),
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_1.fog_cloud.description"),
  },

  {
    id: "goodberry",
    name: i18n.t("spells.level_1.goodberry.name"),
    school: i18n.t("spells.schools.transmutation"),
    healing: `1 ${i18n.t("general_labels.hp")} ${i18n.t(
      "spells.general_descriptions.per_berry"
    )}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.goodberry"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.goodberry.description"),
  },

  {
    id: "grease",
    name: i18n.t("spells.level_1.grease.name"),
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.grease"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.minute")}`,
    description: i18n.t("spells.level_1.grease.description"),
  },

  {
    id: "guiding-bolt",
    name: i18n.t("spells.level_1.guiding_bolt.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: `4d6 ${i18n.t("damage_types.radiant")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.round")}`,
    description: i18n.t("spells.level_1.guiding_bolt.description"),
  },

  {
    id: "healing-word",
    name: i18n.t("spells.level_1.healing_word.name"),
    school: i18n.t("spells.schools.evocation"),
    healing: {
      description: `1d4 + ${i18n.t(
        "general_labels.spellcasting_ability_modifier"
      )}`,
    },
    components: [i18n.t("spells.components.verbal")],
    castingTime: `1 ${i18n.t("general_labels.bonus_action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.healing_word.description"),
  },

  {
    id: "hellish-rebuke",
    name: i18n.t("spells.level_1.hellish_rebuke.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: `2d10 ${i18n.t("damage_types.fire")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: {
      description: `1 ${i18n.t("general_labels.reaction")} - ${i18n.t(
        "spells.reactions.damaged"
      )}`,
    },
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.hellish_rebuke.description"),
  },

  {
    id: "heroism",
    name: i18n.t("spells.level_1.heroism.name"),
    school: i18n.t("spells.schools.enchantment"),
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
    description: i18n.t("spells.level_1.heroism.description"),
  },

  {
    id: "hideous-laughter",
    name: i18n.t("spells.level_1.hideous_laughter.name"),
    school: i18n.t("spells.schools.enchantment"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.hideous_laughter_1"),
      i18n.t("spells.components.hideous_laughter_2"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_1.hideous_laughter.description"),
  },

  {
    id: "hunters-mark",
    name: i18n.t("spells.level_1.hunters_mark.name"),
    school: i18n.t("spells.schools.divination"),
    damage: "+1d6",
    components: [i18n.t("spells.components.verbal")],
    castingTime: `1 ${i18n.t("general_labels.bonus_action")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_1.hunters_mark.description"),
  },

  {
    id: "identify",
    name: i18n.t("spells.level_1.identify.name"),
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.identify_1"),
      i18n.t("spells.components.identify_2"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: i18n.t("general_labels.touch"),
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.identify.description"),
  },

  {
    id: "illusory-script",
    name: i18n.t("spells.level_1.illusory_script.name"),
    school: i18n.t("spells.schools.illusion"),
    components: [
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.illusory_script"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: i18n.t("general_labels.touch"),
    duration: `10 ${i18n.t("spells.durations.days")}`,
    description: i18n.t("spells.level_1.illusory_script.description"),
  },

  {
    id: "inflict-wounds",
    name: i18n.t("spells.level_1.inflict_wounds.name"),
    school: i18n.t("spells.schools.necromancy"),
    damage: `3d10 ${i18n.t("damage_types.necrotic")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.inflict_wounds.description"),
  },

  {
    id: "jump",
    name: i18n.t("spells.level_1.jump.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.jump"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: `1 ${i18n.t("spells.durations.minute")}`,
    description: i18n.t("spells.level_1.jump.description"),
  },

  {
    id: "longstrider",
    name: i18n.t("spells.level_1.longstrider.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.longstrider"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: `1 ${i18n.t("spells.durations.hour")}`,
    description: i18n.t("spells.level_1.longstrider.description"),
  },

  {
    id: "mage-armor",
    name: i18n.t("spells.level_1.mage_armor.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.mage_armor"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: `8 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_1.mage_armor.description"),
  },

  {
    id: "magic-missile",
    name: i18n.t("spells.level_1.magic_missile.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: {
      description: `1d4 + 1 ${i18n.t("damage_types.force")} ${i18n.t(
        "spells.damage"
      )} ${i18n.t("spells.general_descriptions.per_dart")}`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_1.magic_missile.description"),
  },
];

export default level1;
