import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level6 = [
  {
    id: "blade-barrier",
    name: i18n.t("spells.level_6.blade_barrier.name"),
    school: i18n.t("spells.schools.evocation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `18 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 10 ${i18n.t(
        "spells.durations.minutes"
      )}`,
    },
    description: i18n.t("spells.level_6.blade_barrier.description"),
  },

  {
    id: "chain-lightning",
    name: i18n.t("spells.level_6.chain_lightning.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: `10d8 ${i18n.t("damage_types.lightning")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.chain_lightning_1"),
      i18n.t("spells.components.chain_lightning_2"),
      i18n.t("spells.components.chain_lightning_3"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `30 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_6.chain_lightning.description"),
  },

  {
    id: "circle-of-death",
    name: i18n.t("spells.level_6.circle_of_death.name"),
    school: i18n.t("spells.schools.necromancy"),
    damage: `8d6 ${i18n.t("damage_types.necrotic")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.circle_of_death"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `30 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_6.circle_of_death.description"),
  },

  {
    id: "conjure-fey",
    name: i18n.t("spells.level_6.conjure_fey.name"),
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
    description: i18n.t("spells.level_6.conjure_fey.description"),
  },

  {
    id: "contingency",
    name: i18n.t("spells.level_6.contingency.name"),
    school: i18n.t("spells.schools.evocation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.contingency"),
    ],
    castingTime: `10 ${i18n.t("spells.durations.minutes")}`,
    range: i18n.t("general_labels.self"),
    duration: `10 ${i18n.t("spells.durations.days")}`,
    description: i18n.t("spells.level_6.contingency.description"),
  },

  {
    id: "create-undead",
    name: i18n.t("spells.level_6.create_undead.name"),
    school: i18n.t("spells.schools.necromancy"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.create_undead"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: `2 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_6.create_undead.description"),
  },

  {
    id: "disintegrate",
    name: i18n.t("spells.level_6.disintegrate.name"),
    school: i18n.t("spells.schools.transmutation"),
    damage: `10d6 + 40 ${i18n.t("damage_types.force")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.disintegrate_1"),
      i18n.t("spells.components.disintegrate_2"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_6.disintegrate.description"),
  },

  {
    id: "eyebite",
    name: i18n.t("spells.level_6.eyebite.name"),
    school: i18n.t("spells.schools.necromancy"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_6.eyebite.description"),
    descriptionList: i18n.t("spells.level_6.eyebite.description_list"),
  },

  {
    id: "find-the-path",
    name: i18n.t("spells.level_6.find_the_path.name"),
    school: i18n.t("spells.schools.divination"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.find_the_path_1"),
      i18n.t("spells.components.find_the_path_2"),
    ],
    castingTime: `1 ${i18n.t("spells.durations.minute")}`,
    range: i18n.t("general_labels.self"),
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.day"
      )}`,
    },
    description: i18n.t("spells.level_6.find_the_path.description"),
  },

  {
    id: "flesh-to-stone",
    name: i18n.t("spells.level_6.flesh_to_stone.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.flesh_to_stone"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_6.flesh_to_stone.description"),
  },

  {
    id: "forbiddance",
    name: i18n.t("spells.level_6.forbiddance.name"),
    school: i18n.t("spells.schools.abjuration"),
    damage: { description: i18n.t("spells.general_descriptions.forbiddance") },
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.forbiddance_1"),
      i18n.t("spells.components.forbiddance_2"),
      i18n.t("spells.components.forbiddance_3"),
    ],
    castingTime: `10 ${i18n.t("spells.durations.minutes")}`,
    range: i18n.t("general_labels.touch"),
    duration: `1 ${i18n.t("spells.durations.day")}`,
    description: i18n.t("spells.level_6.forbiddance.description"),
  },

  {
    id: "freezing-sphere",
    name: i18n.t("spells.level_6.freezing_sphere.name"),
    school: i18n.t("spells.schools.evocation"),
    damage: `10d6 ${i18n.t("damage_types.cold")}`,
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.freezing_sphere"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `60 ${i18n.t("general_labels.squares")}`,
    duration: { description: i18n.t("spells.durations.instantaneous") },
    description: i18n.t("spells.level_6.freezing_sphere.description"),
  },

  {
    id: "globe-of-invulnerability",
    name: i18n.t("spells.level_6.globe_of_invulnerability.name"),
    school: i18n.t("spells.schools.abjuration"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
      i18n.t("spells.components.globe_of_invulnerability"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: {
      description: `${i18n.t("general_labels.self")} (2 ${i18n.t(
        "general_labels.square"
      )} ${i18n.t("general_labels.radius")})`,
    },
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 1 ${i18n.t(
        "spells.durations.minute"
      )}`,
    },
    description: i18n.t("spells.level_6.globe_of_invulnerability.description"),
  },
];

export default level6;
