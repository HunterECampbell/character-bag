import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level5 = [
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
];

export default level5;
