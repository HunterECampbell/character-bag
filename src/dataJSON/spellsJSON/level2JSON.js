import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level2 = [
  {
    id: "acid-arrow",
    name: i18n.t("spells.level_2.acid_arrow.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: {
      description: `4d4 ${i18n.t("damage_types.acid")} ${i18n.t(
        "general_labels.immediately"
      )}, ${i18n.t("general_labels.and")} 2d4 ${i18n.t(
        "damage_types.acid"
      )} ${i18n.t("general_labels.end_its_next_turn")}`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.acid_arrow_1"),
      i18n.t("spells.components.acid_arrow_2"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_2.acid_arrow.description"),
  },

  {
    id: "aid",
    name: i18n.t("spells.level_2.aid.name"),
    school: i18n.t("spells.schools.abjuration"),
    healing: {
      description: `${i18n.t("general_labels.each_target")} ${i18n.t(
        "general_labels.gains"
      )} 5 ${i18n.t("general_labels.max_hp")} ${i18n.t(
        "general_labels.and"
      )} 5 ${i18n.t("general_labels.current_hp")}`,
    },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.aid"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `8 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_2.aid.description"),
  },

  {
    id: "alter-self",
    name: i18n.t("spells.level_2.alter_self.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_2.alter_self.description"),
    descriptionList: i18n.t("spells.level_2.alter_self.description_list"),
  },

  {
    id: "animal-messenger",
    name: i18n.t("spells.level_2.animal_messenger.name"),
    school: i18n.t("spells.schools.enchantment"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.animal_messenger"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `24 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_2.animal_messenger.description"),
  },

  {
    id: "arcane-lock",
    name: i18n.t("spells.level_2.arcane_lock.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.arcane_lock"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: i18n.t("spells.durations.until_dispelled"),
    description: i18n.t("spells.level_2.arcane_lock.description"),
  },

  {
    id: "arcanists-magic-aura",
    name: i18n.t("spells.level_2.arcanists_magic_aura.name"),
    school: i18n.t("spells.schools.illusion"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.arcanists_magic_aura"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: `24 ${i18n.t("spells.durations.hours")}`,
    description: i18n.t("spells.level_2.arcanists_magic_aura.description"),
    descriptionList: i18n.t(
      "spells.level_2.arcanists_magic_aura.description_list"
    ),
  },

  {
    id: "augury",
    name: i18n.t("spells.level_2.augury.name"),
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.augury"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: i18n.t("general_labels.self"),
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_2.augury.description"),
    descriptionList: i18n.t("spells.level_2.augury.description_list"),
  },

  {
    id: "barkskin",
    name: i18n.t("spells.level_2.barkskin.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.barkskin"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_2.barkskin.description"),
  },

  {
    id: "blindness-or-deafness",
    name: i18n.t("spells.level_2.blindness_or_deafness.name"),
    school: i18n.t("spells.schools.necromancy"),
    components: [i18n.t("spells.components.verbal")],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: `1 ${i18n.t("spells.durations.minute")}`,
    description: i18n.t("spells.level_2.blindness_or_deafness.description"),
  },

  {
    id: "blur",
    name: i18n.t("spells.level_2.blur.name"),
    school: i18n.t("spells.schools.illusion"),
    components: [i18n.t("spells.components.verbal")],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_2.blur.description"),
  },

  {
    id: "calm-emotions",
    name: i18n.t("spells.level_2.calm_emotions.name"),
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
    description: i18n.t("spells.level_2.calm_emotions.description"),
    descriptionList: i18n.t("spells.level_2.calm_emotions.description_list"),
  },

  {
    id: "continual-flame",
    name: i18n.t("spells.level_2.continual_flame.name"),
    school: i18n.t("spells.schools.evocation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.continual_flame"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: i18n.t("spells.durations.until_dispelled"),
    description: i18n.t("spells.level_2.continual_flame.description"),
  },

  {
    id: "darkness",
    name: i18n.t("spells.level_2.darkness.name"),
    school: i18n.t("spells.schools.evocation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.darkness_1"),
      i18n.t("spells.components.darkness_2"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_2.darkness.description"),
  },
];

export default level2;
