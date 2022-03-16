import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

// TODO:
// ! Updated attacks that use "stats.abbreviated" (Import from class/stats?)  Have it say something like: "stats.abbreviated" || importedValue
// ^^^ THIS WILL BE DONE ON THE FEATURES & TRAITS PAGE

const classes = [
  {
    id: "custom",
    name: "",
    bonuses: {},
  },

  {
    id: "barbarian",
    name: i18n.t("classes.barbarian"),
    icon: "BarbarianIcon",
    classFeatures: {
      hitDice: {
        description: `1d12 ${i18n.t("classes.labels.per_barbarian_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `12 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d12 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.constitution"), i18n.t("stats.strength")],
      armor: [
        i18n.t("proficiencies.light_armor"),
        i18n.t("proficiencies.medium_armor"),
        i18n.t("proficiencies.shields"),
      ],
      weapons: ["martial_weapons", "simple_weapons"],
      equipment: [
        { pack: "explorers_pack" },
        `4 ${i18n.t("proficiencies.javelins")}`,
      ],
      level1: {
        proficiencyBonus: 2,
      },
    },
    bonuses: {
      equipment: {
        choices: [
          {
            choices: [[i18n.t("proficiencies.greataxe")], ["martial_weapons"]],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [`2 ${i18n.t("proficiencies.handaxes")}`],
              ["simple_weapons"],
            ],
            amount: 1,
            selected: [],
          },
        ],
      },
      skills: {
        choices: [
          i18n.t("skills.animal_handling"),
          i18n.t("skills.athletics"),
          i18n.t("skills.intimidation"),
          i18n.t("skills.nature"),
          i18n.t("skills.perception"),
          i18n.t("skills.survival"),
        ],
        amount: 2,
        selected: [],
      },
    },
  },
];

export default classes;
