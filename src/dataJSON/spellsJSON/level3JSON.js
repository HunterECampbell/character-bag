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
];

export default level3;
