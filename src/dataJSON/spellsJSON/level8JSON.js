import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

const level8 = [
  {
    id: "animal-shapes",
    name: i18n.t("spells.level_8.animal_shapes.name"),
    school: i18n.t("spells.schools.transmutation"),
    components: [
      i18n.t("spells.components.verbal"),
      i18n.t("spells.components.hand_movement"),
    ],
    castingTime: `1 ${i18n.t("general_labels.action")}`,
    range: `6 ${i18n.t("general_labels.squares")}`,
    duration: {
      description: `${i18n.t("spells.durations.concentration")} 24 ${i18n.t(
        "spells.durations.hours"
      )}`,
    },
    description: i18n.t("spells.level_8.animal_shapes.description"),
  },
];

export default level8;
