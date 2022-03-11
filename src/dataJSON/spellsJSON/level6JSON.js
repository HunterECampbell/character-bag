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
];

export default level6;
