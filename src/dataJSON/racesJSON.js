import i18n from "@/i18n";

/*
  Available Racial Traits:
    - stats
      - charisma
      - constitution
      - dexterity
      - intelligence
      - strength
      - wisdom
    - skills
      - athletics (str)
      - acrobatics (dex)
      - sleightOfHand (dex)
      - stealth (dex)
      - arcana (int)
      - history (int)
      - investigation (int)
      - nature (int)
      - religion (int)
      - animalHandling (wis)
      - insight (wis)
      - medicine (wis)
      - perception (wis)
      - survival (wis)
      - deception (cha)
      - intimidation (cha)
      - performance (cha)
      - persuasion (cha)
    - speed
    - languages
      - common
      - elvish
      - giant
      - gnomish
      - goblin
      - halfling
      - orc
      - abyssal
      - celestial
      - draconic
      - deepSpeech
      - infernal
      - primordial
      - sylvan
      - undercommon
    - resistances/immunities/advantages/disadvantages
      - acid
      - bludgeoning
      - cold
      - fire
      - force
      - lightning
      - necrotic
      - piercing
      - poison
      - psychic
      - radiant
      - slashing
      - thunder
    - spells
      - spellID
    - general
      - title
      - value
*/

// TODO:
// ! Updated attacks that use "stats.abbreviated" (Import from class/stats?)  Have it say something like: "stats.abbreviated" || importedValue
// ! Create links for spells?

const races = [
  {
    id: 1,
    name: i18n.t("races.aarakocra"),
    icon: "Aarakocra",
    racialTraits: {
      stats: {
        dexterity: 2,
        wisdom: 1,
      },
      speed: `5 ${i18n.t("general_labels.squares")}`,
      languages: [i18n.t("languages.common")],
      general: [
        {
          title: i18n.t("racial_traits.flight"),
          value: `10 ${i18n.t("general_labels.squares")}`,
        },
        {
          title: i18n.t("racial_traits.talons"),
          value: `1d4 + ${i18n.t("stats.abbreviated.strength")}`,
        },
      ],
    },
  },

  {
    id: 2,
    name: i18n.t("races.aasimar"),
    icon: "Aasimar",
    racialTraits: {
      stats: {
        charisma: 2,
        wisdom: 2,
      },
      skills: {
        perception: 2,
      },
      languages: [i18n.t("languages.common"), i18n.t("languages.celestial")],
      resistances: [
        i18n.t("damage_types.acid"),
        i18n.t("damage_types.cold"),
        i18n.t("damage_types.lightning"),
        i18n.t("damage_types.thunder"),
      ],
      spells: [{ id: null, name: i18n.t("spells.daylight.name") }], // TODO Get ID (Spell: Daylight)
      speed: `6 ${i18n.t("general_labels.squares")}`,
      general: [
        {
          title: i18n.t("racial_traits.dark_vision"),
          value: `12 ${i18n.t("general_labels.squares")}`,
        },
      ],
    },
    bonuses: {
      languages: {
        choices: [
          i18n.t("languages.draconic"),
          i18n.t("languages.dwarvish"),
          i18n.t("languages.elvish"),
          i18n.t("languages.gnomish"),
          i18n.t("languages.halfling"),
          i18n.t("languages.sylvan"),
        ],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 3,
    name: i18n.t("races.bugbear"),
    icon: "Bugbear",
    racialTraits: {
      stats: {
        strength: 2,
        dexterity: 1,
      },
      speed: `6 ${i18n.t("general_labels.squares")}`,
      languages: [i18n.t("languages.common"), i18n.t("languages.goblin")],
      proficiencies: [
        i18n.t("proficiencies.medium_armor"),
        i18n.t("proficiencies.shields"),
      ],
      general: [
        {
          title: i18n.t("racial_traits.brute_force.title"),
          value: i18n.t("racial_traits.brute_force.description"),
          description: true,
        },
        {
          title: i18n.t("racial_traits.dark_vision"),
          value: `12 ${i18n.t("general_labels.squares")}`,
        },
        { title: i18n.t("racial_traits.surprise_attack"), value: "+2d6" },
      ],
    },
  },

  {
    id: 4,
    name: i18n.t("races.centaur"),
    icon: "Centaur",
    racialTraits: {
      stats: {
        strength: 2,
        wisdom: 1,
      },
      speed: `8 ${i18n.t("general_labels.squares")}`,
      languages: [i18n.t("languages.common"), i18n.t("languages.sylvan")],
      advantages: [i18n.t("effects.charmed")],
      general: [
        {
          title: i18n.t("racial_traits.charge.title"),
          value: i18n.t("racial_traits.charge.description"),
          description: true,
        },
        {
          title: i18n.t("racial_traits.equine_build.title"),
          value: i18n.t("racial_traits.equine_build.description"),
          description: true,
        },
        {
          title: i18n.t("racial_traits.fey_ancestry.title"),
          value: i18n.t("racial_traits.fey_ancestry.description"),
          description: true,
        },
        {
          title: i18n.t("racial_traits.hooves"),
          value: `1d4 + ${i18n.t("stats.abbreviated.strength")}`,
        },
      ],
    },
    bonuses: {
      skills: {
        choices: [
          i18n.t("skills.animal_handling"),
          i18n.t("skills.medicine"),
          i18n.t("skills.nature"),
          i18n.t("skills.survival"),
        ],
        amount: 1,
        selected: {},
      },
    },
  },

  {
    id: 5,
    name: i18n.t("races.changeling"),
    icon: "Changeling",
    racialTraits: {
      stats: {
        charisma: 2,
      },
      speed: `6 ${i18n.t("general_labels.squares")}`,
      languages: [i18n.t("languages.common")],
      general: [
        {
          title: i18n.t("racial_traits.shape_changer.title"),
          value: i18n.t("racial_traits.shape_changer.description"),
          description: true,
        },
      ],
    },
    bonuses: {
      stats: {
        choices: ["all"],
        amount: 1,
        selected: {},
      },
      languages: {
        choices: ["all"],
        amount: 2,
        selected: [],
      },
    },
  },

  {
    id: 6,
    name: i18n.t("races.dragonborn"),
    icon: "Dragonborn",
    racialTraits: {
      stats: {
        strength: 2,
        charisma: 1,
      },
      speed: `6 ${i18n.t("general_labels.squares")}`,
      languages: [i18n.t("languages.common"), i18n.t("languages.draconic")],
      resistances: [i18n.t("racial_traits.draconic_ancestry.resistance")], // TODO: Figure out a way to display this after their draconic ancestry selection
    },
    bonuses: {
      general: {
        label: i18n.t("racial_traits.draconic_ancestry.label"),
        displayType: "list",
        choices: [
          [
            i18n.t("racial_traits.draconic_ancestry.black.title"),
            i18n.t("racial_traits.draconic_ancestry.black.value"),
            `1x6 ${i18n.t("damage_types.line")}`,
          ],
          [
            i18n.t("racial_traits.draconic_ancestry.blue.title"),
            i18n.t("racial_traits.draconic_ancestry.blue.value"),
            `1x6 ${i18n.t("damage_types.line")}`,
          ],
          [
            i18n.t("racial_traits.draconic_ancestry.brass.title"),
            i18n.t("racial_traits.draconic_ancestry.brass.value"),
            `1x6 ${i18n.t("damage_types.line")}`,
          ],
          [
            i18n.t("racial_traits.draconic_ancestry.bronze.title"),
            i18n.t("racial_traits.draconic_ancestry.bronze.value"),
            `1x6 ${i18n.t("damage_types.line")}`,
          ],
          [
            i18n.t("racial_traits.draconic_ancestry.copper.title"),
            i18n.t("racial_traits.draconic_ancestry.copper.value"),
            `1x6 ${i18n.t("damage_types.line")}`,
          ],
          [
            i18n.t("racial_traits.draconic_ancestry.gold.title"),
            i18n.t("racial_traits.draconic_ancestry.gold.value"),
            `3 ${i18n.t("damage_types.cone")}`,
          ],
          [
            i18n.t("racial_traits.draconic_ancestry.green.title"),
            i18n.t("racial_traits.draconic_ancestry.green.value"),
            `3 ${i18n.t("damage_types.cone")}`,
          ],
          [
            i18n.t("racial_traits.draconic_ancestry.red.title"),
            i18n.t("racial_traits.draconic_ancestry.red.value"),
            `3 ${i18n.t("damage_types.cone")}`,
          ],
          [
            i18n.t("racial_traits.draconic_ancestry.silver.title"),
            i18n.t("racial_traits.draconic_ancestry.silver.value"),
            `3 ${i18n.t("damage_types.cone")}`,
          ],
          [
            i18n.t("racial_traits.draconic_ancestry.white.title"),
            i18n.t("racial_traits.draconic_ancestry.white.value"),
            `3 ${i18n.t("damage_types.cone")}`,
          ],
        ],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 7,
    name: i18n.t("races.dwarf"),
    icon: "Dwarf",
    racialTraits: {
      stats: {
        constitution: 2,
      },
      speed: `5 ${i18n.t("general_labels.squares")}`,
      languages: [i18n.t("languages.common"), i18n.t("languages.dwarvish")],
      advantages: [i18n.t("damage_types.poison")],
      resistances: [i18n.t("damage_types.poison")],
      proficiencies: [
        i18n.t("proficiencies.battleaxe"),
        i18n.t("proficiencies.handaxe"),
        i18n.t("proficiencies.light_hammer"),
        i18n.t("proficiencies.warhammer"),
      ],
      general: [
        {
          title: i18n.t("racial_traits.dark_vision"),
          value: `12 ${i18n.t("general_labels.squares")}`,
        },
      ],
    },
    bonuses: {
      proficiencies: {
        choices: [
          i18n.t("tool_kits.artisan_tools"),
          i18n.t("tool_kits.herbalism_set"),
        ],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 8,
    name: i18n.t("races.elf"),
    icon: "Elf",
    racialTraits: {
      stats: {
        dexterity: 2,
      },
      speed: `6 ${i18n.t("general_labels.squares")}`,
      languages: [i18n.t("languages.common"), i18n.t("languages.elvish")],
      advantages: [i18n.t("effects.charmed")],
      proficiencies: [i18n.t("skills.perception")],
      general: [
        {
          title: i18n.t("racial_traits.fey_ancestry.title"),
          value: i18n.t("racial_traits.fey_ancestry.description"),
          description: true,
        },
        {
          title: i18n.t("racial_traits.trance.title"),
          value: i18n.t("racial_traits.trance.description"),
          description: true,
        },
      ],
    },
  },

  {
    id: 9,
    name: i18n.t("races.fairy"),
    icon: "Fairy",
    racialTraits: {
      stats: {
        dexterity: 2,
      },
      speed: `2 ${i18n.t("general_labels.squares")}`,
      languages: [
        i18n.t("languages.common"),
        i18n.t("languages.elvish"),
        i18n.t("languages.sylvan"),
      ],
      advantages: [i18n.t("effects.charmed")],
      disadvantages: [i18n.t("skills.athletics")],
      proficiencies: [i18n.t("skills.sleight_of_hand")],
      // TODO: Add invisibility spell at 3rd level
      general: [
        {
          title: i18n.t("racial_traits.dark_vision"),
          value: `12 ${i18n.t("general_labels.squares")}`,
        },
        {
          title: i18n.t("racial_traits.fey_ancestry.title"),
          value: i18n.t("racial_traits.fey_ancestry.description"),
          description: true,
        },
        {
          title: i18n.t("racial_traits.flight"),
          value: `6 ${i18n.t("general_labels.squares")}`,
        },
        {
          title: i18n.t("racial_traits.shrink.title"),
          value: i18n.t("racial_traits.shrink.description"),
          description: true,
        },
      ],
    },
  },

  {
    id: 10,
    name: i18n.t("races.genasi"),
    icon: "Genasi",
    racialTraits: {
      stats: {
        constitution: 2,
      },
      speed: `6 ${i18n.t("general_labels.squares")}`,
      languages: [i18n.t("languages.common"), i18n.t("languages.primordial")],
    },
    bonuses: {
      general: {
        label: i18n.t("racial_traits.genasi_subrace.label"),
        displayType: "list",
        choices: [
          [
            i18n.t("racial_traits.genasi_subrace.air"),
            `+1 ${i18n.t("stats.dexterity")}`,
            i18n.t("racial_traits.genasi_subrace.hold_breath"),
            `${i18n.t("general_labels.spell")}: ${i18n.t(
              "spells.levitate.name"
            )}`,
          ],
          [
            i18n.t("racial_traits.genasi_subrace.earth"),
            `+1 ${i18n.t("stats.strength")}`,
            i18n.t("racial_traits.genasi_subrace.difficult_terrain"),
            `${i18n.t("general_labels.spell")}: ${i18n.t(
              "spells.pass_without_trace.name"
            )}`,
          ],
          [
            i18n.t("racial_traits.genasi_subrace.fire"),
            `+1 ${i18n.t("stats.intelligence")}`,
            `12 ${i18n.t("general_labels.squares")} ${i18n.t(
              "racial_traits.dark_vision"
            )}`,
            `${i18n.t("damage_types.fire")} ${i18n.t(
              "general_labels.resistance"
            )}`,
            // TODO: Check for 3rd level spell
            `${i18n.t("general_labels.spell")}: ${i18n.t(
              "spells.produce_flame.name"
            )}`,
          ],
          [
            i18n.t("racial_traits.genasi_subrace.water"),
            `+1 ${i18n.t("stats.wisdom")}`,
            `${i18n.t("damage_types.acid")} ${i18n.t(
              "general_labels.resistance"
            )}`,
            i18n.t("racial_traits.genasi_subrace.air_and_water"),
            `6 ${i18n.t("general_labels.square")} ${i18n.t(
              "general_labels.swimming_speed"
            )}`,
            // TODO: Check for 2rd level spell
            `${i18n.t("general_labels.spell")}: ${i18n.t(
              "spells.shape_water.name"
            )}`,
          ],
        ],
        amount: 1,
        selected: [],
      },
    },
  },
];

export default races;
