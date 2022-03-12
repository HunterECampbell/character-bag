import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level7 = [
  {
    id: "conjure-celestial",
    name: i18n.t("spells.level_7.conjure_celestial.name"),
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
    description: i18n.t("spells.level_7.conjure_celestial.description"),
  },
];

export default level7;
