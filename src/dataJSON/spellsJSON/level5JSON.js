import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level5 = [
  {
    id: "antilife-shell",
    name: i18n.t("spells.level_5.antilife_shell.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: {
      description: `${i18n.t("general_labels.self")} (2 ${i18n.t(
        "general_labels.square"
      )} ${i18n.t("general_labels.radius")})`,
    },
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_5.antilife_shell.description"),
  },

  {
    id: "arcane-hand",
    name: i18n.t("spells.level_5.arcane_hand.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: { description: i18n.t("spells.general_descriptions.arcane_hand") },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.arcane_hand_1"),
      i18n.t("spells.components.arcane_hand_2"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `24 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_5.arcane_hand.description"),
    descriptionList: i18n.t("spells.level_5.arcane_hand.description_list"),
    descriptionAfter: i18n.t("spells.level_5.arcane_hand.description_after"),
  },

  {
    id: "awaken",
    name: i18n.t("spells.level_5.awaken.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.awaken"),
    ],
    castingTime: `8 ${i18n.t("spells.durations.hours")}`,
    range: i18n.t("general_labels.touch"),
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_5.awaken.description"),
  },

  {
    id: "cloudkill",
    name: i18n.t("spells.level_5.cloudkill.name"),
    school: i18n.t("spells.schools.conjuration"),
    damage: `5d8 ${i18n.t("damage_types.poison")}`,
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
    description: i18n.t("spells.level_5.cloudkill.description"),
  },

  {
    id: "commune",
    name: i18n.t("spells.level_5.commune.name"),
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.commune_1"),
      i18n.t("spells.components.commune_2"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: i18n.t("general_labels.self"),
    duration: `1 ${i18n.t("spells.durations.minute")}`,
    description: i18n.t("spells.level_5.commune.description"),
  },

  {
    id: "commune-with-nature",
    name: i18n.t("spells.level_5.commune_with_nature.name"),
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: i18n.t("general_labels.self"),
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_5.commune_with_nature.description"),
    descriptionList: i18n.t(
      "spells.level_5.commune_with_nature.description_list"
    ),
    descriptionAfter: i18n.t(
      "spells.level_5.commune_with_nature.description_after"
    ),
  },

  {
    id: "cone-of-cold",
    name: i18n.t("spells.level_5.cone_of_cold.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: `8d8 ${i18n.t("damage_types.cold")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.cone_of_cold"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: {
      description: `${i18n.t("general_labels.self")} (12 ${i18n.t(
        "damage_types.cone"
      )})`,
    },
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_5.cone_of_cold.description"),
  },

  {
    id: "conjure-elemental",
    name: i18n.t("spells.level_5.conjure_elemental.name"),
    school: i18n.t("spells.schools.conjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.conjure_elemental"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.hour"
      )}`,
    },
    description: i18n.t("spells.level_5.conjure_elemental.description"),
  },

  {
    id: "contact-other-plane",
    name: i18n.t("spells.level_5.contact_other_plane.name"),
    school: i18n.t("spells.schools.divination"),
    components: [i18n.t("spells.components.verbal")],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: i18n.t("general_labels.self"),
    duration: `1 ${i18n.t("spells.durations.minute")}`,
    description: i18n.t("spells.level_5.contact_other_plane.description"),
  },

  {
    id: "contagion",
    name: i18n.t("spells.level_5.contagion.name"),
    school: i18n.t("spells.schools.necromancy"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.touch"),
    duration: `7 ${i18n.t("spells.durations.days")}`,
    description: i18n.t("spells.level_5.contagion.description"),
    descriptionList: i18n.t("spells.level_5.contagion.description_list"),
  },

  {
    id: "creation",
    name: i18n.t("spells.level_5.creation.name"),
    school: i18n.t("spells.schools.illusion"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.creation"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.general_descriptions.creation") },
    description: i18n.t("spells.level_5.creation.description"),
    descriptionList: i18n.t("spells.level_5.creation.description_list"),
  },
];

export default level5;
