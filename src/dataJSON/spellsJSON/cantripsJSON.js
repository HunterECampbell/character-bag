import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const cantrips = [
  {
    id: "acid-splash",
    name: i18n.t("spells.cantrips.acid_splash.name"),
    type: i18n.t("spells.types.conjuration"),
    damage: `1d6 ${i18n.t("damage_types.acid")}`,
    healing: null,
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `12 ${i18n.t("general_labels.squares")}`,
    duration: i18n.t("spells.durations.instant"),
    description: i18n.t("spells.cantrips.acid_splash.description"),
    levelUpDescription: i18n.t(
      "spells.cantrips.acid_splash.level_up_description"
    ),
  },
];

export default cantrips;
