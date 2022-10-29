import i18n from '@/i18n';

// TODO:
// ! Updated attacks that use "stats.abbreviated" (Import from class/stats?)  Have it say something like: "stats.abbreviated" || importedValue
// ^^^ THIS WILL BE DONE ON THE FEATURES & TRAITS PAGE

const races = [
  {
    id: 'aarakocra',
    name: i18n.global.t('races.aarakocra'),
    icon: 'AarakocraIcon',
    description: i18n.global.tm('racial_traits.descriptions.aarakocra.description'),
    racialTraits: {
      stats: {
        dexterity: 2,
        wisdom: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 5),
      languages: ['common'],
      general: [
        {
          title: i18n.global.t('racial_traits.flight'),
          value: i18n.global.t('general_labels.square', 10),
        },
        {
          title: i18n.global.t('racial_traits.talons'),
          value: `1d4 + ${i18n.global.t('stats.abbreviated.strength')}`,
        },
      ],
    },
  },

  {
    id: 'aasimar',
    name: i18n.global.t('races.aasimar'),
    icon: 'AasimarIcon',
    description: i18n.global.tm('racial_traits.descriptions.aasimar.description'),
    racialTraits: {
      stats: {
        charisma: 1,
        wisdom: 1,
      },
      languages: ['common'],
      resistances: [i18n.global.t('damage_types.radiant')],
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.radiant_flux.title'),
          value: i18n.global.t('racial_traits.radiant_flux.description'),
          description: true,
        },
      ],
    },
    bonuses: {
      languages: {
        choices: ['all'],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'bugbear',
    name: i18n.global.t('races.bugbear'),
    icon: 'BugbearIcon',
    description: i18n.global.tm('racial_traits.descriptions.bugbear.description'),
    racialTraits: {
      stats: {
        dexterity: 1,
        strength: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'goblin'],
      proficiencies: [i18n.global.t('skills.stealth')],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.long_limbed.title'),
          value: i18n.global.t('racial_traits.long_limbed.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.powerful_build.title'),
          value: i18n.global.t('racial_traits.powerful_build.description'),
          description: true,
        },
        { title: i18n.global.t('racial_traits.surprise_attack'), value: '+2d6' },
      ],
    },
  },

  {
    id: 'centaur',
    name: i18n.global.t('races.centaur'),
    icon: 'CentaurIcon',
    description: i18n.global.tm('racial_traits.descriptions.centaur.description'),
    racialTraits: {
      stats: {
        strength: 2,
        wisdom: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 8),
      languages: ['common', 'sylvan'],
      general: [
        {
          title: i18n.global.t('racial_traits.charge.title'),
          value: i18n.global.t('racial_traits.charge.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.equine_build.title'),
          value: i18n.global.t('racial_traits.equine_build.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.fey.title'),
          value: i18n.global.t('racial_traits.fey.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.hooves'),
          value: `1d4 + ${i18n.global.t('stats.abbreviated.strength')}`,
        },
      ],
    },
    bonuses: {
      skills: {
        choices: [
          i18n.global.t('skills.animal_handling'),
          i18n.global.t('skills.medicine'),
          i18n.global.t('skills.nature'),
          i18n.global.t('skills.survival'),
        ],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'changeling',
    name: i18n.global.t('races.changeling'),
    icon: 'ChangelingIcon',
    description: i18n.global.tm('racial_traits.descriptions.changeling.description'),
    racialTraits: {
      stats: {
        charisma: 2,
        dexterity: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common'],
      advantages: [i18n.global.t('effects.charmed')],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.fey_ancestry.title'),
          value: i18n.global.t('racial_traits.fey_ancestry.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.shape_changer.title'),
          value: i18n.global.t('racial_traits.shape_changer.description'),
          description: true,
        },
      ],
    },
    bonuses: {
      languages: {
        choices: ['all'],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'dragonborn',
    name: i18n.global.t('races.dragonborn'),
    icon: 'DragonbornIcon',
    description: i18n.global.tm('racial_traits.descriptions.dragonborn.description'),
    racialTraits: {
      stats: {
        strength: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'draconic'],
      resistances: [i18n.global.t('racial_traits.draconic_ancestry.resistance')],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
      ],
    },
    bonuses: {
      general: {
        label: i18n.global.t('racial_traits.draconic_ancestry.label'),
        choices: [
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.black.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.black.value'),
              `1x6 ${i18n.global.t('damage_types.line')}`,
            ],
          },
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.blue.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.blue.value'),
              `1x6 ${i18n.global.t('damage_types.line')}`,
            ],
          },
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.brass.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.brass.value'),
              `1x6 ${i18n.global.t('damage_types.line')}`,
            ],
          },
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.bronze.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.bronze.value'),
              `1x6 ${i18n.global.t('damage_types.line')}`,
            ],
          },
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.copper.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.copper.value'),
              `1x6 ${i18n.global.t('damage_types.line')}`,
            ],
          },
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.gold.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.gold.value'),
              `3 ${i18n.global.t('damage_types.cone')}`,
            ],
          },
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.green.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.green.value'),
              `3 ${i18n.global.t('damage_types.cone')}`,
            ],
          },
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.red.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.red.value'),
              `3 ${i18n.global.t('damage_types.cone')}`,
            ],
          },
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.silver.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.silver.value'),
              `3 ${i18n.global.t('damage_types.cone')}`,
            ],
          },
          {
            title: i18n.global.t('racial_traits.draconic_ancestry.white.title'),
            values: [
              i18n.global.t('racial_traits.draconic_ancestry.white.value'),
              `3 ${i18n.global.t('damage_types.cone')}`,
            ],
          },
        ],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'dwarf',
    name: i18n.global.t('races.dwarf'),
    icon: 'DwarfIcon',
    description: i18n.global.tm('racial_traits.descriptions.dwarf.description'),
    racialTraits: {
      stats: {
        constitution: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 5),
      languages: ['common', 'dwarvish'],
      advantages: [i18n.global.t('damage_types.poison')],
      resistances: [i18n.global.t('damage_types.poison')],
      proficiencies: [
        i18n.global.t('weapons.battleaxe'),
        i18n.global.t('weapons.handaxe'),
        i18n.global.t('weapons.light_hammer'),
        i18n.global.t('weapons.warhammer'),
      ],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
      ],
    },
    bonuses: {
      artisanTools: {
        choices: [
          i18n.global.t('artisan_tools.brewers_supplies'),
          i18n.global.t('artisan_tools.masons_tools'),
          i18n.global.t('artisan_tools.smiths_tools'),
        ],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'elf',
    name: i18n.global.t('races.elf'),
    icon: 'ElfIcon',
    description: i18n.global.tm('racial_traits.descriptions.elf.description'),
    racialTraits: {
      stats: {
        dexterity: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'elvish'],
      advantages: [i18n.global.t('effects.charmed')],
      proficiencies: [i18n.global.t('skills.perception')],
      general: [
        {
          title: i18n.global.t('racial_traits.fey_ancestry.title'),
          value: i18n.global.t('racial_traits.fey_ancestry.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.trance.title'),
          value: i18n.global.t('racial_traits.trance.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'fairy',
    name: i18n.global.t('races.fairy'),
    icon: 'FairyIcon',
    description: i18n.global.tm('racial_traits.descriptions.fairy.description'),
    racialTraits: {
      stats: {
        charisma: 2,
        dexterity: 4,
        strength: -6,
      },
      size: i18n.global.t('sizes.tiny'),
      speed: i18n.global.t('general_labels.square', 4),
      languages: ['common', 'sylvan'],
      disadvantages: [i18n.global.t('stats.strength')],
      proficiencies: [i18n.global.t('skills.perception'), i18n.global.t('skills.stealth')],
      general: [
        {
          title: i18n.global.t('racial_traits.elusive.title'),
          value: i18n.global.t('racial_traits.elusive.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.enchantment_resistant.title'),
          value: i18n.global.t('racial_traits.enchantment_resistant.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.fairy_gear.title'),
          value: i18n.global.t('racial_traits.fairy_gear.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.fairy_weapons.title'),
          value: i18n.global.t('racial_traits.fairy_weapons.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.flight'),
          value: i18n.global.t('general_labels.square', 8),
        },
        {
          title: i18n.global.t('racial_traits.fragile.title'),
          value: i18n.global.t('racial_traits.fragile.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.tinkle_of_bells.title'),
          value: i18n.global.t('racial_traits.tinkle_of_bells.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.tiny_trickster.title'),
          value: i18n.global.t('racial_traits.tiny_trickster.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'genasi_air',
    name: i18n.global.t('races.genasi_air'),
    icon: 'GenasiIcon',
    description: i18n.global.tm('racial_traits.descriptions.genasi_air.description'),
    racialTraits: {
      stats: {
        constitution: 2,
        dexterity: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'primordial'],
      spells: [
        {
          id: 'levitate',
          name: i18n.global.t('spells.level_2.levitate.name'),
          school: i18n.global.t('spells.schools.transmutation'),
          components: [
            i18n.global.t('spells.components.verbal'),
            i18n.global.t('spells.components.hand_movement'),
            i18n.global.t('spells.components.levitate'),
          ],
          castingTime: `1 ${i18n.global.t('general_labels.action')}`,
          range: i18n.global.t('general_labels.square', 12),
          duration: {
            description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
              'durations.minute',
              10,
            )}`,
          },
          description: i18n.global.tm('spells.level_2.levitate.description'),
        },
      ],
      general: [
        {
          title: i18n.global.t('racial_traits.unending_breath.title'),
          value: i18n.global.t('racial_traits.unending_breath.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'genasi_earth',
    name: i18n.global.t('races.genasi_earth'),
    icon: 'GenasiIcon',
    description: i18n.global.tm('racial_traits.descriptions.genasi_earth.description'),
    racialTraits: {
      stats: {
        constitution: 2,
        strength: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'primordial'],
      spells: [
        {
          id: 'pass-without-trace',
          name: i18n.global.t('spells.level_2.pass_without_trace.name'),
          school: i18n.global.t('spells.schools.abjuration'),
          components: [
            i18n.global.t('spells.components.verbal'),
            i18n.global.t('spells.components.hand_movement'),
            i18n.global.t('spells.components.pass_without_trace_1'),
            i18n.global.t('spells.components.pass_without_trace_2'),
          ],
          castingTime: `1 ${i18n.global.t('general_labels.action')}`,
          range: i18n.global.t('general_labels.self'),
          duration: {
            description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
              'durations.hour',
              1,
            )}`,
          },
          description: i18n.global.tm('spells.level_2.pass_without_trace.description'),
        },
      ],
      general: [
        {
          title: i18n.global.t('racial_traits.earth_walk.title'),
          value: i18n.global.t('racial_traits.earth_walk.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'genasi_fire',
    name: i18n.global.t('races.genasi_fire'),
    icon: 'GenasiIcon',
    description: i18n.global.tm('racial_traits.descriptions.genasi_fire.description'),
    racialTraits: {
      stats: {
        constitution: 2,
        intelligence: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'primordial'],
      resistances: [i18n.global.t('damage_types.fire')],
      levels: {
        '3rd': {
          spells: [
            {
              id: 'burning-hands',
              name: i18n.global.t('spells.level_1.burning_hands.name'),
              school: i18n.global.t('spells.schools.evocation'),
              damage: `3d6 ${i18n.global.t('damage_types.fire')}`,
              components: [
                i18n.global.t('spells.components.verbal'),
                i18n.global.t('spells.components.hand_movement'),
              ],
              castingTime: `1 ${i18n.global.t('general_labels.action')}`,
              range: `3 ${i18n.global.t('damage_types.cone')}`,
              duration: { description: i18n.global.t('durations.instantaneous') },
              description: i18n.global.tm('spells.level_1.burning_hands.description'),
            },
          ],
        },
      },
      spells: [
        {
          id: 'produce-flame',
          name: i18n.global.t('spells.cantrips.produce_flame.name'),
          school: i18n.global.t('spells.schools.conjuration'),
          damage: `1d8 ${i18n.global.t('damage_types.fire')}`,
          components: [
            i18n.global.t('spells.components.verbal'),
            i18n.global.t('spells.components.hand_movement'),
          ],
          castingTime: `1 ${i18n.global.t('general_labels.action')}`,
          range: `${i18n.global.t('general_labels.self')} ${i18n.global.t(
            'general_labels.or',
          )} ${i18n.global.t('general_labels.square', 6)}`,
          duration: i18n.global.t('durations.minute', 10),
          description: i18n.global.tm('spells.cantrips.produce_flame.description'),
        },
      ],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
      ],
    },
  },

  {
    id: 'genasi_water',
    name: i18n.global.t('races.genasi_water'),
    icon: 'GenasiIcon',
    description: i18n.global.tm('racial_traits.descriptions.genasi_water.description'),
    racialTraits: {
      stats: {
        constitution: 2,
        wisdom: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'primordial'],
      resistances: [i18n.global.t('damage_types.acid')],
      spells: [
        {
          id: 'ray-of-frost',
          name: i18n.global.t('spells.cantrips.ray_of_frost.name'),
          school: i18n.global.t('spells.schools.evocation'),
          damage: `1d8 ${i18n.global.t('damage_types.cold')}`,
          components: [
            i18n.global.t('spells.components.verbal'),
            i18n.global.t('spells.components.hand_movement'),
          ],
          castingTime: `1 ${i18n.global.t('general_labels.action')}`,
          range: i18n.global.t('general_labels.square', 12),
          duration: { description: i18n.global.t('durations.instantaneous') },
          description: i18n.global.tm('spells.cantrips.ray_of_frost.description'),
        },
      ],
      levels: {
        '3rd': {
          spells: [
            {
              id: 'create-or-destroy-water',
              name: i18n.global.t('spells.level_1.create_or_destroy_water.name'),
              school: i18n.global.t('spells.schools.transmutation'),
              components: [
                i18n.global.t('spells.components.verbal'),
                i18n.global.t('spells.components.hand_movement'),
                i18n.global.t('spells.components.create_water'),
                i18n.global.t('spells.components.destroy_water'),
              ],
              castingTime: `1 ${i18n.global.t('general_labels.action')}`,
              range: i18n.global.t('general_labels.square', 6),
              duration: { description: i18n.global.t('durations.instantaneous') },
              description: i18n.global.tm('spells.level_1.create_or_destroy_water.description'),
              descriptionList: i18n.global.tm(
                'spells.level_1.create_or_destroy_water.description_list',
              ),
              descriptionAfter: i18n.global.tm(
                'spells.level_1.create_or_destroy_water.description_after',
              ),
            },
          ],
        },
      },
      general: [
        {
          title: i18n.global.t('racial_traits.amphibious.title'),
          value: i18n.global.t('racial_traits.amphibious.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.swim'),
          value: i18n.global.t('general_labels.square', 6),
        },
      ],
    },
  },

  {
    id: 'gnome',
    name: i18n.global.t('races.gnome'),
    icon: 'GnomeIcon',
    description: i18n.global.tm('racial_traits.descriptions.gnome.description'),
    racialTraits: {
      stats: {
        intelligence: 2,
      },
      size: i18n.global.t('sizes.small'),
      speed: i18n.global.t('general_labels.square', 5),
      languages: ['common', 'gnomish'],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.gnomish_cunning.title'),
          value: i18n.global.t('racial_traits.gnomish_cunning.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'goblin',
    name: i18n.global.t('races.goblin'),
    icon: 'GoblinIcon',
    description: i18n.global.tm('racial_traits.descriptions.goblin.description'),
    racialTraits: {
      stats: {
        dexterity: 1,
        intelligence: 2,
      },
      size: i18n.global.t('sizes.small'),
      speed: i18n.global.t('general_labels.square', 5),
      languages: ['common', 'goblin'],
      proficiencies: [
        i18n.global.t('skills.history'),
        i18n.global.t('skills.investigation'),
        i18n.global.t('skills.perception'),
        i18n.global.t('skills.stealth'),
      ],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.goblin_inspiration.title'),
          value: i18n.global.t('racial_traits.goblin_inspiration.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.nimble_escape.title'),
          value: i18n.global.t('racial_traits.nimble_escape.description'),
          description: true,
        },
      ],
    },
    bonuses: {
      proficiencies: {
        choices: [
          i18n.global.t('skills.deception'),
          i18n.global.t('skills.insight'),
          i18n.global.t('skills.persuasion'),
        ],
        amount: 2,
        selected: [],
      },
      artisanTools: {
        choices: ['all'],
        amount: 1,
        selected: [],
      },
      gamingSets: {
        choices: ['all'],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'half_elf',
    name: i18n.global.t('races.half_elf'),
    icon: 'HalfElfIcon',
    description: i18n.global.tm('racial_traits.descriptions.half_elf.description'),
    racialTraits: {
      stats: {
        charisma: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'elvish'],
      advantages: [i18n.global.t('effects.charmed')],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.fey_ancestry.title'),
          value: i18n.global.t('racial_traits.fey_ancestry.description'),
          description: true,
        },
      ],
    },
    bonuses: {
      stats: {
        choices: ['all'],
        amount: 2,
        selected: [],
      },
      skills: {
        choices: ['all'],
        amount: 2,
        selected: [],
      },
      languages: {
        choices: ['all'],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'half_orc',
    name: i18n.global.t('races.half_orc'),
    icon: 'HalfOrcIcon',
    description: i18n.global.tm('racial_traits.descriptions.half_orc.description'),
    racialTraits: {
      stats: {
        constitution: 1,
        strength: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'orc'],
      advantages: [i18n.global.t('skills.intimidation')],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.relentless_endurance.title'),
          value: i18n.global.t('racial_traits.relentless_endurance.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.savage_attacks.title'),
          value: i18n.global.t('racial_traits.savage_attacks.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'halfling',
    name: i18n.global.t('races.halfling'),
    icon: 'HalflingIcon',
    description: i18n.global.tm('racial_traits.descriptions.halfling.description'),
    racialTraits: {
      stats: {
        dexterity: 2,
      },
      size: i18n.global.t('sizes.small'),
      speed: i18n.global.t('general_labels.square', 5),
      languages: ['common', 'halfling'],
      advantages: [i18n.global.t('effects.frightened')],
      general: [
        {
          title: i18n.global.t('racial_traits.halfling_nimbleness.title'),
          value: i18n.global.t('racial_traits.halfling_nimbleness.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.lucky.title'),
          value: i18n.global.t('racial_traits.lucky.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'hobgoblin',
    name: i18n.global.t('races.hobgoblin'),
    icon: 'HobgoblinIcon',
    description: i18n.global.tm('racial_traits.descriptions.hobgoblin.description'),
    racialTraits: {
      stats: {
        intelligence: 1,
        strength: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'goblin'],
      proficiencies: [
        i18n.global.t('weapons.longbow'),
        i18n.global.t('weapons.longsword'),
        i18n.global.t('armors.types.shields'),
      ],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.martial_cooperation.title'),
          value: i18n.global.t('racial_traits.martial_cooperation.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'human',
    name: i18n.global.t('races.human'),
    icon: 'HumanIcon',
    description: i18n.global.tm('racial_traits.descriptions.human.description'),
    racialTraits: {
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common'],
      general: [
        {
          title: i18n.global.t('racial_traits.foresight.title'),
          value: i18n.global.t('racial_traits.foresight.description'),
          description: true,
        },
      ],
    },
    bonuses: {
      stats: {
        choices: ['all'],
        amount: 2,
        selected: [],
      },
      languages: {
        choices: ['all'],
        amount: 2,
        selected: [],
      },
    },
  },

  {
    id: 'kobold',
    name: i18n.global.t('races.kobold'),
    icon: 'KoboldIcon',
    description: i18n.global.tm('racial_traits.descriptions.kobold.description'),
    racialTraits: {
      stats: {
        dexterity: 2,
        intelligence: 1,
      },
      size: i18n.global.t('sizes.small'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common', 'draconic'],
      general: [
        {
          title: i18n.global.t('racial_traits.blindsider.title'),
          value: i18n.global.t('racial_traits.blindsider.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.sunlight_sensitivity.title'),
          value: i18n.global.t('racial_traits.sunlight_sensitivity.description'),
          description: true,
        },
      ],
    },
    bonuses: {
      artisanTools: {
        choices: [
          i18n.global.t('artisan_tools.alchemists_supplies'),
          i18n.global.t('artisan_tools.masons_tools'),
          i18n.global.t('artisan_tools.smiths_tools'),
          i18n.global.t('artisan_tools.tinkers_tools'),
        ],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'leonin',
    name: i18n.global.t('races.leonin'),
    icon: 'LeoninIcon',
    description: i18n.global.tm('racial_traits.descriptions.leonin.description'),
    racialTraits: {
      stats: {
        constitution: 2,
        strength: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common'],
      proficiencies: [i18n.global.t('skills.survival')],
      general: [
        {
          title: i18n.global.t('racial_traits.bite'),
          value: `1d6 + ${i18n.global.t('stats.abbreviated.strength')}`,
        },
        {
          title: i18n.global.t('racial_traits.claws'),
          value: `1d6 + ${i18n.global.t('stats.abbreviated.strength')}`,
        },
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.mighty_roar.title'),
          value: i18n.global.t('racial_traits.mighty_roar.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'lizardfolk',
    name: i18n.global.t('races.lizardfolk'),
    icon: 'LizardfolkIcon',
    description: i18n.global.tm('racial_traits.descriptions.lizardfolk.description'),
    racialTraits: {
      stats: {
        constitution: 2,
        dexterity: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common'],
      proficiencies: [i18n.global.t('skills.religion')],
      general: [
        {
          title: i18n.global.t('racial_traits.bite'),
          value: '1d4',
        },
        {
          title: i18n.global.t('racial_traits.claws'),
          value: '1d4',
        },
        {
          title: i18n.global.t('racial_traits.jumper.title'),
          value: i18n.global.t('racial_traits.jumper.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.tail_whip'),
          value: '1d4',
        },
      ],
    },
    bonuses: {
      proficiencies: {
        choices: ['all weapons, skills, and artisan tools'],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'minotaur',
    name: i18n.global.t('races.minotaur'),
    icon: 'MinotaurIcon',
    description: i18n.global.tm('racial_traits.descriptions.minotaur.description'),
    racialTraits: {
      stats: {
        constitution: 1,
        strength: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      languages: ['common'],
      general: [
        {
          title: i18n.global.t('racial_traits.charge.title'),
          value: i18n.global.t('racial_traits.charge.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.horns'),
          value: `1d6 + ${i18n.global.t('stats.abbreviated.strength')}`,
        },
        {
          title: i18n.global.t('racial_traits.labyrinth_sense.title'),
          value: i18n.global.t('racial_traits.labyrinth_sense.description'),
          description: true,
        },
      ],
    },
    bonuses: {
      languages: {
        choices: ['all'],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'orc',
    name: i18n.global.t('races.orc'),
    icon: 'OrcIcon',
    description: i18n.global.tm('racial_traits.descriptions.orc.description'),
    racialTraits: {
      stats: {
        constitution: 1,
        strength: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      proficiencies: [i18n.global.t('skills.intimidation')],
      languages: ['common', 'orc'],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.powerful_attacks.title'),
          value: i18n.global.t('racial_traits.powerful_attacks.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.relentless_endurance.title'),
          value: i18n.global.t('racial_traits.relentless_endurance.description'),
          description: true,
        },
      ],
    },
  },

  {
    id: 'owlfolk',
    name: i18n.global.t('races.owlfolk'),
    icon: 'OwlfolkIcon',
    description: i18n.global.tm('racial_traits.descriptions.owlfolk.description'),
    racialTraits: {
      stats: {
        intelligence: 1,
        wisdom: 2,
      },
      size: i18n.global.t('sizes.small'),
      speed: i18n.global.t('general_labels.square', 6),
      proficiencies: [i18n.global.t('skills.stealth')],
      languages: ['common'],
      spells: [
        {
          id: 'detect-magic',
          name: i18n.global.t('spells.level_1.detect_magic.name'),
          school: i18n.global.t('spells.schools.divination'),
          ritual: true,
          components: [
            i18n.global.t('spells.components.verbal'),
            i18n.global.t('spells.components.hand_movement'),
          ],
          castingTime: `1 ${i18n.global.t('general_labels.action')}`,
          range: i18n.global.t('general_labels.self'),
          duration: {
            description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
              'durations.minute',
              10,
            )}`,
          },
          description: i18n.global.tm('spells.level_1.detect_magic.description'),
        },
      ],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.flight'),
          value: i18n.global.t('general_labels.square', 6),
        },
        {
          title: i18n.global.t('racial_traits.magic_sight.title'),
          value: i18n.global.t('racial_traits.magic_sight.description'),
          description: true,
        },
      ],
    },
    bonuses: {
      languages: {
        choices: ['all'],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'rabbitfolk',
    name: i18n.global.t('races.rabbitfolk'),
    icon: 'RabbitfolkIcon',
    description: i18n.global.tm('racial_traits.descriptions.rabbitfolk.description'),
    racialTraits: {
      stats: {
        charisma: 1,
        dexterity: 2,
      },
      size: i18n.global.t('sizes.small'),
      speed: i18n.global.t('general_labels.square', 6),
      proficiencies: [i18n.global.t('skills.perception')],
      languages: ['common'],
      general: [
        {
          title: i18n.global.t('racial_traits.lucky_footwork.title'),
          value: i18n.global.t('racial_traits.lucky_footwork.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.rabbit_hop.title'),
          value: i18n.global.t('racial_traits.rabbit_hop.description'),
          description: true,
        },
      ],
    },
    bonuses: {
      languages: {
        choices: ['all'],
        amount: 1,
        selected: [],
      },
    },
  },

  {
    id: 'satyr',
    name: i18n.global.t('races.satyr'),
    icon: 'SatyrIcon',
    description: i18n.global.tm('racial_traits.descriptions.satyr.description'),
    racialTraits: {
      stats: {
        charisma: 1,
        dexterity: 2,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 8),
      resistances: [i18n.global.t('damage_types.magic')],
      languages: ['common', 'sylvan'],
    },
  },

  {
    id: 'tiefling',
    name: i18n.global.t('races.tiefling'),
    icon: 'TieflingIcon',
    description: i18n.global.tm('racial_traits.descriptions.tiefling.description'),
    racialTraits: {
      stats: {
        charisma: 2,
        intelligence: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      resistances: [i18n.global.t('damage_types.fire')],
      languages: ['common', i18n.global.t('languages.infernal')],
      levels: {
        '2nd': {
          spells: [
            {
              id: 'hellish-rebuke',
              name: i18n.global.t('spells.level_1.hellish_rebuke.name'),
              school: i18n.global.t('spells.schools.evocation'),
              damage: `2d10 ${i18n.global.t('damage_types.fire')}`,
              components: [
                i18n.global.t('spells.components.verbal'),
                i18n.global.t('spells.components.hand_movement'),
              ],
              castingTime: {
                description: `1 ${i18n.global.t('general_labels.reaction')} - ${i18n.global.t(
                  'spells.reactions.hellish_rebuke',
                )}`,
              },
              range: i18n.global.t('general_labels.square', 12),
              duration: { description: i18n.global.t('durations.instantaneous') },
              description: i18n.global.tm('spells.level_1.hellish_rebuke.description'),
            },
          ],
        },
      },
      spells: [
        {
          id: 'thaumaturgy',
          name: i18n.global.t('spells.cantrips.thaumaturgy.name'),
          school: i18n.global.t('spells.schools.transmutation'),
          components: [i18n.global.t('spells.components.verbal')],
          castingTime: `1 ${i18n.global.t('general_labels.action')}`,
          range: i18n.global.t('general_labels.square', 6),
          duration: `${i18n.global.t('durations.up_to')} ${i18n.global.t('durations.minute', 1)}`,
          description: i18n.global.tm('spells.cantrips.thaumaturgy.description'),
          descriptionList: i18n.global.tm('spells.cantrips.thaumaturgy.description_list'),
        },
      ],
      general: [
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
      ],
    },
  },

  {
    id: 'triton',
    name: i18n.global.t('races.triton'),
    icon: 'TritonIcon',
    description: i18n.global.tm('racial_traits.descriptions.triton.description'),
    racialTraits: {
      stats: {
        charisma: 1,
        constitution: 1,
        strength: 1,
      },
      size: i18n.global.t('sizes.medium'),
      speed: i18n.global.t('general_labels.square', 6),
      resistances: [i18n.global.t('damage_types.cold')],
      languages: ['common'],
      spells: [
        {
          id: 'fog-cloud',
          name: i18n.global.t('spells.level_1.fog_cloud.name'),
          school: i18n.global.t('spells.schools.conjuration'),
          components: [
            i18n.global.t('spells.components.verbal'),
            i18n.global.t('spells.components.hand_movement'),
          ],
          castingTime: `1 ${i18n.global.t('general_labels.action')}`,
          range: i18n.global.t('general_labels.square', 24),
          duration: {
            description: `${i18n.global.t('durations.concentration')} ${i18n.global.t(
              'durations.hour',
              1,
            )}`,
          },
          description: i18n.global.tm('spells.level_1.fog_cloud.description'),
        },
      ],
      general: [
        {
          title: i18n.global.t('racial_traits.amphibious.title'),
          value: i18n.global.t('racial_traits.amphibious.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.dark_vision'),
          value: i18n.global.t('general_labels.square', 12),
        },
        {
          title: i18n.global.t('racial_traits.emissary_of_the_sea.title'),
          value: i18n.global.t('racial_traits.emissary_of_the_sea.description'),
          description: true,
        },
        {
          title: i18n.global.t('racial_traits.swim'),
          value: i18n.global.t('general_labels.square', 6),
        },
      ],
    },
  },
];

export default races;
