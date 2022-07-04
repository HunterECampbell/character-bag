import i18n from "@/i18n";

i18n.silentTranslationWarn = true;

// TODO:
// ! Updated attacks that use "stats.abbreviated" (Import from class/stats?)  Have it say something like: "stats.abbreviated" || importedValue
// ! Remember to use doubleProficiencies
// ! Remember to use inheritedSpells (Druid will be a little different, so account for that)
// ! Filter Wizard Arcane Traditions based on their selection
// ^^^ THIS WILL BE DONE ON THE FEATURES & TRAITS PAGE
// ! Check level up bonuses for separate spell selections (i.e. level6Spells: {} (up to level9Spells))
// ! Filter Wizard Arcane Traditions based on their selection
// ^^^ THIS WILL BE DONE ON THE LEVEL UP MODAL

const classes = [
  // {
  //   id: "custom",
  //   name: "",
  //   classFeatures: {
  //     levels: {
  //       level1: {
  //         proficiencyBonus: 2,
  //       },
  //       level2: {
  //         proficiencyBonus: 2,
  //       },
  //       level3: {
  //         proficiencyBonus: 2,
  //       },
  //       level4: {
  //         proficiencyBonus: 2,
  //         features: [
  //           {
  //             name: i18n.t(
  //               "character_creation.classes.ability_score_improvement.name_1"
  //             ),
  //             abilityScore: 2,
  //           },
  //         ],
  //       },
  //       level5: {
  //         proficiencyBonus: 3,
  //       },
  //       level6: {
  //         proficiencyBonus: 3,
  //       },
  //       level7: {
  //         proficiencyBonus: 3,
  //       },
  //       level8: {
  //         proficiencyBonus: 3,
  //         features: [
  //           {
  //             name: i18n.t(
  //               "character_creation.classes.ability_score_improvement.name_2"
  //             ),
  //             abilityScore: 2,
  //           },
  //         ],
  //       },
  //       level9: {
  //         proficiencyBonus: 4,
  //       },
  //       level10: {
  //         proficiencyBonus: 4,
  //       },
  //       level11: {
  //         proficiencyBonus: 4,
  //       },
  //       level12: {
  //         proficiencyBonus: 4,
  //         features: [
  //           {
  //             name: i18n.t(
  //               "character_creation.classes.ability_score_improvement.name_3"
  //             ),
  //             abilityScore: 2,
  //           },
  //         ],
  //       },
  //       level13: {
  //         proficiencyBonus: 5,
  //       },
  //       level14: {
  //         proficiencyBonus: 5,
  //       },
  //       level15: {
  //         proficiencyBonus: 5,
  //       },
  //       level16: {
  //         proficiencyBonus: 5,
  //         features: [
  //           {
  //             name: i18n.t(
  //               "character_creation.classes.ability_score_improvement.name_4"
  //             ),
  //             abilityScore: 2,
  //           },
  //         ],
  //       },
  //       level17: {
  //         proficiencyBonus: 6,
  //       },
  //       level18: {
  //         proficiencyBonus: 6,
  //       },
  //       level19: {
  //         proficiencyBonus: 6,
  //         features: [
  //           {
  //             name: i18n.t(
  //               "character_creation.classes.ability_score_improvement.name_5"
  //             ),
  //             abilityScore: 2,
  //           },
  //         ],
  //       },
  //       level20: {
  //         proficiencyBonus: 6,
  //       },
  //     },
  //   },
  //   bonuses: {
  //     hitPoints: {
  //       choices: [4, 6, 8, 10, 12],
  //       amount: 1,
  //       selected: [],
  //     },
  //     stats: {
  //       choices: ["all"],
  //       amount: 2,
  //       selected: [],
  //     },
  //     skills: {
  //       choices: ["all"],
  //       amount: 3,
  //       selected: [],
  //     },
  //     armors: {
  //       choices: [
  //         i18n.t("proficiencies.light_armor"),
  //         i18n.t("proficiencies.medium_armor"),
  //         i18n.t("proficiencies.heavy_armor"),
  //         i18n.t("proficiencies.shields"),
  //       ],
  //       amount: 2,
  //       selected: [],
  //     },
  //     weapons: {
  //       choices: [
  //         i18n.t("general_labels.martial_melee_weapons"),
  //         i18n.t("general_labels.martial_ranged_weapons"),
  //         i18n.t("general_labels.simple_melee_weapons"),
  //         i18n.t("general_labels.simple_ranged_weapons"),
  //       ],
  //       amount: 2,
  //       selected: [],
  //     },
  //     spellModifiers: {
  //       choices: ["all"],
  //       amount: 1,
  //       selected: [],
  //     },
  //     equipment: {
  //       choices: [
  //         {
  //           choices: [["simple_weapons", "martial_weapons"]],
  //           amount: 2,
  //           selected: [],
  //         },
  //         {
  //           choices: [["all_armors"]],
  //           amount: 1,
  //           selected: [],
  //         },
  //         {
  //           choices: [
  //             [
  //               i18n.t("character_creation.classes.warlock.arcane_focus"),
  //               i18n.t("character_creation.classes.warlock.component_pouch"),
  //               "musical_instruments",
  //             ],
  //           ],
  //           amount: 2,
  //           selected: [],
  //         },
  //         {
  //           choices: [
  //             [
  //               { pack: "burglars_pack" },
  //               { pack: "diplomats_pack" },
  //               { pack: "dungeoneers_pack" },
  //               { pack: "entertainers_pack" },
  //               { pack: "explorers_pack" },
  //               { pack: "priests_pack" },
  //               { pack: "scholars_pack" },
  //             ],
  //           ],
  //           amount: 1,
  //           selected: [],
  //         },
  //       ],
  //     },
  //     cantrips: {
  //       amount: 2,
  //       selected: [],
  //     },
  //     level1Spells: {
  //       amount: 2,
  //       selected: [],
  //     },
  //   },
  // },

  {
    id: "barbarian",
    name: i18n.t("classes.barbarian"),
    icon: "BarbarianIcon",
    description: i18n.t("character_creation.classes.barbarian.description"),
    classFeatures: {
      hitDice: {
        description: `1d12 ${i18n.t("general_labels.per_level")}`,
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
      levels: {
        level1: {
          proficiencyBonus: 2,
          rages: 2,
          rageDamage: 2,
          features: [
            {
              name: i18n.t("character_creation.classes.barbarian.rage.name"),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              advantages: [i18n.t("stats.strength")],
              resistances: [
                i18n.t("damage_types.bludgeoning"),
                i18n.t("damage_types.piercing"),
                i18n.t("damage_types.slashing"),
              ],
              duration: {
                description: `1 ${i18n.t("durations.minute")} (10 ${i18n.t(
                  "durations.turns"
                )})`,
              },
              description: i18n.t(
                "character_creation.classes.barbarian.rage.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.barbarian.rage.description_list"
              ),
              descriptionAfter: i18n.t(
                "character_creation.classes.barbarian.rage.description_after"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.barbarian.unarmored_defense.name"
              ),
              armorClass: {
                description: i18n.t(
                  "character_creation.classes.barbarian.unarmored_defense.armor_class"
                ),
              },
              description: i18n.t(
                "character_creation.classes.barbarian.unarmored_defense.description"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          rages: 2,
          rageDamage: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.reckless_attack.name"
              ),
              advantages: [
                `${i18n.t("stats.strength")} ${i18n.t(
                  "general_labels.weapon_attacks"
                )}`,
              ],
              disadvantages: [
                `${i18n.t("general_labels.weapon_attacks")} ${i18n.t(
                  "general_labels.against_you"
                )}`,
              ],
              description: i18n.t(
                "character_creation.classes.barbarian.reckless_attack.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.barbarian.danger_sense.name"
              ),
              advantages: [
                `${i18n.t("stats.dexterity")} - ${i18n.t(
                  "general_labels.effects_you_can_see"
                )}`,
              ],
              description: i18n.t(
                "character_creation.classes.barbarian.danger_sense.description"
              ),
            },
          ],
        },
        level3: {
          proficiencyBonus: 2,
          rages: 3,
          rageDamage: 2,
          features: [
            {
              name: i18n.t("character_creation.classes.barbarian.frenzy.name"),
              bonuses: [
                i18n.t("character_creation.classes.barbarian.frenzy.advantage"),
              ],
              penalties: [`+1 ${i18n.t("general_labels.exhaustion_level")}`],
              description: i18n.t(
                "character_creation.classes.barbarian.frenzy.description"
              ),
            },
          ],
        },
        level4: {
          proficiencyBonus: 2,
          rages: 3,
          rageDamage: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
        },
        level5: {
          proficiencyBonus: 3,
          rages: 3,
          rageDamage: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.extra_attack.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.extra_attack.bonus"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.barbarian.fast_movement.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.fast_movement.bonus"
                ),
              ],
            },
          ],
        },
        level6: {
          proficiencyBonus: 3,
          rages: 4,
          rageDamage: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.mindless_rage.name"
              ),
              immunities: [
                i18n.t(
                  "character_creation.classes.barbarian.mindless_rage.immunity"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.barbarian.mindless_rage.description"
              ),
            },
          ],
        },
        level7: {
          proficiencyBonus: 3,
          rages: 4,
          rageDamage: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.feral_instinct.name"
              ),
              advantages: [i18n.t("general_labels.initiative")],
              description: i18n.t(
                "character_creation.classes.barbarian.feral_instinct.description"
              ),
            },
          ],
        },
        level8: {
          proficiencyBonus: 3,
          rages: 4,
          rageDamage: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
        },
        level9: {
          proficiencyBonus: 4,
          rages: 4,
          rageDamage: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.brutal_critical.name_1"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.brutal_critical.bonus_1"
                ),
              ],
            },
          ],
        },
        level10: {
          proficiencyBonus: 4,
          rages: 4,
          rageDamage: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.intimidating_presence.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.intimidating_presence.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.barbarian.intimidating_presence.description"
              ),
            },
          ],
        },
        level11: {
          proficiencyBonus: 4,
          rages: 4,
          rageDamage: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.relentless_rage.name"
              ),
              description: i18n.t(
                "character_creation.classes.barbarian.relentless_rage.description"
              ),
            },
          ],
        },
        level12: {
          proficiencyBonus: 4,
          rages: 5,
          rageDamage: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          rages: 5,
          rageDamage: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.brutal_critical.name_2"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.brutal_critical.bonus_2"
                ),
              ],
            },
          ],
        },
        level14: {
          proficiencyBonus: 5,
          rages: 5,
          rageDamage: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.retaliation.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.reaction")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.retaliation.bonus"
                ),
              ],
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          rages: 5,
          rageDamage: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.persistent_rage.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.persistent_rage.bonus"
                ),
              ],
            },
          ],
        },
        level16: {
          proficiencyBonus: 5,
          rages: 5,
          rageDamage: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          rages: 6,
          rageDamage: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.brutal_critical.name_3"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.brutal_critical.bonus_3"
                ),
              ],
            },
          ],
        },
        level18: {
          proficiencyBonus: 6,
          rages: 6,
          rageDamage: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.indomitable_might.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.indomitable_might.bonus"
                ),
              ],
            },
          ],
        },
        level19: {
          proficiencyBonus: 6,
          rages: 6,
          rageDamage: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
        },
        level20: {
          proficiencyBonus: 6,
          rages: i18n.t("general_labels.unlimited"),
          rageDamage: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.barbarian.primal_champion.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.barbarian.primal_champion.bonus_1"
                ),
                i18n.t(
                  "character_creation.classes.barbarian.primal_champion.bonus_2"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.barbarian.primal_champion.description"
              ),
            },
          ],
        },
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

  {
    id: "bard",
    name: i18n.t("classes.bard"),
    icon: "BardIcon",
    description: i18n.t("character_creation.classes.bard.description"),
    classFeatures: {
      hitDice: {
        description: `1d8 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `8 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d8 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.charisma"), i18n.t("stats.dexterity")],
      armor: [i18n.t("proficiencies.light_armor")],
      weapons: [
        "simple_weapons",
        i18n.t("proficiencies.hand_crossbow"),
        i18n.t("proficiencies.longsword"),
        i18n.t("proficiencies.rapier"),
        i18n.t("proficiencies.shortsword"),
      ],
      equipment: [
        i18n.t("armors.leather"),
        `${i18n.t("general_labels.a")} ${i18n.t("proficiencies.dagger")}`,
      ],
      spellcastingAbility: i18n.t("stats.charisma"),
      spellSaveDC: i18n.t("character_creation.classes.bard.spell_save_dc"),
      spellAttackModifier: i18n.t(
        "character_creation.classes.bard.spell_attack_modifier"
      ),
      availableSpells: {
        cantrips: [
          "dancing-lights",
          "light",
          "mage-hand",
          "mending",
          "message",
          "minor-illusion",
          "prestidigitation",
          "true-strike",
        ],
        level1Spells: [
          "bane",
          "charm-person",
          "comprehend-languages",
          "cure-wounds",
          "detect-magic",
          "disguise-self",
          "faerie-fire",
          "feather-fall",
          "healing-word",
          "heroism",
          "hideous-laughter",
          "identify",
          "illusory-script",
          "longstrider",
          "silent-image",
          "sleep",
          "speak-with-animals",
          "thunderwave",
          "unseen-servant",
        ],
        level2Spells: [
          "animal-messenger",
          "calm-emotions",
          "detect-thoughts",
          "enhance-ability",
          "enthrall",
          "heat-metal",
          "hold-person",
          "invisibility",
          "knock",
          "lesser-restoration",
          "locate-animals-or-plants",
          "locate-object",
          "magic-mouth",
          "see-invisibility",
          "shatter",
          "silence",
          "suggestion",
          "zone-of-truth",
        ],
        level3Spells: [
          "bestow-curse",
          "clairvoyance",
          "dispel-magic",
          "fear",
          "glyph-of-warding",
          "hypnotic-pattern",
          "major-image",
          "nondetection",
          "plant-growth",
          "sending",
          "speak-with-dead",
          "speak-with-plants",
          "stinking-cloud",
          "tiny-hut",
          "tongues",
        ],
        level4Spells: [
          "confusion",
          "dimension-door",
          "freedom-of-movement",
          "greater-invisibility",
          "hallucinatory-terrain",
          "locate-creature",
          "polymorph",
        ],
        level5Spells: [
          "awaken",
          "dominate-person",
          "dream",
          "geas",
          "greater-restoration",
          "hold-monster",
          "legend-lore",
          "mass-cure-wounds",
          "mislead",
          "modify-memory",
          "planar-binding",
          "raise-dead",
          "scrying",
          "seeming",
          "teleportation-circle",
        ],
        level6Spells: [
          "eyebite",
          "find-the-path",
          "guards-and-wards",
          "mass-suggestion",
          "programmed-illusion",
          "true-seeing",
        ],
        level7Spells: [
          "etherealness",
          "forcecage",
          "magnificent-mansion",
          "project-image",
          "regenerate",
          "resurrection",
          "symbol",
          "teleport",
        ],
        level8Spells: [
          "dominate-monster",
          "feeblemind",
          "glibness",
          "mind-blank",
          "power-word-stun",
        ],
        level9Spells: ["foresight", "power-word-kill", "true-polymorph"],
      },
      levels: {
        level1: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 2,
          },
          features: [
            {
              name: i18n.t("character_creation.classes.bard.spellcasting.name"),
              description: i18n.t(
                "character_creation.classes.bard.spellcasting.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.bard.spellcasting.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.bard.bardic_inspiration.name_1"
              ),
              range: `12 ${i18n.t("general_labels.squares")}`,
              duration: `10 ${i18n.t("durations.minutes")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.bard.bardic_inspiration.bonus_1"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.bard.bardic_inspiration.description"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.jack_of_all_trades.name"
              ),
              description: i18n.t(
                "character_creation.classes.bard.jack_of_all_trades.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.bard.song_of_rest.name_1"
              ),
              bonuses: [
                i18n.t("character_creation.classes.bard.song_of_rest.bonus_1"),
              ],
              description: i18n.t(
                "character_creation.classes.bard.song_of_rest.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1"],
              amount: 1,
              selected: [],
            },
          },
        },
        level3: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 4,
            level2: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.college_of_lore.name"
              ),
              description: i18n.t(
                "character_creation.classes.bard.college_of_lore.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.bard.cutting_words.name"
              ),
              range: `12 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t("character_creation.classes.bard.cutting_words.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.bard.cutting_words.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2"],
              amount: 1,
              selected: [],
            },
            proficiencies: {
              choices: ["skills"],
              amount: 3,
              selected: [],
            },
            doubleProficiencies: {
              choices: ["skills"],
              amount: 2,
              selected: [],
            },
          },
        },
        level4: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 4,
            level2: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
            spells: {
              choices: ["level1", "level2"],
              amount: 1,
              selected: [],
            },
          },
        },
        level5: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.bardic_inspiration.name_2"
              ),
              range: `12 ${i18n.t("general_labels.squares")}`,
              duration: `10 ${i18n.t("durations.minutes")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.bard.bardic_inspiration.bonus_2"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.bard.font_of_inspiration.name"
              ),
              description: i18n.t(
                "character_creation.classes.bard.font_of_inspiration.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3"],
              amount: 1,
              selected: [],
            },
          },
        },
        level6: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
          },
          features: [
            {
              name: i18n.t("character_creation.classes.bard.countercharm.name"),
              range: `6 ${i18n.t("general_labels.squares")}`,
              duration: i18n.t("durations.end_of_next_turn"),
              advantages: [
                i18n.t("effects.charmed"),
                i18n.t("effects.frightened"),
              ],
              description: i18n.t(
                "character_creation.classes.bard.countercharm.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["all", "level1", "level2", "level3"],
              amount: 3,
              selected: [],
            },
          },
        },
        level7: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 1,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 1,
              selected: [],
            },
          },
        },
        level8: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 1,
              selected: [],
            },
          },
        },
        level9: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.song_of_rest.name_2"
              ),
              bonuses: [
                i18n.t("character_creation.classes.bard.song_of_rest.bonus_2"),
              ],
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
          },
        },
        level10: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.bardic_inspiration.name_3"
              ),
              range: `12 ${i18n.t("general_labels.squares")}`,
              duration: `10 ${i18n.t("durations.minutes")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.bard.bardic_inspiration.bonus_3"
                ),
              ],
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
            spells: {
              choices: [
                "all",
                "cantrips",
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
              ],
              amount: 4,
              selected: [],
            },
            doubleProficiencies: {
              choices: ["skills"],
              amount: 2,
              selected: [],
            },
          },
        },
        level11: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
              ],
              amount: 1,
              selected: [],
            },
          },
        },
        level12: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.song_of_rest.name_3"
              ),
              bonuses: [
                i18n.t("character_creation.classes.bard.song_of_rest.bonus_3"),
              ],
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
              ],
              amount: 1,
              selected: [],
            },
          },
        },
        level14: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.song_of_rest.name_3"
              ),
              bonuses: [
                i18n.t("character_creation.classes.bard.song_of_rest.bonus_3"),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.bard.peerless_skill.name"
              ),
              description: i18n.t(
                "character_creation.classes.bard.peerless_skill.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "all",
                "cantrips",
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
              ],
              amount: 4,
              selected: [],
            },
          },
        },
        level15: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.bardic_inspiration.name_4"
              ),
              range: `12 ${i18n.t("general_labels.squares")}`,
              duration: `10 ${i18n.t("durations.minutes")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.bard.bardic_inspiration.bonus_4"
                ),
              ],
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
              ],
              amount: 1,
              selected: [],
            },
          },
        },
        level16: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.song_of_rest.name_4"
              ),
              bonuses: [
                i18n.t("character_creation.classes.bard.song_of_rest.bonus_4"),
              ],
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
                "level9",
              ],
              amount: 1,
              selected: [],
            },
          },
        },
        level18: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          bonuses: {
            spells: {
              choices: [
                "all",
                "cantrips",
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
                "level9",
              ],
              amount: 4,
              selected: [],
            },
          },
        },
        level19: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
        },
        level20: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 2,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.bard.superior_inspiration.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.bard.superior_inspiration.bonus"
                ),
              ],
            },
          ],
        },
      },
    },
    bonuses: {
      equipment: {
        choices: [
          {
            choices: [
              [i18n.t("proficiencies.longsword")],
              [i18n.t("proficiencies.rapier")],
              ["simple_weapons"],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [{ pack: "diplomats_pack" }, { pack: "entertainers_pack" }],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [i18n.t("musical_instruments.lute")],
              ["musical_instruments"],
            ],
            amount: 1,
            selected: [],
          },
        ],
      },
      skills: {
        choices: ["all"],
        amount: 3,
        selected: [],
      },
      proficiencies: {
        choices: ["musical_instruments"],
        amount: 3,
        selected: [],
      },
      cantrips: {
        amount: 2,
        selected: [],
      },
      level1Spells: {
        amount: 4,
        selected: [],
      },
    },
  },

  {
    id: "cleric",
    name: i18n.t("classes.cleric"),
    icon: "ClericIcon",
    description: i18n.t("character_creation.classes.cleric.description"),
    classFeatures: {
      hitDice: {
        description: `1d8 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `8 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d8 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.charisma"), i18n.t("stats.wisdom")],
      armor: [
        i18n.t("proficiencies.light_armor"),
        i18n.t("proficiencies.medium_armor"),
        i18n.t("proficiencies.heavy_armor"),
        i18n.t("proficiencies.shields"),
      ],
      weapons: ["simple_weapons"],
      equipment: [
        i18n.t("armors.shield"),
        i18n.t("character_creation.classes.cleric.holy_symbol"),
      ],
      spellcastingAbility: i18n.t("stats.wisdom"),
      spellSaveDC: i18n.t("character_creation.classes.cleric.spell_save_dc"),
      spellAttackModifier: i18n.t(
        "character_creation.classes.cleric.spell_attack_modifier"
      ),
      availableSpells: {
        cantrips: [
          "guidance",
          "light",
          "mending",
          "resistance",
          "sacred-flame",
          "thaumaturgy",
        ],
        level1Spells: [
          "bane",
          "command",
          "create-or-destroy-water",
          "detect-evil-and-good",
          "detect-magic",
          "detect-poison-and-disease",
          "guiding-bolt",
          "healing-word",
          "inflict-wounds",
          "protection-from-evil-and-good",
          "purify-food-and-drink",
          "sanctuary",
          "shield-of-faith",
        ],
        level2Spells: [
          "aid",
          "augury",
          "blindness-or-deafness",
          "calm-emotions",
          "continual-flame",
          "enhance-ability",
          "find-traps",
          "gentle-repose",
          "hold-person",
          "locate-object",
          "prayer-of-healing",
          "protection-from-poison",
          "silence",
          "warding-bond",
          "zone-of-truth",
        ],
        level3Spells: [
          "animate-dead",
          "clairvoyance",
          "create-food-or-water",
          "daylight",
          "dispel-magic",
          "glyph-of-warding",
          "magic-circle",
          "mass-healing-word",
          "meld-into-stone",
          "protection-from-energy",
          "remove-curse",
          "sending",
          "speak-with-dead",
          "spirit-guardians",
          "tongues",
          "water-walk",
        ],
        level4Spells: [
          "banishment",
          "control-water",
          "divination",
          "freedom-of-movement",
          "locate-creature",
          "stone-shape",
        ],
        level5Spells: [
          "dispel-evil-and-good",
          "flame-strike",
          "geas",
          "greater-restoration",
          "hallow",
          "insect-plague",
          "legend-lore",
          "planar-binding",
          "scrying",
        ],
        level6Spells: [
          "blade-barrier",
          "create-undead",
          "find-the-path",
          "forbiddance",
          "harm",
          "heal",
          "heroes-feast",
          "planar-ally",
          "true-seeing",
          "word-of-recall",
        ],
        level7Spells: [
          "conjure-celestial",
          "divine-word",
          "etherealness",
          "fire-storm",
          "planar-shift",
          "regenerate",
        ],
        level8Spells: [
          "antimagic-field",
          "control-weather",
          "earthquake",
          "holy-aura",
        ],
        level9Spells: [
          "astral-projection",
          "gate",
          "mass-heal",
          "true-resurrection",
        ],
      },
      levels: {
        level1: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.spellcasting.name"
              ),
              description: i18n.t(
                "character_creation.classes.cleric.spellcasting.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.cleric.spellcasting.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.cleric.disciple_of_life.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.cleric.disciple_of_life.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.cleric.disciple_of_life.description"
              ),
            },
          ],
          inheritedSpells: {
            level1Spells: ["bless", "cure-wounds"],
          },
        },
        level2: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.channel_divinity.name_1"
              ),
              uses: i18n.t(
                "character_creation.classes.cleric.channel_divinity.uses_1"
              ),
              description: i18n.t(
                "character_creation.classes.cleric.channel_divinity.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.cleric.turn_undead.name"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              description: i18n.t(
                "character_creation.classes.cleric.turn_undead.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.cleric.preserve_life.name"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t("character_creation.classes.cleric.preserve_life.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.cleric.preserve_life.description"
              ),
            },
          ],
        },
        level3: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 4,
            level2: 2,
          },
          inheritedSpells: {
            level2Spells: ["lesser-restoration", "spiritual-weapon"],
          },
        },
        level4: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 4,
            level2: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
          },
        },
        level5: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.destroy_undead.name_1"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.cleric.destroy_undead.bonus_1"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.cleric.destroy_undead.description"
              ),
            },
          ],
          inheritedSpells: {
            level3Spells: ["beacon-of-hope", "revivify"],
          },
        },
        level6: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.channel_divinity.name_2"
              ),
              uses: i18n.t(
                "character_creation.classes.cleric.channel_divinity.uses_2"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.cleric.blessed_healer.name"
              ),
              bonus: i18n.t(
                "character_creation.classes.cleric.blessed_healer.bonus"
              ),
              description: i18n.t(
                "character_creation.classes.cleric.blessed_healer.description"
              ),
            },
          ],
        },
        level7: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 1,
          },
          inheritedSpells: {
            level4Spells: ["death-ward", "guardian-of-faith"],
          },
        },
        level8: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
            {
              name: i18n.t(
                "character_creation.classes.cleric.destroy_undead.name_2"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.cleric.destroy_undead.bonus_2"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.cleric.divine_strike.name"
              ),
              bonuses: [
                i18n.t("character_creation.classes.cleric.divine_strike.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.cleric.divine_strike.description"
              ),
            },
          ],
        },
        level9: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 1,
          },
          inheritedSpells: {
            level5Spells: ["mass-cure-wounds", "raise-dead"],
          },
        },
        level10: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.divine_intervention.name_1"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.cleric.divine_intervention.bonus_1"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.cleric.divine_intervention.description"
              ),
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
          },
        },
        level11: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.destroy_undead.name_3"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.cleric.destroy_undead.bonus_3"
                ),
              ],
            },
          ],
        },
        level12: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
        },
        level14: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.destroy_undead.name_4"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.cleric.destroy_undead.bonus_4"
                ),
              ],
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
        },
        level16: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.destroy_undead.name_5"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.cleric.destroy_undead.bonus_5"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.cleric.supreme_healing.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.cleric.supreme_healing.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.cleric.supreme_healing.description"
              ),
            },
          ],
        },
        level18: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.channel_divinity.name_3"
              ),
              uses: i18n.t(
                "character_creation.classes.cleric.channel_divinity.uses_3"
              ),
            },
          ],
        },
        level19: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
        },
        level20: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 2,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.cleric.divine_intervention.name_2"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.cleric.divine_intervention.bonus_2"
                ),
              ],
            },
          ],
        },
      },
    },
    bonuses: {
      skills: {
        choices: [
          i18n.t("skills.history"),
          i18n.t("skills.insight"),
          i18n.t("skills.medicine"),
          i18n.t("skills.persuasion"),
          i18n.t("skills.religion"),
        ],
        amount: 2,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [
              [i18n.t("proficiencies.mace"), i18n.t("proficiencies.warhammer")],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [
                i18n.t("armors.scale_mail"),
                i18n.t("armors.leather"),
                i18n.t("armors.chain_mail"),
              ],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [
                i18n.t(
                  "character_creation.classes.cleric.light_crossbow_with_20_bolts"
                ),
              ],
              ["simple_weapons"],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [[{ pack: "priests_pack" }, { pack: "explorers_pack" }]],
            amount: 1,
            selected: [],
          },
        ],
      },
      cantrips: {
        amount: 3,
        selected: [],
      },
    },
  },

  {
    id: "druid",
    name: i18n.t("classes.druid"),
    icon: "DruidIcon",
    description: i18n.t("character_creation.classes.druid.description"),
    classFeatures: {
      hitDice: {
        description: `1d8 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `8 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d8 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.intelligence"), i18n.t("stats.wisdom")],
      armor: [
        i18n.t("proficiencies.nonmetal_light_armor"),
        i18n.t("proficiencies.nonmetal_medium_armor"),
        i18n.t("proficiencies.nonmetal_shields"),
      ],
      weapons: [
        i18n.t("proficiencies.clubs"),
        i18n.t("proficiencies.daggers"),
        i18n.t("proficiencies.darts"),
        i18n.t("proficiencies.javelins"),
        i18n.t("proficiencies.maces"),
        i18n.t("proficiencies.quarterstaffs"),
        i18n.t("proficiencies.scimitars"),
        i18n.t("proficiencies.sickles"),
        i18n.t("proficiencies.slings"),
        i18n.t("proficiencies.spears"),
      ],
      tools: [i18n.t("tool_kits.herbalism_set")],
      equipment: [
        { pack: "explorers_pack" },
        i18n.t("armors.leather"),
        i18n.t("character_creation.classes.druid.druidic_focus"),
      ],
      languages: [i18n.t("languages.druidic")],
      spellcastingAbility: i18n.t("stats.wisdom"),
      spellSaveDC: i18n.t("character_creation.classes.cleric.spell_save_dc"),
      spellAttackModifier: i18n.t(
        "character_creation.classes.cleric.spell_attack_modifier"
      ),
      availableSpells: {
        cantrips: [
          "guidance",
          "mending",
          "produce-flame",
          "resistance",
          "shillelagh",
        ],
        level1Spells: [
          "charm-person",
          "create-or-destroy-water",
          "cure-wounds",
          "detect-magic",
          "detect-poison-and-disease",
          "entangle",
          "faerie-fire",
          "fog-cloud",
          "healing-word",
          "jump",
          "longstrider",
          "purify-food-and-drink",
          "speak-with-animals",
          "thunderwave",
        ],
        level2Spells: [
          "animal-messenger",
          "barkskin",
          "darkvision",
          "enhance-ability",
          "find-traps",
          "flame-blade",
          "flaming-sphere",
          "gust-of-wind",
          "heat-metal",
          "hold-person",
          "lesser-restoration",
          "locate-animals-or-plants",
          "locate-object",
          "moonbeam",
          "pass-without-trace",
          "protection-from-poison",
          "spike-growth",
        ],
        level3Spells: [
          "call-lightning",
          "conjure-animals",
          "daylight",
          "dispel-magic",
          "meld-into-stone",
          "plant-growth",
          "protection-from-energy",
          "sleet-storm",
          "speak-with-plants",
          "water-breathing",
          "water-walk",
          "wind-wall",
        ],
        level4Spells: [
          "blight",
          "confusion",
          "conjure-minor-elementals",
          "conjure-woodland-beings",
          "control-water",
          "dominate-beast",
          "freedom-of-movement",
          "giant-insect",
          "hallucinatory-terrain",
          "ice-storm",
          "locate-creature",
          "polymorph",
          "stone-shape",
          "stoneskin",
          "wall-of-fire",
        ],
        level5Spells: [
          "antilife-shell",
          "awaken",
          "commune-with-nature",
          "conjure-elemental",
          "contagion",
          "geas",
          "greater-restoration",
          "insect-plague",
          "mass-cure-wounds",
          "planar-binding",
          "reincarnate",
          "scrying",
          "tree-stride",
          "wall-of-stone",
        ],
        level6Spells: [
          "conjure-fey",
          "find-the-path",
          "heal",
          "heroes-feast",
          "move-earth",
          "sunbeam",
          "transport-via-plants",
          "wall-of-thorns",
          "wind-walk",
        ],
        level7Spells: [
          "fire-storm",
          "plane-shift",
          "regenerate",
          "reverse-gravity",
        ],
        level8Spells: [
          "animal-shapes",
          "antipathy-or-sympathy",
          "control-weather",
          "earthquake",
          "feeblemind",
          "sunburst",
        ],
        level9Spells: [
          "foresight",
          "shapechange",
          "storm-of-vengeance",
          "true-resurrection",
        ],
      },
      levels: {
        level1: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 2,
          },
          features: [
            {
              name: i18n.t("character_creation.classes.druid.druidic.name"),
              description: i18n.t(
                "character_creation.classes.druid.druidic.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.druid.spellcasting.name"
              ),
              description: i18n.t(
                "character_creation.classes.druid.spellcasting.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.druid.spellcasting.description_list"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.druid.wild_shape.name_1"
              ),
              bonuses: [
                i18n.t("character_creation.classes.druid.wild_shape.bonus_1"),
              ],
              uses: i18n.t("character_creation.classes.druid.wild_shape.uses"),
              description: i18n.t(
                "character_creation.classes.druid.wild_shape.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.druid.wild_shape.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.druid.natural_recovery.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.druid.natural_recovery.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.druid.natural_recovery.description"
              ),
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
          },
        },
        level3: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 4,
            level2: 2,
          },
          inheritedSpells: {
            level1Spells: {
              arctic: ["hold-person", "spike-growth"],
              coastal: ["mirror-image", "misty-step"],
              desert: ["blur", "silence"],
              forest: ["barkskin", "spider-climb"],
              grassland: ["invisibility", "pass-without-trace"],
              mountain: ["spider-climb", "spike-growth"],
              swamp: ["acid-arrow", "darkness"],
            },
          },
        },
        level4: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 4,
            level2: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.druid.wild_shape.name_2"
              ),
              bonuses: [
                i18n.t("character_creation.classes.druid.wild_shape.bonus_2"),
              ],
              uses: i18n.t("character_creation.classes.druid.wild_shape.uses"),
            },
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
          },
        },
        level5: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 2,
          },
          inheritedSpells: {
            level1Spells: {
              arctic: ["steel-storm", "slow"],
              coastal: ["water-breathing", "water-walk"],
              desert: ["create-food-and-water", "protection-from-energy"],
              forest: ["call-lightning", "plant-growth"],
              grassland: ["daylight", "haste"],
              mountain: ["lightning-bolt", "meld-into-stone"],
              swamp: ["water-walk", "stinking-cloud"],
            },
          },
        },
        level6: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.druid.lands_stride.name"
              ),
              advantages: [
                i18n.t(
                  "character_creation.classes.druid.lands_stride.advantage"
                ),
              ],
              bonuses: [
                i18n.t("character_creation.classes.druid.lands_stride.bonus_1"),
                i18n.t("character_creation.classes.druid.lands_stride.bonus_2"),
              ],
              description: i18n.t(
                "character_creation.classes.druid.lands_stride.description"
              ),
            },
          ],
        },
        level7: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 1,
          },
          inheritedSpells: {
            level1Spells: {
              arctic: ["freedom-of-movement", "ice-storm"],
              coastal: ["control-water", "freedom-of-movement"],
              desert: ["blight", "hallucinatory-terrain"],
              forest: ["divination", "freedom-of-movement"],
              grassland: ["divination", "freedom-of-movement"],
              mountain: ["stone-shape", "stoneskin"],
              swamp: ["freedom-of-movement", "locate-creature"],
            },
          },
        },
        level8: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.druid.wild_shape.name_3"
              ),
              bonuses: [
                i18n.t("character_creation.classes.druid.wild_shape.bonus_3"),
              ],
              uses: i18n.t("character_creation.classes.druid.wild_shape.uses"),
            },
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
        },
        level9: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 1,
          },
          inheritedSpells: {
            level1Spells: {
              arctic: ["commune-with-nature", "cone-of-cold"],
              coastal: ["conjure-elemental", "scrying"],
              desert: ["insect-plague", "wall-of-stone"],
              forest: ["commune-with-nature", "tree-stride"],
              grassland: ["dream", "insect-plague"],
              mountain: ["passwall", "wall-of-stone"],
              swamp: ["insect-plague", "scrying"],
            },
          },
        },
        level10: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.druid.natures_ward.name"
              ),
              immunities: [
                i18n.t("damage_types.disease"),
                i18n.t("damage_types.poison"),
                i18n.t(
                  "character_creation.classes.druid.natures_ward.immunity"
                ),
              ],
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
          },
        },
        level11: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
        },
        level12: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
        },
        level14: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.druid.natures_sanctuary.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.druid.natures_sanctuary.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.druid.natures_sanctuary.description"
              ),
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
        },
        level16: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
        },
        level18: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.druid.timeless_body.name"
              ),
              bonuses: [
                i18n.t("character_creation.classes.druid.timeless_body.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.druid.timeless_body.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.druid.beast_spells.name"
              ),
              bonuses: [
                i18n.t("character_creation.classes.druid.beast_spells.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.druid.beast_spells.description"
              ),
            },
          ],
        },
        level19: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
        },
        level20: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 2,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t("character_creation.classes.druid.archdruid.name"),
              bonuses: [
                i18n.t("character_creation.classes.druid.archdruid.bonus_1"),
                i18n.t("character_creation.classes.druid.archdruid.bonus_2"),
              ],
              description: i18n.t(
                "character_creation.classes.druid.archdruid.description"
              ),
            },
          ],
        },
      },
    },
    bonuses: {
      lands: {
        choices: [
          "arctic",
          "coastal",
          "desert",
          "forest",
          "grassland",
          "mountain",
          "swamp",
        ],
        amount: 1,
        selected: [],
      },
      skills: {
        choices: [
          i18n.t("skills.arcana"),
          i18n.t("skills.animal_handling"),
          i18n.t("skills.insight"),
          i18n.t("skills.medicine"),
          i18n.t("skills.nature"),
          i18n.t("skills.perception"),
          i18n.t("skills.religion"),
          i18n.t("skills.survival"),
        ],
        amount: 2,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [[i18n.t("armors.wooden_shield")], ["simple_weapons"]],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [i18n.t("proficiencies.scimitar")],
              ["simple_melee_weapons"],
            ],
            amount: 1,
            selected: [],
          },
        ],
      },
      cantrips: {
        amount: 2,
        selected: [],
      },
    },
  },

  {
    id: "fighter",
    name: i18n.t("classes.fighter"),
    icon: "FighterIcon",
    description: i18n.t("character_creation.classes.fighter.description"),
    classFeatures: {
      hitDice: {
        description: `1d10 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `10 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d10 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.constitution"), i18n.t("stats.strength")],
      armor: [
        i18n.t("proficiencies.light_armor"),
        i18n.t("proficiencies.medium_armor"),
        i18n.t("proficiencies.heavy_armor"),
        i18n.t("proficiencies.shields"),
      ],
      weapons: ["simple_weapons", "martial_weapons"],
      levels: {
        level1: {
          proficiencyBonus: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.second_wind.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              bonuses: [
                i18n.t("character_creation.classes.fighter.second_wind.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.fighter.second_wind.description"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.action_surge.name_1"
              ),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.action_surge.bonus_1"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.fighter.action_surge.description"
              ),
            },
          ],
        },
        level3: {
          proficiencyBonus: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.improved_critical.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.improved_critical.bonus"
                ),
              ],
            },
          ],
        },
        level4: {
          proficiencyBonus: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
        },
        level5: {
          proficiencyBonus: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.extra_attack.name_1"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.extra_attack.bonus_1"
                ),
              ],
            },
          ],
        },
        level6: {
          proficiencyBonus: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
        },
        level7: {
          proficiencyBonus: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.remarkable_athlete.name"
              ),
              description: i18n.t(
                "character_creation.classes.fighter.remarkable_athlete.description"
              ),
            },
          ],
        },
        level8: {
          proficiencyBonus: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level9: {
          proficiencyBonus: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.indomitable.name_1"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.indomitable.bonus_1"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.fighter.indomitable.description"
              ),
            },
          ],
        },
        level10: {
          proficiencyBonus: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.additional_fighting_style.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.additional_fighting_style.bonus"
                ),
              ],
            },
          ],
        },
        level11: {
          proficiencyBonus: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.extra_attack.name_2"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.extra_attack.bonus_2"
                ),
              ],
            },
          ],
        },
        level12: {
          proficiencyBonus: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.indomitable.name_2"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.indomitable.bonus_2"
                ),
              ],
            },
          ],
        },
        level14: {
          proficiencyBonus: 5,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.superior_critical.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.superior_critical.bonus"
                ),
              ],
            },
          ],
        },
        level16: {
          proficiencyBonus: 5,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_6"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.action_surge.name_2"
              ),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.action_surge.bonus_2"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.fighter.indomitable.name_3"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.indomitable.bonus_3"
                ),
              ],
            },
          ],
        },
        level18: {
          proficiencyBonus: 6,
          features: [
            {
              name: i18n.t("character_creation.classes.fighter.survivor.name"),
              bonuses: [
                i18n.t("character_creation.classes.fighter.survivor.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.fighter.survivor.description"
              ),
            },
          ],
        },
        level19: {
          proficiencyBonus: 6,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_7"
              ),
              abilityScore: 2,
            },
          ],
        },
        level20: {
          proficiencyBonus: 6,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.fighter.extra_attack.name_3"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.fighter.extra_attack.bonus_3"
                ),
              ],
            },
          ],
        },
      },
    },
    bonuses: {
      fightingStyles: {
        choices: [
          "one_weapon_fighting",
          "two_weapon_fighting",
          "archery",
          "defense",
          "great_weapon_fighting",
          "protection",
        ],
        amount: 1,
        selected: [],
      },
      skills: {
        choices: [
          i18n.t("skills.acrobatics"),
          i18n.t("skills.animal_handling"),
          i18n.t("skills.athletics"),
          i18n.t("skills.history"),
          i18n.t("skills.insight"),
          i18n.t("skills.intimidation"),
          i18n.t("skills.perception"),
          i18n.t("skills.survival"),
        ],
        amount: 2,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [
              [
                i18n.t("armors.chain_mail"),
                i18n.t("armors.leather"),
                i18n.t(
                  "character_creation.classes.fighter.longbow_with_20_arrows"
                ),
              ],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [[i18n.t("armors.shield"), "martial_weapons"]],
            amount: 2,
            selected: [],
          },
          {
            choices: [
              [
                i18n.t(
                  "character_creation.classes.fighter.light_crossbow_with_20_bolts"
                ),
                i18n.t("character_creation.classes.fighter.handaxes"),
              ],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [{ pack: "dungeoneers_pack" }, { pack: "explorers_pack" }],
            ],
            amount: 1,
            selected: [],
          },
        ],
      },
    },
  },

  {
    id: "monk",
    name: i18n.t("classes.monk"),
    icon: "MonkIcon",
    description: i18n.t("character_creation.classes.monk.description"),
    classFeatures: {
      hitDice: {
        description: `1d8 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `8 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d8 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.dexterity"), i18n.t("stats.strength")],
      weapons: [i18n.t("proficiencies.shortswords"), "simple_weapons"],
      equipment: [`10 ${i18n.t("proficiencies.darts")}`],
      levels: {
        level1: {
          proficiencyBonus: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.unarmored_defense.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.unarmored_defense.bonus"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.martial_arts.name_1"
              ),
              bonuses: [
                i18n.t("character_creation.classes.monk.martial_arts.bonus_1"),
                i18n.t(
                  "character_creation.classes.monk.martial_arts.bonus_2_1"
                ),
                i18n.t("character_creation.classes.monk.martial_arts.bonus_3"),
              ],
              description: i18n.t(
                "character_creation.classes.monk.martial_arts.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.monk.martial_arts.description_list"
              ),
              descriptionAfter: i18n.t(
                "character_creation.classes.monk.martial_arts.description_after"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          kiPoints: 2,
          features: [
            {
              name: i18n.t("character_creation.classes.monk.ki.name"),
              bonuses: [i18n.t("character_creation.classes.monk.ki.bonus")],
              description: i18n.t(
                "character_creation.classes.monk.ki.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.monk.ki.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.flurry_of_blows.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              kiPointsNeeded: 1,
              bonuses: [
                i18n.t("character_creation.classes.monk.flurry_of_blows.bonus"),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.patient_defense.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              kiPointsNeeded: 1,
              bonuses: [
                i18n.t("character_creation.classes.monk.patient_defense.bonus"),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.step_of_the_wind.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              kiPointsNeeded: 1,
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.step_of_the_wind.bonus_1"
                ),
                i18n.t(
                  "character_creation.classes.monk.step_of_the_wind.bonus_2"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.unarmored_movement.name_1"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.unarmored_movement.bonus_1"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.monk.unarmored_movement.description"
              ),
            },
          ],
        },
        level3: {
          proficiencyBonus: 2,
          kiPoints: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.open_hand_technique.name"
              ),
              description: i18n.t(
                "character_creation.classes.monk.open_hand_technique.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.monk.open_hand_technique.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.deflect_missiles.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.reaction")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.deflect_missiles.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.monk.deflect_missiles.description"
              ),
            },
          ],
        },
        level4: {
          proficiencyBonus: 2,
          kiPoints: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
            {
              name: i18n.t("character_creation.classes.monk.slow_fall.name"),
              activationTime: `1 ${i18n.t("general_labels.reaction")}`,
              bonuses: [
                i18n.t("character_creation.classes.monk.slow_fall.bonus"),
              ],
            },
          ],
        },
        level5: {
          proficiencyBonus: 3,
          kiPoints: 5,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.martial_arts.name_2"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.martial_arts.bonus_2_2"
                ),
              ],
            },
            {
              name: i18n.t("character_creation.classes.monk.extra_attack.name"),
              bonuses: [
                i18n.t("character_creation.classes.monk.extra_attack.bonus"),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.stunning_strike.name"
              ),
              kiPointsNeeded: 1,
              duration: `1 ${i18n.t("durations.turn")}`,
              bonuses: [
                i18n.t("character_creation.classes.monk.stunning_strike.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.monk.stunning_strike.description"
              ),
            },
          ],
        },
        level6: {
          proficiencyBonus: 3,
          kiPoints: 6,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.unarmored_movement.name_2"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.unarmored_movement.bonus_2"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.ki_empowered_strikes.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.ki_empowered_strikes.bonus"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.wholeness_of_body.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.wholeness_of_body.bonus"
                ),
              ],
            },
          ],
        },
        level7: {
          proficiencyBonus: 3,
          kiPoints: 7,
          features: [
            {
              name: i18n.t("character_creation.classes.monk.evasion.name"),
              description: i18n.t(
                "character_creation.classes.monk.evasion.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.stillness_of_mind.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.action")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.stillness_of_mind.bonus"
                ),
              ],
            },
          ],
        },
        level8: {
          proficiencyBonus: 3,
          kiPoints: 8,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
        },
        level9: {
          proficiencyBonus: 4,
          kiPoints: 9,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.unarmored_movement.name_3"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.unarmored_movement.bonus_3"
                ),
              ],
            },
          ],
        },
        level10: {
          proficiencyBonus: 4,
          kiPoints: 10,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.unarmored_movement.name_4"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.unarmored_movement.bonus_4"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.purity_of_body.name"
              ),
              immunities: [
                i18n.t("damage_types.disease"),
                i18n.t("damage_types.poison"),
              ],
            },
          ],
        },
        level11: {
          proficiencyBonus: 4,
          kiPoints: 11,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.martial_arts.name_3"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.martial_arts.bonus_2_3"
                ),
              ],
            },
            {
              name: i18n.t("character_creation.classes.monk.tranquility.name"),
              duration: {
                description: i18n.t(
                  "character_creation.classes.monk.tranquility.duration"
                ),
              },
              description: i18n.t(
                "character_creation.classes.monk.tranquility.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.monk.tranquility.description_list"
              ),
              descriptionAfter: i18n.t(
                "character_creation.classes.monk.tranquility.description_after"
              ),
            },
          ],
        },
        level12: {
          proficiencyBonus: 4,
          kiPoints: 12,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          kiPoints: 13,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.tongue_of_the_sun_and_moon.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.tongue_of_the_sun_and_moon.bonus_1"
                ),
                i18n.t(
                  "character_creation.classes.monk.tongue_of_the_sun_and_moon.bonus_2"
                ),
              ],
            },
          ],
        },
        level14: {
          proficiencyBonus: 5,
          kiPoints: 14,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.unarmored_movement.name_5"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.unarmored_movement.bonus_5"
                ),
              ],
            },
            {
              name: i18n.t("character_creation.classes.monk.diamond_soul.name"),
              bonuses: [
                i18n.t("character_creation.classes.monk.diamond_soul.bonus_1"),
                i18n.t("character_creation.classes.monk.diamond_soul.bonus_2"),
              ],
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          kiPoints: 15,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.timeless_body.name"
              ),
              bonuses: [
                i18n.t("character_creation.classes.monk.timeless_body.bonus_1"),
                i18n.t("character_creation.classes.monk.timeless_body.bonus_2"),
              ],
            },
          ],
        },
        level16: {
          proficiencyBonus: 5,
          kiPoints: 16,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          kiPoints: 17,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.martial_arts.name_4"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.martial_arts.bonus_2_4"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.monk.quivering_palm.name"
              ),
              kiPointsNeeded: 3,
              damage: {
                description: i18n.t(
                  "character_creation.classes.monk.quivering_palm.damage"
                ),
              },
              description: i18n.t(
                "character_creation.classes.monk.quivering_palm.description"
              ),
            },
          ],
        },
        level18: {
          proficiencyBonus: 6,
          kiPoints: 18,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.monk.unarmored_movement.name_6"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.monk.unarmored_movement.bonus_6"
                ),
              ],
            },
            {
              name: i18n.t("character_creation.classes.monk.empty_body.name"),
              kiPointsNeeded: {
                description: i18n.t(
                  "character_creation.classes.monk.empty_body.ki_points_needed"
                ),
              },
              description: i18n.t(
                "character_creation.classes.monk.empty_body.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.monk.empty_body.description_list"
              ),
            },
          ],
        },
        level19: {
          proficiencyBonus: 6,
          kiPoints: 19,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
        },
        level20: {
          proficiencyBonus: 6,
          kiPoints: 20,
          features: [
            {
              name: i18n.t("character_creation.classes.monk.perfect_body.name"),
              bonuses: [
                i18n.t("character_creation.classes.monk.perfect_body.bonus"),
              ],
            },
          ],
        },
      },
    },
    bonuses: {
      skills: {
        choices: [
          i18n.t("skills.acrobatics"),
          i18n.t("skills.athletics"),
          i18n.t("skills.history"),
          i18n.t("skills.insight"),
          i18n.t("skills.religion"),
          i18n.t("skills.stealth"),
        ],
        amount: 2,
        selected: [],
      },
      tools: {
        choices: [i18n.t("tool_kits.artisan_tools"), "musical_instruments"],
        amount: 1,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [[i18n.t("proficiencies.shortsword")], ["simple_weapons"]],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [{ pack: "dungeoneers_pack" }, { pack: "explorers_pack" }],
            ],
            amount: 1,
            selected: [],
          },
        ],
      },
    },
  },

  {
    id: "paladin",
    name: i18n.t("classes.paladin"),
    icon: "PaladinIcon",
    description: i18n.t("character_creation.classes.paladin.description"),
    classFeatures: {
      hitDice: {
        description: `1d10 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `10 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d10 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.charisma"), i18n.t("stats.wisdom")],
      armor: [
        i18n.t("proficiencies.light_armor"),
        i18n.t("proficiencies.medium_armor"),
        i18n.t("proficiencies.heavy_armor"),
        i18n.t("proficiencies.shields"),
      ],
      weapons: ["simple_weapons", "martial_weapons"],
      equipment: [
        i18n.t("armors.chain_mail"),
        i18n.t("character_creation.classes.paladin.holy_symbol"),
      ],
      spellcastingAbility: i18n.t("stats.charisma"),
      spellSaveDC: i18n.t("character_creation.classes.paladin.spell_save_dc"),
      spellAttackModifier: i18n.t(
        "character_creation.classes.paladin.spell_attack_modifier"
      ),
      availableSpells: {
        cantrips: [],
        level1Spells: [
          "bless",
          "command",
          "cure-wounds",
          "detect-evil-and-good",
          "detect-magic",
          "detect-poison-and-disease",
          "divine-favor",
          "heroism",
          "purify-food-and-drink",
          "shield-of-faith",
        ],
        level2Spells: [
          "aid",
          "find-steed",
          "locate-object",
          "magic-weapon",
          "protection-from-poison",
        ],
        level3Spells: [
          "create-food-and-water",
          "daylight",
          "magic-circle",
          "remove-curse",
          "revivify",
        ],
        level4Spells: ["banishment", "death-ward", "locate-creature"],
        level5Spells: ["dispel-evil-and-good", "geas", "raise-dead"],
        level6Spells: [],
        level7Spells: [],
        level8Spells: [],
        level9Spells: [],
      },
      levels: {
        level1: {
          proficiencyBonus: 2,
          spellSlots: {},
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.divine_sense.name"
              ),
              uses: {
                description: i18n.t(
                  "character_creation.classes.paladin.divine_sense.uses"
                ),
              },
              activationTime: `1 ${i18n.t("general_labels.action")}`,
              range: `12 ${i18n.t("general_labels.squares")}`,
              duration: {
                description: i18n.t("general_labels.end_of_your_next_turn"),
              },
              bonuses: [
                i18n.t(
                  "character_creation.classes.paladin.divine_sense.bonus_1"
                ),
                i18n.t(
                  "character_creation.classes.paladin.divine_sense.bonus_2"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.divine_sense.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.paladin.lay_on_hands.name"
              ),
              uses: {
                description: i18n.t(
                  "character_creation.classes.paladin.lay_on_hands.uses"
                ),
              },
              activationTime: `1 ${i18n.t("general_labels.action")}`,
              range: i18n.t("general_labels.touch"),
              bonuses: [
                i18n.t(
                  "character_creation.classes.paladin.lay_on_hands.bonus_1"
                ),
                i18n.t(
                  "character_creation.classes.paladin.lay_on_hands.bonus_2"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.lay_on_hands.description"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.fighting_style.name"
              ),
              description: i18n.t(
                "character_creation.classes.paladin.fighting_style.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.paladin.fighting_style.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.paladin.spellcasting.name"
              ),
              description: i18n.t(
                "character_creation.classes.paladin.spellcasting.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.paladin.spellcasting.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.paladin.divine_smite.name"
              ),
              range: i18n.t("general_labels.touch"),
              damage: `+2d8 ${i18n.t("damage_types.radiant")}`,
              description: i18n.t(
                "character_creation.classes.paladin.divine_smite.description"
              ),
            },
          ],
        },
        level3: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.tenets_of_devotion.name"
              ),
              description: i18n.t(
                "character_creation.classes.paladin.tenets_of_devotion.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.paladin.tenets_of_devotion.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.paladin.breaking_your_oath.name"
              ),
              description: i18n.t(
                "character_creation.classes.paladin.breaking_your_oath.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.paladin.sacred_weapon.name"
              ),
              uses: i18n.t(
                "character_creation.classes.paladin.sacred_weapon.uses"
              ),
              activationTime: `1 ${i18n.t("general_labels.action")}`,
              duration: {
                description: `1 ${i18n.t("durations.minute")} (10 ${i18n.t(
                  "durations.turns"
                )})`,
              },
              bonuses: [
                i18n.t(
                  "character_creation.classes.paladin.sacred_weapon.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.sacred_weapon.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.paladin.turn_the_unholy.name"
              ),
              uses: i18n.t(
                "character_creation.classes.paladin.turn_the_unholy.uses"
              ),
              activationTime: `1 ${i18n.t("general_labels.action")}`,
              range: `6 ${i18n.t("general_labels.squares")}`,
              duration: {
                description: `1 ${i18n.t("durations.minute")} (10 ${i18n.t(
                  "durations.turns"
                )})`,
              },
              description: i18n.t(
                "character_creation.classes.paladin.turn_the_unholy.description"
              ),
            },
          ],
          inheritedSpells: {
            level1Spells: ["protection-from-evil-and-good", "sanctuary"],
          },
        },
        level4: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
        },
        level5: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.extra_attack.name"
              ),
              bonuses: [
                i18n.t("character_creation.classes.paladin.extra_attack.bonus"),
              ],
            },
          ],
          inheritedSpells: {
            level2Spells: ["lesser-restoration", "zone-of-truth"],
          },
        },
        level6: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.aura_of_protection.name_1"
              ),
              range: `2 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.paladin.aura_of_protection.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.aura_of_protection.description"
              ),
            },
          ],
        },
        level7: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.aura_of_devotion.name_1"
              ),
              range: `2 ${i18n.t("general_labels.squares")}`,
              immunities: [
                i18n.t(
                  "character_creation.classes.paladin.aura_of_devotion.immunity"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.aura_of_devotion.description"
              ),
            },
          ],
        },
        level8: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
        },
        level9: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 2,
          },
          inheritedSpells: {
            level3Spells: ["beacon-of-hope", "dispel-magic"],
          },
        },
        level10: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.aura_of_courage.name_1"
              ),
              range: `2 ${i18n.t("general_labels.squares")}`,
              immunities: [
                i18n.t(
                  "character_creation.classes.paladin.aura_of_courage.immunity"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.aura_of_courage.description"
              ),
            },
          ],
        },
        level11: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.improved_divine_smite.name"
              ),
              damage: `+1d8 ${i18n.t("damage_types.radiant")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.paladin.improved_divine_smite.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.improved_divine_smite.description"
              ),
            },
          ],
        },
        level12: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 1,
          },
          inheritedSpells: {
            level4Spells: ["freedom-of-movement", "guardian-of-faith"],
          },
        },
        level14: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.cleansing_touch.name"
              ),
              uses: {
                description: i18n.t(
                  "character_creation.classes.paladin.cleansing_touch.uses"
                ),
              },
              range: `${i18n.t("general_labels.self")} ${i18n.t(
                "general_labels.or"
              )} ${i18n.t("general_labels.touch")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.paladin.cleansing_touch.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.cleansing_touch.description"
              ),
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.purity_of_spirit.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.paladin.purity_of_spirit.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.purity_of_spirit.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.paladin.purity_of_spirit.description_list"
              ),
            },
          ],
        },
        level16: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 1,
          },
          inheritedSpells: {
            level5Spells: ["commune", "flame-strike"],
          },
        },
        level18: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.aura_of_protection.name_2"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.paladin.aura_of_protection.bonus"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.paladin.aura_of_devotion.name_2"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              immunities: [
                i18n.t(
                  "character_creation.classes.paladin.aura_of_devotion.immunity"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.paladin.aura_of_courage.name_2"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              immunities: [
                i18n.t(
                  "character_creation.classes.paladin.aura_of_courage.immunity"
                ),
              ],
            },
          ],
        },
        level19: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
        },
        level20: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.paladin.holy_nimbus.name"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              damage: `10 ${i18n.t("damage_types.radiant")}`,
              activationTime: `1 ${i18n.t("general_labels.action")}`,
              duration: {
                description: `1 ${i18n.t("durations.minute")} (10 ${i18n.t(
                  "durations.turns"
                )})`,
              },
              advantages: [
                i18n.t(
                  "character_creation.classes.paladin.holy_nimbus.advantage"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.paladin.holy_nimbus.description"
              ),
            },
          ],
        },
      },
    },
    bonuses: {
      skills: {
        choices: [
          i18n.t("skills.athletics"),
          i18n.t("skills.insight"),
          i18n.t("skills.intimidation"),
          i18n.t("skills.medicine"),
          i18n.t("skills.persuasion"),
          i18n.t("skills.religion"),
        ],
        amount: 2,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [[i18n.t("proficiencies.shield"), "martial_weapons"]],
            amount: 2,
            selected: [],
          },
          {
            choices: [
              [i18n.t("character_creation.classes.paladin.javelins")],
              ["simple_melee_weapons"],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [[{ pack: "explorers_pack" }, { pack: "priests_pack" }]],
            amount: 1,
            selected: [],
          },
        ],
      },
    },
  },

  {
    id: "ranger",
    name: i18n.t("classes.ranger"),
    icon: "RangerIcon",
    description: i18n.t("character_creation.classes.ranger.description"),
    classFeatures: {
      hitDice: {
        description: `1d10 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `10 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d10 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.dexterity"), i18n.t("stats.strength")],
      armor: [
        i18n.t("proficiencies.light_armor"),
        i18n.t("proficiencies.medium_armor"),
        i18n.t("proficiencies.shields"),
      ],
      weapons: ["simple_weapons", "martial_weapons"],
      equipment: [i18n.t("character_creation.classes.ranger.longbow")],
      spellcastingAbility: i18n.t("stats.charisma"),
      spellSaveDC: i18n.t("character_creation.classes.ranger.spell_save_dc"),
      spellAttackModifier: i18n.t(
        "character_creation.classes.ranger.spell_attack_modifier"
      ),
      availableSpells: {
        cantrips: [],
        level1Spells: [
          "alarm",
          "cure-wounds",
          "detect-magic",
          "detect-poison-and-disease",
          "fog-cloud",
          "jump",
          "longstrider",
          "speak-with-animals",
        ],
        level2Spells: [
          "animal-messenger",
          "barkskin",
          "darkvision",
          "find-traps",
          "lesser-restoration",
          "locate-animals-or-plants",
          "locate-object",
          "pass-without-trace",
          "protection-from-poison",
          "silence",
          "spike-growth",
        ],
        level3Spells: [
          "conjure-animals",
          "daylight",
          "nondetection",
          "plant-growth",
          "protection-from-energy",
          "speak-with-plants",
          "water-breathing",
          "water-walk",
          "wind-wall",
        ],
        level4Spells: [
          "conjure-woodland-beings",
          "freedom-of-movement",
          "locate-creature",
          "stoneskin",
        ],
        level5Spells: ["commune-with-nature", "tree-stride"],
        level6Spells: [],
        level7Spells: [],
        level8Spells: [],
        level9Spells: [],
      },
      levels: {
        level1: {
          proficiencyBonus: 2,
          spellSlots: {},
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.favored_enemy.name_1"
              ),
              advantages: [
                i18n.t(
                  "character_creation.classes.ranger.favored_enemy.advantage_1"
                ),
                i18n.t(
                  "character_creation.classes.ranger.favored_enemy.advantage_2"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.ranger.favored_enemy.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.ranger.favored_terrain.name_1"
              ),
              activationTime: `1 ${i18n.t("durations.hour")}`,
              advantages: [
                i18n.t(
                  "character_creation.classes.ranger.favored_terrain.advantage"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.ranger.favored_terrain.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.ranger.favored_terrain.description_list"
              ),
              descriptionAfter: i18n.t(
                "character_creation.classes.ranger.favored_terrain.description_after"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.fighting_style.name"
              ),
              description: i18n.t(
                "character_creation.classes.ranger.fighting_style.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.ranger.fighting_style.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.ranger.spellcasting.name"
              ),
              description: i18n.t(
                "character_creation.classes.ranger.spellcasting.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.ranger.spellcasting.description_list"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1"],
              amount: 2,
              selected: [],
            },
          },
        },
        level3: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.hunters_prey.name"
              ),
              description: i18n.t(
                "character_creation.classes.ranger.hunters_prey.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.ranger.hunters_prey.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.ranger.primeval_awareness.name"
              ),
              uses: `1 ${i18n.t("general_labels.spell_slot")}`,
              range: {
                description: i18n.t(
                  "character_creation.classes.ranger.primeval_awareness.range"
                ),
              },
              duration: {
                description: i18n.t(
                  "character_creation.classes.ranger.primeval_awareness.duration"
                ),
              },
              description: i18n.t(
                "character_creation.classes.ranger.primeval_awareness.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1"],
              amount: 1,
              selected: [],
            },
          },
        },
        level4: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
        },
        level5: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.extra_attack.name"
              ),
              bonuses: [
                i18n.t("character_creation.classes.ranger.extra_attack.bonus"),
              ],
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2"],
              amount: 1,
              selected: [],
            },
          },
        },
        level6: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.favored_enemy.name_2"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.ranger.favored_enemy.bonus_1"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.ranger.favored_terrain.name_2"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.ranger.favored_terrain.bonus_1"
                ),
              ],
            },
          ],
        },
        level7: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.defensive_tactics.name"
              ),
              description: i18n.t(
                "character_creation.classes.ranger.defensive_tactics.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.ranger.defensive_tactics.description_list"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2"],
              amount: 1,
              selected: [],
            },
          },
        },
        level8: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
            {
              name: i18n.t(
                "character_creation.classes.ranger.lands_stride.name"
              ),
              description: i18n.t(
                "character_creation.classes.ranger.lands_stride.description"
              ),
            },
          ],
        },
        level9: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 2,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3"],
              amount: 1,
              selected: [],
            },
          },
        },
        level10: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.favored_terrain.name_3"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.ranger.favored_terrain.bonus_2"
                ),
              ],
            },
            {
              name: i18n.t(
                "character_creation.classes.ranger.hide_in_plain_sight.name"
              ),
              activationTime: `1 ${i18n.t("durations.minute")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.ranger.hide_in_plain_sight.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.ranger.hide_in_plain_sight.description"
              ),
            },
          ],
        },
        level11: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.multiattack.name"
              ),
              description: i18n.t(
                "character_creation.classes.ranger.multiattack.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.ranger.multiattack.description_list"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3"],
              amount: 1,
              selected: [],
            },
          },
        },
        level12: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 1,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 1,
              selected: [],
            },
          },
        },
        level14: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.favored_enemy.name_3"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.ranger.favored_enemy.bonus_2"
                ),
              ],
            },
            {
              name: i18n.t("character_creation.classes.ranger.vanish.name"),
              bonuses: [
                i18n.t("character_creation.classes.ranger.vanish.bonus_1"),
                i18n.t("character_creation.classes.ranger.vanish.bonus_2"),
              ],
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.superior_hunters_defense.name"
              ),
              description: i18n.t(
                "character_creation.classes.ranger.superior_hunters_defense.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.ranger.superior_hunters_defense.description_list"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 1,
              selected: [],
            },
          },
        },
        level16: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 1,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
          },
        },
        level18: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ranger.feral_senses.name"
              ),
              range: `6 ${i18n.t("general_labels.squares")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.ranger.feral_senses.bonus_1"
                ),
                i18n.t(
                  "character_creation.classes.ranger.feral_senses.bonus_2"
                ),
              ],
            },
          ],
        },
        level19: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
          },
        },
        level20: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
          },
          features: [
            {
              name: i18n.t("character_creation.classes.ranger.foe_slayer.name"),
              bonuses: [
                i18n.t("character_creation.classes.ranger.foe_slayer.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.ranger.foe_slayer.description"
              ),
            },
          ],
        },
      },
    },
    bonuses: {
      skills: {
        choices: [
          i18n.t("skills.animal_handling"),
          i18n.t("skills.athletics"),
          i18n.t("skills.insight"),
          i18n.t("skills.investigation"),
          i18n.t("skills.nature"),
          i18n.t("skills.perception"),
          i18n.t("skills.stealth"),
          i18n.t("skills.survival"),
        ],
        amount: 3,
        selected: [],
      },
      favoredEnemies: {
        choices: ["all"],
        amount: 1,
        selected: [],
      },
      enemyLanguages: {
        choices: ["all"],
        amount: 0,
        selected: [],
      },
      favoredTerrains: {
        choices: ["all"],
        amount: 1,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [[i18n.t("armors.scale_mail"), i18n.t("armors.leather")]],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [
                `${i18n.t("general_labels.right_handed")} ${i18n.t(
                  "proficiencies.shortsword"
                )}`,
                `${i18n.t("general_labels.left_handed")} ${i18n.t(
                  "proficiencies.shortsword"
                )}`,
                "simple_melee_weapons",
              ],
            ],
            amount: 2,
            selected: [],
          },
          {
            choices: [
              [{ pack: "dungeoneers_pack" }, { pack: "explorers_pack" }],
            ],
            amount: 1,
            selected: [],
          },
        ],
      },
    },
  },

  {
    id: "rogue",
    name: i18n.t("classes.rogue"),
    icon: "RogueIcon",
    description: i18n.t("character_creation.classes.rogue.description"),
    classFeatures: {
      hitDice: {
        description: `1d8 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `8 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d8 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.dexterity"), i18n.t("stats.intelligence")],
      armor: [i18n.t("proficiencies.light_armor")],
      weapons: [
        "simple_weapons",
        i18n.t("proficiencies.hand_crossbows"),
        i18n.t("proficiencies.longswords"),
        i18n.t("proficiencies.rapiers"),
        i18n.t("proficiencies.shortswords"),
      ],
      tools: [i18n.t("tool_kits.thieves_tools")],
      equipment: [
        i18n.t("armors.leather"),
        i18n.t("character_creation.classes.rogue.daggers"),
        i18n.t("tool_kits.thieves_tools"),
      ],
      languages: [i18n.t("languages.thieves_cant")],
      levels: {
        level1: {
          proficiencyBonus: 2,
          features: [
            {
              name: i18n.t("character_creation.classes.rogue.expertise.name_1"),
              description: i18n.t(
                "character_creation.classes.rogue.expertise.description_1"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_1"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_1"
              ),
              description: i18n.t(
                "character_creation.classes.rogue.sneak_attack.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.rogue.thieves_cant.name"
              ),
              description: i18n.t(
                "character_creation.classes.rogue.thieves_cant.description"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.cunning_action.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              bonuses: [
                i18n.t("actions.dash"),
                i18n.t("actions.disengage"),
                i18n.t("actions.hide"),
              ],
            },
          ],
        },
        level3: {
          proficiencyBonus: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_2"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_2"
              ),
            },
            {
              name: i18n.t("character_creation.classes.rogue.fast_hands.name"),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              description: i18n.t(
                "character_creation.classes.rogue.fast_hands.description"
              ),
            },
          ],
        },
        level4: {
          proficiencyBonus: 2,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
        },
        level5: {
          proficiencyBonus: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_3"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_3"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.rogue.uncanny_dodge.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.reaction")}`,
              bonuses: [
                i18n.t("character_creation.classes.rogue.uncanny_dodge.bonus"),
              ],
            },
          ],
        },
        level6: {
          proficiencyBonus: 3,
          features: [
            {
              name: i18n.t("character_creation.classes.rogue.expertise.name_2"),
              description: i18n.t(
                "character_creation.classes.rogue.expertise.description_2"
              ),
            },
          ],
        },
        level7: {
          proficiencyBonus: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_4"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_4"
              ),
            },
            {
              name: i18n.t("character_creation.classes.rogue.evasion.name"),
              description: i18n.t(
                "character_creation.classes.rogue.evasion.description"
              ),
            },
          ],
        },
        level8: {
          proficiencyBonus: 3,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
        },
        level9: {
          proficiencyBonus: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_5"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_5"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.rogue.supreme_sneak.name"
              ),
              advantages: [
                i18n.t(
                  "character_creation.classes.rogue.supreme_sneak.advantage"
                ),
              ],
            },
          ],
        },
        level10: {
          proficiencyBonus: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level11: {
          proficiencyBonus: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_6"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_6"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.rogue.reliable_talent.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.rogue.reliable_talent.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.rogue.reliable_talent.description"
              ),
            },
          ],
        },
        level12: {
          proficiencyBonus: 4,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_7"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_7"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.rogue.use_magic_device.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.rogue.use_magic_device.bonus"
                ),
              ],
            },
          ],
        },
        level14: {
          proficiencyBonus: 5,
          features: [
            {
              name: i18n.t("character_creation.classes.rogue.blindsense.name"),
              bonuses: [
                i18n.t("character_creation.classes.rogue.blindsense.bonus"),
              ],
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_8"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_8"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.rogue.slippery_mind.name"
              ),
              bonuses: [
                i18n.t("character_creation.classes.rogue.slippery_mind.bonus"),
              ],
            },
          ],
        },
        level16: {
          proficiencyBonus: 5,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_9"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_9"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.rogue.thiefs_reflexes.name"
              ),
              description: i18n.t(
                "character_creation.classes.rogue.thiefs_reflexes.description"
              ),
            },
          ],
        },
        level18: {
          proficiencyBonus: 6,
          features: [
            {
              name: i18n.t("character_creation.classes.rogue.elusive.name"),
              bonuses: [
                i18n.t("character_creation.classes.rogue.elusive.bonus"),
              ],
            },
          ],
        },
        level19: {
          proficiencyBonus: 6,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_6"
              ),
              abilityScore: 2,
            },
            {
              name: i18n.t(
                "character_creation.classes.rogue.sneak_attack.name_10"
              ),
              activationTime: `1 ${i18n.t("durations.turn")}`,
              damage: i18n.t(
                "character_creation.classes.rogue.sneak_attack.damage_10"
              ),
            },
          ],
        },
        level20: {
          proficiencyBonus: 6,
          features: [
            {
              name: i18n.t(
                "character_creation.classes.rogue.stroke_of_luck.name"
              ),
              uses: i18n.t(
                "character_creation.classes.rogue.stroke_of_luck.uses"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.rogue.stroke_of_luck.bonus_1"
                ),
                i18n.t(
                  "character_creation.classes.rogue.stroke_of_luck.bonus_2"
                ),
              ],
            },
          ],
        },
      },
    },
    bonuses: {
      skills: {
        choices: [
          i18n.t("skills.acrobatics"),
          i18n.t("skills.athletics"),
          i18n.t("skills.deception"),
          i18n.t("skills.insight"),
          i18n.t("skills.intimidation"),
          i18n.t("skills.investigation"),
          i18n.t("skills.perception"),
          i18n.t("skills.performance"),
          i18n.t("skills.persuasion"),
          i18n.t("skills.sleight_of_hand"),
          i18n.t("skills.stealth"),
        ],
        amount: 4,
        selected: [],
      },
      expertises: {
        choices: [
          i18n.t("tool_kits.thieves_tools"),
          i18n.t("skills.acrobatics"),
          i18n.t("skills.athletics"),
          i18n.t("skills.deception"),
          i18n.t("skills.insight"),
          i18n.t("skills.intimidation"),
          i18n.t("skills.investigation"),
          i18n.t("skills.perception"),
          i18n.t("skills.performance"),
          i18n.t("skills.persuasion"),
          i18n.t("skills.sleight_of_hand"),
          i18n.t("skills.stealth"),
        ],
        amount: 2,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [
              [
                i18n.t("proficiencies.rapier"),
                i18n.t("proficiencies.shortsword"),
              ],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [
                i18n.t("character_creation.classes.rogue.shortbow_and_arrows"),
                i18n.t("proficiencies.shortsword"),
              ],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [
                { pack: "burglars_pack" },
                { pack: "dungeoneers_pack" },
                { pack: "explorers_pack" },
              ],
            ],
            amount: 1,
            selected: [],
          },
        ],
      },
    },
  },

  {
    id: "sorcerer",
    name: i18n.t("classes.sorcerer"),
    icon: "SorcererIcon",
    description: i18n.t("character_creation.classes.sorcerer.description"),
    classFeatures: {
      hitDice: {
        description: `1d6 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `7 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d6 + 1 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.charisma"), i18n.t("stats.constitution")],
      weapons: [
        i18n.t("proficiencies.daggers"),
        i18n.t("proficiencies.darts"),
        i18n.t("proficiencies.slings"),
        i18n.t("proficiencies.quarterstaffs"),
        i18n.t("proficiencies.light_crossbows"),
      ],
      languages: [i18n.t("languages.draconic")],
      equipment: [`2 ${i18n.t("proficiencies.daggers")}`],
      spellcastingAbility: i18n.t("stats.charisma"),
      spellSaveDC: i18n.t("character_creation.classes.sorcerer.spell_save_dc"),
      spellAttackModifier: i18n.t(
        "character_creation.classes.sorcerer.spell_attack_modifier"
      ),
      availableSpells: {
        cantrips: [
          "acid-splash",
          "chill-touch",
          "dancing-lights",
          "fire-bolt",
          "light",
          "mage-hand",
          "mending",
          "message",
          "minor-illusion",
          "prestidigitation",
          "ray-of-frost",
          "shocking-grasp",
          "true-strike",
        ],
        level1Spells: [
          "burning-hands",
          "charm-person",
          "color-spray",
          "comprehend-languages",
          "detect-magic",
          "disguise-self",
          "expeditious-retreat",
          "false-life",
          "feather-fall",
          "fog-cloud",
          "jump",
          "mage-armor",
          "magic-missile",
          "shield",
          "silent-image",
          "sleep",
          "thunderwave",
        ],
        level2Spells: [
          "alter-self",
          "blindness-or-deafness",
          "blur",
          "darkness",
          "darkvision",
          "detect-thoughts",
          "enhance-ability",
          "enlarge-or-reduce",
          "gust-of-wind",
          "hold-person",
          "invisibility",
          "knock",
          "levitate",
          "mirror-image",
          "misty-step",
          "scorching-ray",
          "see-invisibility",
          "shatter",
          "spider-climb",
          "suggestion",
          "web",
        ],
        level3Spells: [
          "blink",
          "clairvoyance",
          "daylight",
          "dispel-magic",
          "fear",
          "fireball",
          "fly",
          "gaseous-form",
          "haste",
          "hypnotic-pattern",
          "lightning-bolt",
          "major-image",
          "protection-from-energy",
          "sleet-storm",
          "slow",
          "stinking-cloud",
          "tongues",
          "water-breathing",
          "water-walk",
        ],
        level4Spells: [
          "banishment",
          "blight",
          "confusion",
          "dimension-door",
          "dominate-beast",
          "greater-invisibility",
          "ice-storm",
          "polymorph",
          "stoneskin",
          "wall-of-fire",
        ],
        level5Spells: [
          "cloudkill",
          "cone-of-cold",
          "creation",
          "dominate-person",
          "hold-monster",
          "insect-plague",
          "seeming",
          "telekinesis",
          "teleportation-circle",
          "wall-of-stone",
        ],
        level6Spells: [
          "chain-lightning",
          "circle-of-death",
          "disintegrate",
          "eyebite",
          "globe-of-invulnerability",
          "mass-suggestion",
          "move-earth",
          "sunbeam",
          "true-seeing",
        ],
        level7Spells: [
          "delayed-blast-fireball",
          "etherealness",
          "finger-of-death",
          "fire-storm",
          "plane-shift",
          "prismatic-spray",
          "reverse-gravity",
          "teleport",
        ],
        level8Spells: [
          "dominate-monster",
          "earthquake",
          "incendiary-cloud",
          "power-word-stun",
          "sunburst",
        ],
        level9Spells: [
          "gate",
          "meteor-swarm",
          "power-word-kill",
          "time-stop",
          "wish",
        ],
      },
      levels: {
        level1: {
          proficiencyBonus: 2,
          sorceryPoints: 0,
          spellSlots: {
            level1: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.spellcasting.name"
              ),
              description: i18n.t(
                "character_creation.classes.sorcerer.spellcasting.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.sorcerer.spellcasting.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.dragon_ancestor.name"
              ),
              advantages: [
                i18n.t(
                  "character_creation.classes.sorcerer.dragon_ancestor.advantage"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.sorcerer.dragon_ancestor.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.draconic_resilience.name"
              ),
              armorClass: {
                description: i18n.t(
                  "character_creation.classes.sorcerer.draconic_resilience.armor_class"
                ),
              },
              bonuses: [
                i18n.t(
                  "character_creation.classes.sorcerer.draconic_resilience.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.sorcerer.draconic_resilience.description"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          sorceryPoints: 2,
          spellSlots: {
            level1: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.font_of_magic.name"
              ),
              description: i18n.t(
                "character_creation.classes.sorcerer.font_of_magic.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.sorcerer.font_of_magic.description_list"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1"],
              amount: 1,
              selected: [],
            },
          },
        },
        level3: {
          proficiencyBonus: 2,
          sorceryPoints: 3,
          spellSlots: {
            level1: 4,
            level2: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.metamagic.name_1"
              ),
              description: i18n.t(
                "character_creation.classes.sorcerer.metamagic.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.sorcerer.metamagic.description_list"
              ),
              descriptionAfter: i18n.t(
                "character_creation.classes.sorcerer.metamagic.description_after"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2"],
              amount: 1,
              selected: [],
            },
          },
        },
        level4: {
          proficiencyBonus: 2,
          sorceryPoints: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
            spells: {
              choices: ["level1", "level2"],
              amount: 1,
              selected: [],
            },
          },
        },
        level5: {
          proficiencyBonus: 3,
          sorceryPoints: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 2,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3"],
              amount: 1,
              selected: [],
            },
          },
        },
        level6: {
          proficiencyBonus: 3,
          sorceryPoints: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.elemental_affinity.name"
              ),
              description: i18n.t(
                "character_creation.classes.sorcerer.elemental_affinity.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3"],
              amount: 1,
              selected: [],
            },
          },
        },
        level7: {
          proficiencyBonus: 3,
          sorceryPoints: 7,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 1,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 1,
              selected: [],
            },
          },
        },
        level8: {
          proficiencyBonus: 3,
          sorceryPoints: 8,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 1,
              selected: [],
            },
          },
        },
        level9: {
          proficiencyBonus: 4,
          sorceryPoints: 9,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 1,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
          },
        },
        level10: {
          proficiencyBonus: 4,
          sorceryPoints: 10,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.metamagic.name_2"
              ),
              bonuses: [
                i18n.t("character_creation.classes.sorcerer.metamagic.bonus"),
              ],
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
          },
        },
        level11: {
          proficiencyBonus: 4,
          sorceryPoints: 11,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
              ],
              amount: 1,
              selected: [],
            },
          },
        },
        level12: {
          proficiencyBonus: 4,
          sorceryPoints: 12,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          sorceryPoints: 13,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
              ],
              amount: 1,
              selected: [],
            },
          },
        },
        level14: {
          proficiencyBonus: 5,
          sorceryPoints: 14,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.dragon_wings.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.bonus_action")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.sorcerer.dragon_wings.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.sorcerer.dragon_wings.description"
              ),
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          sorceryPoints: 15,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
              ],
              amount: 1,
              selected: [],
            },
          },
        },
        level16: {
          proficiencyBonus: 5,
          sorceryPoints: 16,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          sorceryPoints: 17,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.metamagic.name_3"
              ),
              bonuses: [
                i18n.t("character_creation.classes.sorcerer.metamagic.bonus"),
              ],
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
                "level9",
              ],
              amount: 1,
              selected: [],
            },
          },
        },
        level18: {
          proficiencyBonus: 6,
          sorceryPoints: 18,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.draconic_presence.name"
              ),
              activationTime: `1 ${i18n.t("general_labels.action")}`,
              sorceryPointsNeeded: 5,
              range: `12 ${i18n.t("general_labels.squares")}`,
              duration: `1 ${i18n.t("durations.minute")}`,
              description: i18n.t(
                "character_creation.classes.sorcerer.draconic_presence.description"
              ),
            },
          ],
        },
        level19: {
          proficiencyBonus: 6,
          sorceryPoints: 19,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
        },
        level20: {
          proficiencyBonus: 6,
          sorceryPoints: 20,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 2,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.sorcerer.sorcerous_restoration.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.sorcerer.sorcerous_restoration.bonus"
                ),
              ],
            },
          ],
        },
      },
    },
    bonuses: {
      skills: {
        choices: [
          i18n.t("skills.arcana"),
          i18n.t("skills.deception"),
          i18n.t("skills.insight"),
          i18n.t("skills.intimidation"),
          i18n.t("skills.persuasion"),
          i18n.t("skills.religion"),
        ],
        amount: 2,
        selected: [],
      },
      dragonAncestors: {
        choices: [
          {
            dragon: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.black.name"
            ),
            damageType: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.black.damage_type"
            ),
          },
          {
            dragon: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.blue.name"
            ),
            damageType: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.blue.damage_type"
            ),
          },
          {
            dragon: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.brass.name"
            ),
            damageType: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.brass.damage_type"
            ),
          },
          {
            dragon: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.bronze.name"
            ),
            damageType: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.bronze.damage_type"
            ),
          },
          {
            dragon: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.copper.name"
            ),
            damageType: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.copper.damage_type"
            ),
          },
          {
            dragon: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.gold.name"
            ),
            damageType: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.gold.damage_type"
            ),
          },
          {
            dragon: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.green.name"
            ),
            damageType: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.green.damage_type"
            ),
          },
          {
            dragon: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.silver.name"
            ),
            damageType: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.silver.damage_type"
            ),
          },
          {
            dragon: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.white.name"
            ),
            damageType: i18n.t(
              "character_creation.classes.sorcerer.dragon_ancestor.dragons.white.damage_type"
            ),
          },
        ],
        amount: 1,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [
              [i18n.t("character_creation.classes.sorcerer.light_crossbow")],
              ["simple_weapons"],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [
                i18n.t("character_creation.classes.sorcerer.arcane_focus"),
                i18n.t("character_creation.classes.sorcerer.component_pouch"),
              ],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [{ pack: "dungeoneers_pack" }, { pack: "explorers_pack" }],
            ],
            amount: 1,
            selected: [],
          },
        ],
      },
      cantrips: {
        amount: 4,
        selected: [],
      },
      level1Spells: {
        amount: 2,
        selected: [],
      },
    },
  },

  {
    id: "warlock",
    name: i18n.t("classes.warlock"),
    icon: "WarlockIcon",
    description: i18n.t("character_creation.classes.warlock.description"),
    classFeatures: {
      hitDice: {
        description: `1d8 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `8 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d8 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.charisma"), i18n.t("stats.wisdom")],
      weapons: ["simple_weapons"],
      armor: [i18n.t("proficiencies.light_armor")],
      equipment: [
        `2 ${i18n.t("proficiencies.daggers")}`,
        i18n.t("armors.leather"),
      ],
      spellcastingAbility: i18n.t("stats.charisma"),
      spellSaveDC: i18n.t("character_creation.classes.warlock.spell_save_dc"),
      spellAttackModifier: i18n.t(
        "character_creation.classes.warlock.spell_attack_modifier"
      ),
      availableSpells: {
        cantrips: [
          "chill-touch",
          "mage-hand",
          "minor-illusion",
          "prestidigitation",
          "true-strike",
        ],
        level1Spells: [
          "burning-hands",
          "charm-person",
          "command",
          "comprehend-languages",
          "expeditious-retreat",
          "illusory-script",
          "protection-from-evil-and-good",
          "unseen-servant",
        ],
        level2Spells: [
          "blindness-or-deafness",
          "darkness",
          "enthrall",
          "hold-person",
          "invisibility",
          "mirror-image",
          "misty-step",
          "ray-of-enfeeblement",
          "scorching-ray",
          "shatter",
          "spider-climb",
          "suggestion",
        ],
        level3Spells: [
          "dispel-magic",
          "fear",
          "fireball",
          "fly",
          "gaseous-form",
          "hypnotic-pattern",
          "magic-circle",
          "major-image",
          "remove-curse",
          "stinking-cloud",
          "tongues",
          "vampiric-touch",
        ],
        level4Spells: [
          "banishment",
          "blight",
          "dimension-door",
          "fire-shield",
          "hallucinatory-terrain",
          "wall-of-fire",
        ],
        level5Spells: [
          "contact-other-plane",
          "dream",
          "flame-strike",
          "hallow",
          "hold-monster",
          "scrying",
        ],
        level6Spells: [
          "circle-of-death",
          "conjure-fey",
          "create-undead",
          "eyebite",
          "flesh-to-stone",
          "mass-suggestion",
          "true-seeing",
        ],
        level7Spells: [
          "etherealness",
          "finger-of-death",
          "forcecage",
          "plane-shift",
        ],
        level8Spells: [
          "demiplane",
          "dominate-monster",
          "feeblemind",
          "glibness",
          "power-word-stun",
        ],
        level9Spells: [
          "astral-projection",
          "foresight",
          "imprisonment",
          "power-word-kill",
          "true-polymorph",
        ],
      },
      levels: {
        level1: {
          proficiencyBonus: 2,
          invocationsKnown: 0,
          spellSlots: {
            level1: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.pact_magic.name"
              ),
              description: i18n.t(
                "character_creation.classes.warlock.pact_magic.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.warlock.pact_magic.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.warlock.dark_ones_blessing.name"
              ),
              description: i18n.t(
                "character_creation.classes.warlock.dark_ones_blessing.description"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          invocationsKnown: 2,
          spellSlots: {
            level1: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.eldritch_invocations.name"
              ),
              description: i18n.t(
                "character_creation.classes.warlock.eldritch_invocations.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1"],
              amount: 1,
              selected: [],
            },
          },
        },
        level3: {
          proficiencyBonus: 2,
          invocationsKnown: 2,
          spellSlots: {
            level2: 2,
          },
          features: [
            {
              name: i18n.t("character_creation.classes.warlock.pact_boon.name"),
              description: i18n.t(
                "character_creation.classes.warlock.pact_boon.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.warlock.pact_boon.description_list"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2"],
              amount: 1,
              selected: [],
            },
          },
        },
        level4: {
          proficiencyBonus: 2,
          invocationsKnown: 2,
          spellSlots: {
            level2: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
            spells: {
              choices: ["level1", "level2"],
              amount: 1,
              selected: [],
            },
          },
        },
        level5: {
          proficiencyBonus: 3,
          invocationsKnown: 3,
          spellSlots: {
            level3: 2,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3"],
              amount: 1,
              selected: [],
            },
          },
        },
        level6: {
          proficiencyBonus: 3,
          invocationsKnown: 3,
          spellSlots: {
            level3: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.dark_ones_own_luck.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.warlock.dark_ones_own_luck.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.warlock.dark_ones_own_luck.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3"],
              amount: 1,
              selected: [],
            },
          },
        },
        level7: {
          proficiencyBonus: 3,
          invocationsKnown: 4,
          spellSlots: {
            level4: 2,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 1,
              selected: [],
            },
          },
        },
        level8: {
          proficiencyBonus: 3,
          invocationsKnown: 4,
          spellSlots: {
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 1,
              selected: [],
            },
          },
        },
        level9: {
          proficiencyBonus: 4,
          invocationsKnown: 5,
          spellSlots: {
            level5: 2,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
          },
        },
        level10: {
          proficiencyBonus: 4,
          invocationsKnown: 5,
          spellSlots: {
            level5: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.fiendish_resilience.name"
              ),
              description: i18n.t(
                "character_creation.classes.warlock.fiendish_resilience.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.warlock.fiendish_resilience.description_list"
              ),
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
          },
        },
        level11: {
          proficiencyBonus: 4,
          invocationsKnown: 5,
          spellSlots: {
            level5: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.mystic_arcanum.name_1"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.warlock.mystic_arcanum.bonus_1"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.warlock.mystic_arcanum.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
            level6Spell: {
              amount: 1,
              selected: [],
            },
          },
        },
        level12: {
          proficiencyBonus: 4,
          invocationsKnown: 6,
          spellSlots: {
            level5: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
        },
        level13: {
          proficiencyBonus: 5,
          invocationsKnown: 6,
          spellSlots: {
            level5: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.mystic_arcanum.name_2"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.warlock.mystic_arcanum.bonus_2"
                ),
              ],
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
            level7Spell: {
              amount: 1,
              selected: [],
            },
          },
        },
        level14: {
          proficiencyBonus: 5,
          invocationsKnown: 6,
          spellSlots: {
            level5: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.hurl_through_hell.name"
              ),
              damage: {
                description: i18n.t(
                  "character_creation.classes.warlock.hurl_through_hell.damage"
                ),
              },
              duration: {
                description: i18n.t("general_labels.end_of_your_next_turn"),
              },
              description: i18n.t(
                "character_creation.classes.warlock.hurl_through_hell.description"
              ),
            },
          ],
        },
        level15: {
          proficiencyBonus: 5,
          invocationsKnown: 7,
          spellSlots: {
            level5: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.mystic_arcanum.name_3"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.warlock.mystic_arcanum.bonus_3"
                ),
              ],
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
            level8Spell: {
              amount: 1,
              selected: [],
            },
          },
        },
        level16: {
          proficiencyBonus: 5,
          invocationsKnown: 7,
          spellSlots: {
            level5: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
        },
        level17: {
          proficiencyBonus: 6,
          invocationsKnown: 7,
          spellSlots: {
            level5: 4,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.mystic_arcanum.name_4"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.warlock.mystic_arcanum.bonus_4"
                ),
              ],
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
            level9Spell: {
              amount: 1,
              selected: [],
            },
          },
        },
        level18: {
          proficiencyBonus: 6,
          invocationsKnown: 8,
          spellSlots: {
            level5: 4,
          },
        },
        level19: {
          proficiencyBonus: 6,
          invocationsKnown: 8,
          spellSlots: {
            level5: 4,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_5"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 1,
              selected: [],
            },
          },
        },
        level20: {
          proficiencyBonus: 6,
          invocationsKnown: 8,
          spellSlots: {
            level5: 4,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.warlock.eldritch_master.name"
              ),
              activationTime: `1 ${i18n.t("durations.minute")}`,
              bonuses: [
                i18n.t(
                  "character_creation.classes.warlock.eldritch_master.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.warlock.eldritch_master.description"
              ),
            },
          ],
        },
      },
    },
    bonuses: {
      skills: {
        choices: [
          i18n.t("skills.arcana"),
          i18n.t("skills.deception"),
          i18n.t("skills.history"),
          i18n.t("skills.intimidation"),
          i18n.t("skills.investigation"),
          i18n.t("skills.nature"),
          i18n.t("skills.religion"),
        ],
        amount: 2,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [
              [i18n.t("character_creation.classes.warlock.light_crossbow")],
              ["simple_weapons"],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [["simple_weapons"]],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [
                i18n.t("character_creation.classes.warlock.arcane_focus"),
                i18n.t("character_creation.classes.warlock.component_pouch"),
              ],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [{ pack: "dungeoneers_pack" }, { pack: "scholars_pack" }],
            ],
            amount: 1,
            selected: [],
          },
        ],
      },
      cantrips: {
        amount: 2,
        selected: [],
      },
      level1Spells: {
        amount: 2,
        selected: [],
      },
    },
  },

  {
    id: "wizard",
    name: i18n.t("classes.wizard"),
    icon: "WizardIcon",
    description: i18n.t("character_creation.classes.wizard.description"),
    classFeatures: {
      hitDice: {
        description: `1d6 ${i18n.t("general_labels.per_level")}`,
      },
      hitPointsAtFirstLevel: {
        description: `6 + ${i18n.t("stats.labels.constitution_modifier")}`,
      },
      hitPointsAtHigherLevels: {
        description: `1d6 + ${i18n.t(
          "stats.labels.constitution_modifier"
        )} ${i18n.t("general_labels.per_level")}`,
      },
      savingThrows: [i18n.t("stats.intelligence"), i18n.t("stats.wisdom")],
      weapons: [
        i18n.t("proficiencies.daggers"),
        i18n.t("proficiencies.darts"),
        i18n.t("proficiencies.slings"),
        i18n.t("proficiencies.quarterstaffs"),
        i18n.t("proficiencies.light_crossbows"),
      ],
      equipment: [i18n.t("character_creation.classes.wizard.spellbook")],
      spellcastingAbility: i18n.t("stats.intelligence"),
      spellSaveDC: i18n.t("character_creation.classes.wizard.spell_save_dc"),
      spellAttackModifier: i18n.t(
        "character_creation.classes.wizard.spell_attack_modifier"
      ),
      availableSpells: {
        cantrips: [
          "acid-splash",
          "chill-touch",
          "dancing-lights",
          "fire-bolt",
          "light",
          "mage-hand",
          "mending",
          "message",
          "minor-illusion",
          "prestidigitation",
          "ray-of-frost",
          "shocking-grasp",
        ],
        level1Spells: [
          "alarm",
          "burning-hands",
          "charm-person",
          "color-spray",
          "comprehend-languages",
          "detect-magic",
          "disguise-self",
          "expeditious-retreat",
          "false-life",
          "feather-fall",
          "floating-disk",
          "fog-cloud",
          "grease",
          "hideous-laughter",
          "identify",
          "illusory-script",
          "jump",
          "longstrider",
          "mage-armor",
          "magic-missile",
          "protection-from-evil-and-good",
          "shield",
          "silent-image",
          "sleep",
          "thunderwave",
          "unseen-servant",
        ],
        level2Spells: [
          "acid-arrow",
          "alter-self",
          "arcane-lock",
          "arcanists-magic-aura",
          "blindness-or-deafness",
          "blur",
          "continual-flame",
          "darkness",
          "darkvision",
          "detect-thoughts",
          "enlarge-or-reduce",
          "flaming-sphere",
          "gentle-repose",
          "gust-of-wind",
          "hold-person",
          "invisibility",
          "knock",
          "levitate",
          "locate-object",
          "magic-mouth",
          "magic-weapon",
          "mirror-image",
          "misty-step",
          "ray-of-enfeeblement",
          "rope-trick",
          "scorching-ray",
          "see-invisibility",
          "shatter",
          "spider-climb",
          "suggestion",
          "web",
        ],
        level3Spells: [
          "animate-dead",
          "bestow-curse",
          "blink",
          "clairvoyance",
          "dispel-magic",
          "fear",
          "fireball",
          "fly",
          "gaseous-form",
          "glyph-of-warding",
          "haste",
          "hypnotic-pattern",
          "lightning-bolt",
          "magic-circle",
          "major-image",
          "nondetection",
          "phantom-steed",
          "protection-from-energy",
          "remove-curse",
          "sending",
          "sleet-storm",
          "slow",
          "stinking-cloud",
          "tiny-hut",
          "tongues",
          "vampiric-touch",
          "water-breathing",
        ],
        level4Spells: [
          "arcane-eye",
          "banishment",
          "black-tentacles",
          "blight",
          "confusion",
          "conjure-minor-elementals",
          "control-water",
          "dimension-door",
          "fabricate",
          "faithful-hound",
          "fire-shield",
          "greater-invisibility",
          "hallucinatory-terrain",
          "ice-storm",
          "locate-creature",
          "phantasmal-killer",
          "polymorph",
          "private-sanctum",
          "resilient-sphere",
          "secret-chest",
          "stone-shape",
          "stoneskin",
          "wall-of-fire",
        ],
        level5Spells: [
          "arcane-hand",
          "cloudkill",
          "cone-of-cold",
          "conjure-elemental",
          "contact-other-plane",
          "creation",
          "dominate-person",
          "dream",
          "geas",
          "hold-monster",
          "legend-lore",
          "mislead",
          "modify-memory",
          "passwall",
          "planar-binding",
          "scrying",
          "seeming",
          "telekinesis",
          "telepathic-bond",
          "teleportation-circle",
          "wall-of-force",
          "wall-of-stone",
        ],
        level6Spells: [
          "chain-lightning",
          "circle-of-death",
          "contingency",
          "create-undead",
          "disintegrate",
          "eyebite",
          "flesh-to-stone",
          "freezing-sphere",
          "globe-of-invulnerability",
          "guards-and-wards",
          "instant-summons",
          "irresistable-dance",
          "magic-jar",
          "mass-suggestion",
          "move-earth",
          "programmed-illusion",
          "sunbeam",
          "true-seeing",
          "wall-of-ice",
        ],
        level7Spells: [
          "delayed-blast-fireball",
          "etherealness",
          "finger-of-death",
          "forcecage",
          "magnificent-mansion",
          "plane-shift",
          "prismatic-spray",
          "reverse-gravity",
          "sequester",
          "simulacrum",
          "symbol",
          "teleport",
        ],
        level8Spells: [
          "antimagic-field",
          "antipathy-or-sympathy",
          "clone",
          "control-weather",
          "demiplane",
          "dominate-monster",
          "feeblemind",
          "incendiary-cloud",
          "maze",
          "mind-blank",
          "power-word-stun",
          "sunburst",
        ],
        level9Spells: [
          "astral-projection",
          "foresight",
          "gate",
          "imprisonment",
          "meteor-swarm",
          "power-word-kill",
          "prismatic-wall",
          "shapechange",
          "time-stop",
          "true-polymorph",
          "weird",
          "wish",
        ],
      },
      levels: {
        level1: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.wizard.spellcasting.name"
              ),
              description: i18n.t(
                "character_creation.classes.wizard.spellcasting.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.wizard.spellcasting.description_list"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.wizard.your_spellbook.name"
              ),
              description: i18n.t(
                "character_creation.classes.wizard.your_spellbook.description"
              ),
            },
            {
              name: i18n.t(
                "character_creation.classes.wizard.arcane_recovery.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.wizard.arcane_recovery.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.wizard.arcane_recovery.description"
              ),
            },
          ],
        },
        level2: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.wizard.arcane_tradition.name"
              ),
              description: i18n.t(
                "character_creation.classes.wizard.arcane_tradition.description"
              ),
              descriptionList: i18n.t(
                "character_creation.classes.wizard.arcane_tradition.description_list"
              ),
            },
            {
              name: `2 ${i18n.t("general_labels.arcane_tradition_features")}`,
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
            spells: {
              choices: ["level1"],
              amount: 2,
              selected: [],
            },
          },
        },
        level3: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 4,
            level2: 2,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2"],
              amount: 2,
              selected: [],
            },
          },
        },
        level4: {
          proficiencyBonus: 2,
          spellSlots: {
            level1: 4,
            level2: 3,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_1"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
            spells: {
              choices: ["level1", "level2"],
              amount: 2,
              selected: [],
            },
          },
        },
        level5: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 2,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3"],
              amount: 2,
              selected: [],
            },
          },
        },
        level6: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
          },
          features: [
            {
              name: `1 ${i18n.t("general_labels.arcane_tradition_feature")}`,
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3"],
              amount: 2,
              selected: [],
            },
          },
        },
        level7: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 1,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 2,
              selected: [],
            },
          },
        },
        level8: {
          proficiencyBonus: 3,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 2,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_2"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4"],
              amount: 2,
              selected: [],
            },
          },
        },
        level9: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 1,
          },
          bonuses: {
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 2,
              selected: [],
            },
          },
        },
        level10: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
          },
          features: [
            {
              name: `1 ${i18n.t("general_labels.arcane_tradition_feature")}`,
            },
          ],
          bonuses: {
            cantrips: {
              amount: 1,
              selected: [],
            },
            spells: {
              choices: ["level1", "level2", "level3", "level4", "level5"],
              amount: 2,
              selected: [],
            },
          },
        },
        level11: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
        level12: {
          proficiencyBonus: 4,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_3"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
        level13: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
        level14: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
          },
          features: [
            {
              name: `1 ${i18n.t("general_labels.arcane_tradition_feature")}`,
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
        level15: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
        level16: {
          proficiencyBonus: 5,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
        level17: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 2,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
                "level9",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
        level18: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 1,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.wizard.spell_mastery.name"
              ),
              bonuses: [
                i18n.t("character_creation.classes.wizard.spell_mastery.bonus"),
              ],
              description: i18n.t(
                "character_creation.classes.wizard.spell_mastery.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
                "level9",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
        level19: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 1,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.ability_score_improvement.name_4"
              ),
              abilityScore: 2,
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
                "level9",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
        level20: {
          proficiencyBonus: 6,
          spellSlots: {
            level1: 4,
            level2: 3,
            level3: 3,
            level4: 3,
            level5: 3,
            level6: 2,
            level7: 2,
            level8: 1,
            level9: 1,
          },
          features: [
            {
              name: i18n.t(
                "character_creation.classes.wizard.signature_spells.name"
              ),
              bonuses: [
                i18n.t(
                  "character_creation.classes.wizard.signature_spells.bonus"
                ),
              ],
              description: i18n.t(
                "character_creation.classes.wizard.signature_spells.description"
              ),
            },
          ],
          bonuses: {
            spells: {
              choices: [
                "level1",
                "level2",
                "level3",
                "level4",
                "level5",
                "level6",
                "level7",
                "level8",
                "level9",
              ],
              amount: 2,
              selected: [],
            },
          },
        },
      },
    },
    bonuses: {
      skills: {
        choices: [
          i18n.t("skills.arcana"),
          i18n.t("skills.history"),
          i18n.t("skills.insight"),
          i18n.t("skills.investigation"),
          i18n.t("skills.medicine"),
          i18n.t("skills.religion"),
        ],
        amount: 2,
        selected: [],
      },
      equipment: {
        choices: [
          {
            choices: [
              [
                i18n.t("proficiencies.dagger"),
                i18n.t("proficiencies.quarterstaff"),
              ],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [
              [
                i18n.t("character_creation.classes.wizard.arcane_focus"),
                i18n.t("character_creation.classes.wizard.component_pouch"),
              ],
            ],
            amount: 1,
            selected: [],
          },
          {
            choices: [[{ pack: "explorers_pack" }, { pack: "scholars_pack" }]],
            amount: 1,
            selected: [],
          },
        ],
      },
      cantrips: {
        amount: 3,
        selected: [],
      },
      level1Spells: {
        amount: 6,
        selected: [],
      },
    },
  },
];

export default classes;
