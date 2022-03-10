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
];

export default level5;
