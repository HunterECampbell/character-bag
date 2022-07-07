import { shallowMount, createLocalVue } from "@vue/test-utils";

import ClassBonusSelections from "@/components/featuresAndTraits/ClassBonusSelections.vue";
import classesJSON from "@/dataJSON/classesJSON";

const localVue = createLocalVue();

describe("Class Bonus Selections Component", () => {
  let wrapper;

  beforeEach(() => {
    wrapper = shallowMount(ClassBonusSelections, {
      mocks: {
        $t: (msg) => msg,
      },
      localVue,
      propsData: {
        classData: {},
      },
      stubs: ["mdicon"],
    });
  });

  it("Snapshot - Default", () => {
    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Barbarian", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "barbarian"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Bard", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "bard"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Cleric", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "cleric"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Druid", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "druid"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Fighter", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "fighter"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Monk", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "monk"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Paladin", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "paladin"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Ranger", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "ranger"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Rogue", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "rogue"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Sorcerer", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "sorcerer"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Warlock", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "warlock"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Snapshot - Wizard", async () => {
    wrapper.setProps({
      classData: classesJSON.find(
        (individualClass) => individualClass.id === "wizard"
      ),
    });
    await wrapper.vm.$nextTick();

    expect(wrapper).toMatchSnapshot();
  });

  it("Classes - Bonus Validation", async () => {
    wrapper.setProps({
      classData: {
        bonuses: {
          lands: {
            amount: 1,
          },
          fightingStyles: {
            amount: 1,
          },
          favoredEnemies: {
            amount: 1,
          },
          enemyLanguages: {
            amount: 1,
          },
          favoredTerrains: {
            amount: 1,
          },
          dragonAncestors: {
            amount: 1,
          },
          hitPoints: {
            amount: 1,
          },
          stats: {
            amount: 1,
          },
          skills: {
            amount: 1,
          },
          expertises: {
            amount: 1,
          },
          spellModifiers: {
            amount: 1,
          },
          cantrips: {
            amount: 1,
          },
          level1Spells: {
            amount: 1,
          },
          tools: {
            amount: 1,
          },
          armors: {
            amount: 1,
          },
          weapons: {
            amount: 1,
          },
          equipment: {
            choices: [
              {
                amount: 1,
              },
              {
                amount: 1,
              },
            ],
          },
        },
      },
    });
    await wrapper.vm.$nextTick();
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBeGreaterThan(0);
    expect(wrapper.vm.fightingStyles.amount).toBeGreaterThan(0);
    expect(wrapper.vm.favoredEnemies.amount).toBeGreaterThan(0);
    expect(wrapper.vm.enemyLanguages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.favoredTerrains.amount).toBeGreaterThan(0);
    expect(wrapper.vm.dragonAncestors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.hitPoints.amount).toBeGreaterThan(0);
    expect(wrapper.vm.stats.amount).toBeGreaterThan(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBeGreaterThan(0);
    expect(wrapper.vm.favoredEnemies.amount).toBeGreaterThan(0);
    expect(wrapper.vm.enemyLanguages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.favoredTerrains.amount).toBeGreaterThan(0);
    expect(wrapper.vm.dragonAncestors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.hitPoints.amount).toBeGreaterThan(0);
    expect(wrapper.vm.stats.amount).toBeGreaterThan(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBeGreaterThan(0);
    expect(wrapper.vm.enemyLanguages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.favoredTerrains.amount).toBeGreaterThan(0);
    expect(wrapper.vm.dragonAncestors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.hitPoints.amount).toBeGreaterThan(0);
    expect(wrapper.vm.stats.amount).toBeGreaterThan(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBeGreaterThan(0);
    expect(wrapper.vm.favoredTerrains.amount).toBeGreaterThan(0);
    expect(wrapper.vm.dragonAncestors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.hitPoints.amount).toBeGreaterThan(0);
    expect(wrapper.vm.stats.amount).toBeGreaterThan(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBeGreaterThan(0);
    expect(wrapper.vm.dragonAncestors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.hitPoints.amount).toBeGreaterThan(0);
    expect(wrapper.vm.stats.amount).toBeGreaterThan(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.hitPoints.amount).toBeGreaterThan(0);
    expect(wrapper.vm.stats.amount).toBeGreaterThan(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBeGreaterThan(0);
    expect(wrapper.vm.stats.amount).toBeGreaterThan(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBeGreaterThan(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBeGreaterThan(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBeGreaterThan(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.expertises.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBe(0);
    expect(wrapper.vm.spellModifiers.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.expertises.amount = 0;
    wrapper.vm.spellModifiers.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBe(0);
    expect(wrapper.vm.spellModifiers.amount).toBe(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.expertises.amount = 0;
    wrapper.vm.spellModifiers.amount = 0;
    wrapper.vm.bonuses.cantrips.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBe(0);
    expect(wrapper.vm.spellModifiers.amount).toBe(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBe(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.expertises.amount = 0;
    wrapper.vm.spellModifiers.amount = 0;
    wrapper.vm.bonuses.cantrips.amount = 0;
    wrapper.vm.bonuses.level1Spells.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBe(0);
    expect(wrapper.vm.spellModifiers.amount).toBe(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBe(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBe(0);
    expect(wrapper.vm.bonuses.tools.amount).toBeGreaterThan(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.expertises.amount = 0;
    wrapper.vm.spellModifiers.amount = 0;
    wrapper.vm.bonuses.cantrips.amount = 0;
    wrapper.vm.bonuses.level1Spells.amount = 0;
    wrapper.vm.bonuses.tools.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBe(0);
    expect(wrapper.vm.spellModifiers.amount).toBe(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBe(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBe(0);
    expect(wrapper.vm.bonuses.tools.amount).toBe(0);
    expect(wrapper.vm.armors.amount).toBeGreaterThan(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.expertises.amount = 0;
    wrapper.vm.spellModifiers.amount = 0;
    wrapper.vm.bonuses.cantrips.amount = 0;
    wrapper.vm.bonuses.level1Spells.amount = 0;
    wrapper.vm.bonuses.tools.amount = 0;
    wrapper.vm.armors.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBe(0);
    expect(wrapper.vm.spellModifiers.amount).toBe(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBe(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBe(0);
    expect(wrapper.vm.bonuses.tools.amount).toBe(0);
    expect(wrapper.vm.armors.amount).toBe(0);
    expect(wrapper.vm.weapons.amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.expertises.amount = 0;
    wrapper.vm.spellModifiers.amount = 0;
    wrapper.vm.bonuses.cantrips.amount = 0;
    wrapper.vm.bonuses.level1Spells.amount = 0;
    wrapper.vm.bonuses.tools.amount = 0;
    wrapper.vm.armors.amount = 0;
    wrapper.vm.weapons.amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBe(0);
    expect(wrapper.vm.spellModifiers.amount).toBe(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBe(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBe(0);
    expect(wrapper.vm.bonuses.tools.amount).toBe(0);
    expect(wrapper.vm.armors.amount).toBe(0);
    expect(wrapper.vm.weapons.amount).toBe(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBeGreaterThan(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.expertises.amount = 0;
    wrapper.vm.spellModifiers.amount = 0;
    wrapper.vm.bonuses.cantrips.amount = 0;
    wrapper.vm.bonuses.level1Spells.amount = 0;
    wrapper.vm.bonuses.tools.amount = 0;
    wrapper.vm.armors.amount = 0;
    wrapper.vm.weapons.amount = 0;
    wrapper.vm.bonuses.equipment.choices[0].amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBe(0);
    expect(wrapper.vm.spellModifiers.amount).toBe(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBe(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBe(0);
    expect(wrapper.vm.bonuses.tools.amount).toBe(0);
    expect(wrapper.vm.armors.amount).toBe(0);
    expect(wrapper.vm.weapons.amount).toBe(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBe(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBeGreaterThan(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([false]);

    wrapper.vm.lands.amount = 0;
    wrapper.vm.fightingStyles.amount = 0;
    wrapper.vm.favoredEnemies.amount = 0;
    wrapper.vm.enemyLanguages.amount = 0;
    wrapper.vm.favoredTerrains.amount = 0;
    wrapper.vm.dragonAncestors.amount = 0;
    wrapper.vm.hitPoints.amount = 0;
    wrapper.vm.stats.amount = 0;
    wrapper.vm.skills.amount = 0;
    wrapper.vm.expertises.amount = 0;
    wrapper.vm.spellModifiers.amount = 0;
    wrapper.vm.bonuses.cantrips.amount = 0;
    wrapper.vm.bonuses.level1Spells.amount = 0;
    wrapper.vm.bonuses.tools.amount = 0;
    wrapper.vm.armors.amount = 0;
    wrapper.vm.weapons.amount = 0;
    wrapper.vm.bonuses.equipment.choices[0].amount = 0;
    wrapper.vm.bonuses.equipment.choices[1].amount = 0;
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.vm.lands.amount).toBe(0);
    expect(wrapper.vm.fightingStyles.amount).toBe(0);
    expect(wrapper.vm.favoredEnemies.amount).toBe(0);
    expect(wrapper.vm.enemyLanguages.amount).toBe(0);
    expect(wrapper.vm.favoredTerrains.amount).toBe(0);
    expect(wrapper.vm.dragonAncestors.amount).toBe(0);
    expect(wrapper.vm.hitPoints.amount).toBe(0);
    expect(wrapper.vm.stats.amount).toBe(0);
    expect(wrapper.vm.skills.amount).toBe(0);
    expect(wrapper.vm.expertises.amount).toBe(0);
    expect(wrapper.vm.spellModifiers.amount).toBe(0);
    expect(wrapper.vm.bonuses.cantrips.amount).toBe(0);
    expect(wrapper.vm.bonuses.level1Spells.amount).toBe(0);
    expect(wrapper.vm.bonuses.tools.amount).toBe(0);
    expect(wrapper.vm.armors.amount).toBe(0);
    expect(wrapper.vm.weapons.amount).toBe(0);
    expect(wrapper.vm.bonuses.equipment.choices[0].amount).toBe(0);
    expect(wrapper.vm.bonuses.equipment.choices[1].amount).toBe(0);
    expect(
      wrapper.emitted("allBonusesSelected")[
        wrapper.emitted("allBonusesSelected").length - 1
      ]
    ).toEqual([true]);
  });

  it("Classes - Disable Bonus Buttons", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        classFeatures: {
          availableSpells: {
            cantrips: ["acid-splash", "chill-touch"],
            level1Spells: ["burning-hands", "charm-person"],
          },
        },
        bonuses: {
          lands: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          fightingStyles: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          favoredEnemies: {
            choices: ["beasts", "test"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          favoredTerrains: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          dragonAncestors: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          hitPoints: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          stats: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          skills: {
            choices: ["acrobatics", 2],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: ["acrobatics", "test"],
            amount: 1,
            selected: [],
          },
          spellModifiers: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          cantrips: {
            amount: 1,
            selected: [],
          },
          level1Spells: {
            amount: 1,
            selected: [],
          },
          tools: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          armors: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          weapons: {
            choices: [1, 2],
            amount: 1,
            selected: [],
          },
          equipment: {
            choices: [
              {
                choices: [[1, 2]],
                amount: 1,
                selected: [],
              },
              {
                choices: [[1, 2]],
                amount: 1,
                selected: [],
              },
            ],
          },
        },
      },
    });
    await wrapper.vm.$nextTick();
    wrapper.vm.checkIsValid();
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#land-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#land-bonus-1").attributes("disabled")).toBeFalsy();
    expect(
      wrapper.find("#fighting-style-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#fighting-style-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#favored-enemy-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#favored-enemy-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#enemy-languages-bonus-0").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#enemy-languages-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#favored-terrain-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#favored-terrain-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#hit-point-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#hit-point-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(wrapper.find("#stat-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#stat-bonus-1").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#skill-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#skill-bonus-1").attributes("disabled")).toBeFalsy();
    expect(
      wrapper.find("#expertise-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#expertise-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#spell-modifier-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#spell-modifier-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(wrapper.find("#cantrip-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#cantrip-bonus-1").attributes("disabled")).toBeFalsy();
    expect(
      wrapper.find("#level-1-spell-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#level-1-spell-bonus-1").attributes("disabled")
    ).toBeFalsy();
    expect(wrapper.find("#tool-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#tool-bonus-1").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#armor-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#armor-bonus-1").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#weapon-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#weapon-bonus-1").attributes("disabled")).toBeFalsy();
    expect(
      wrapper.find("#equipment-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#equipment-bonus-1").attributes("disabled")
    ).toBeFalsy();

    wrapper.find("#land-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#fighting-style-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#favored-enemy-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#favored-terrain-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#hit-point-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#stat-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#skill-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#expertise-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#spell-modifier-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#cantrip-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#learn-spell-button").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#level-1-spell-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#learn-spell-button").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#tool-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#armor-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#weapon-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();
    wrapper.find("#equipment-bonus-0").trigger("click");
    await wrapper.vm.$nextTick();

    expect(wrapper.find("#land-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#land-bonus-1").attributes("disabled")).toBeTruthy();
    expect(
      wrapper.find("#fighting-style-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#fighting-style-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#favored-enemy-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#favored-enemy-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#enemy-languages-bonus-0").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#enemy-languages-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#favored-terrain-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#favored-terrain-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#hit-point-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#hit-point-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(wrapper.find("#stat-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#stat-bonus-1").attributes("disabled")).toBeTruthy();
    expect(wrapper.find("#skill-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#skill-bonus-1").attributes("disabled")).toBeTruthy();
    expect(
      wrapper.find("#expertise-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#expertise-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#spell-modifier-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#spell-modifier-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(wrapper.find("#cantrip-bonus-0").attributes("disabled")).toBeFalsy();
    expect(
      wrapper.find("#cantrip-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(
      wrapper.find("#level-1-spell-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#level-1-spell-bonus-1").attributes("disabled")
    ).toBeTruthy();
    expect(wrapper.find("#tool-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#tool-bonus-1").attributes("disabled")).toBeTruthy();
    expect(wrapper.find("#armor-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#armor-bonus-1").attributes("disabled")).toBeTruthy();
    expect(wrapper.find("#weapon-bonus-0").attributes("disabled")).toBeFalsy();
    expect(wrapper.find("#weapon-bonus-1").attributes("disabled")).toBeTruthy();
    expect(
      wrapper.find("#equipment-bonus-0").attributes("disabled")
    ).toBeFalsy();
    expect(
      wrapper.find("#equipment-bonus-1").attributes("disabled")
    ).toBeTruthy();
  });

  it("Enemy Languages - Aberrations", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(0);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.aberrations");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeFalsy(); // Deep Speech Enabled
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeFalsy(); // Undercommon Enabled

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Beasts", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(1);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Celestials", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(2);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeFalsy(); // Celestial Enabled
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([
        "languages.celestial",
      ]);

      // Clears auto selection if we deselect the favored enemy
      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Constructs", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(3);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Dragons", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(4);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeFalsy(); // Draconic Enabled
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([
        "languages.draconic",
      ]);

      // Clears auto selection if we deselect the favored enemy
      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Elementals", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(5);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeFalsy(); // Primordial Enabled
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([
        "languages.primordial",
      ]);

      // Clears auto selection if we deselect the favored enemy
      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Fey", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(6);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeFalsy(); // Sylvan Enabled
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([
        "languages.sylvan",
      ]);

      // Clears auto selection if we deselect the favored enemy
      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Fiends", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(7);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeFalsy(); // Abyssal Enabled
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeFalsy(); // Infernal Enabled
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Giants", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(8);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeFalsy(); // Giant Enabled
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([
        "languages.giant",
      ]);

      // Clears auto selection if we deselect the favored enemy
      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Monstrosities", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(9);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeFalsy(); // Primordial Enabled
      expect(enemyLanguages.at(14).attributes("disabled")).toBeFalsy(); // Sylvan Enabled
      expect(enemyLanguages.at(15).attributes("disabled")).toBeFalsy(); // Undercommon Enabled

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Oozes", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(10);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Plants", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(11);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Enemy Languages - Undead", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          favoredEnemies: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
          enemyLanguages: {
            choices: ["all"],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let favoredEnemy = wrapper
        .findAll(".favored-enemy-bonus-item-label")
        .at(12);
      let enemyLanguages = wrapper.findAll(".enemy-language-bonus-item-label");

      expect(favoredEnemy.text()).toBe("enemy_types.beasts");

      expect(enemyLanguages.at(0).text()).toBe("languages.abyssal");
      expect(enemyLanguages.at(1).text()).toBe("languages.celestial");
      expect(enemyLanguages.at(2).text()).toBe("languages.common");
      expect(enemyLanguages.at(3).text()).toBe("languages.deep_speech");
      expect(enemyLanguages.at(4).text()).toBe("languages.draconic");
      expect(enemyLanguages.at(5).text()).toBe("languages.dwarvish");
      expect(enemyLanguages.at(6).text()).toBe("languages.elvish");
      expect(enemyLanguages.at(7).text()).toBe("languages.giant");
      expect(enemyLanguages.at(8).text()).toBe("languages.gnomish");
      expect(enemyLanguages.at(9).text()).toBe("languages.goblin");
      expect(enemyLanguages.at(10).text()).toBe("languages.halfling");
      expect(enemyLanguages.at(11).text()).toBe("languages.infernal");
      expect(enemyLanguages.at(12).text()).toBe("languages.orc");
      expect(enemyLanguages.at(13).text()).toBe("languages.primordial");
      expect(enemyLanguages.at(14).text()).toBe("languages.sylvan");
      expect(enemyLanguages.at(15).text()).toBe("languages.undercommon");

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      favoredEnemy.trigger("click");
      await wrapper.vm.$nextTick();

      expect(enemyLanguages.at(0).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(1).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(2).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(3).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(4).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(5).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(6).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(7).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(8).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(9).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(10).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(11).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(12).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(13).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(14).attributes("disabled")).toBeTruthy();
      expect(enemyLanguages.at(15).attributes("disabled")).toBeTruthy();

      // Auto Selection
      expect(wrapper.bonuses.enemyLanguages.selected).toEqual([]);
    }, 5000);
  });

  it("Expertises - Acrobatics", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(0);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeFalsy(); // Acrobatics Enabled
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Athletics", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(1);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeFalsy(); // Athletics Enabled
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Deception", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(2);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeFalsy(); // Deception Enabled
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Insight", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(3);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeFalsy(); // Insight Enabled
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Intimidation", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(4);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeFalsy(); // Intimidation Enabled
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Investigation", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(5);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeFalsy(); // Investigation Enabled
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Perception", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(6);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeFalsy(); // Perception Enabled
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Performance", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(7);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeFalsy(); // Performance Enabled
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Persuasion", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(8);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeFalsy(); // Persuasion Enabled
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Sleight of Hand", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(9);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeFalsy(); // Sleight of Hand Enabled
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();
    }, 5000);
  });

  it("Expertises - Stealth", async () => {
    wrapper.setProps({
      classData: {
        id: "test",
        bonuses: {
          skills: {
            choices: [
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
          expertises: {
            choices: [
              "tool_kits.thieves_tools",
              "skills.acrobatics",
              "skills.athletics",
              "skills.deception",
              "skills.insight",
              "skills.intimidation",
              "skills.investigation",
              "skills.perception",
              "skills.performance",
              "skills.persuasion",
              "skills.sleight_of_hand",
              "skills.stealth",
            ],
            amount: 1,
            selected: [],
          },
        },
      },
    });

    // Next tick wasn't waiting long enough, so waiting with setTimeout
    setTimeout(async () => {
      let selectedSkill = wrapper.findAll(".skill-bonus-item-label").at(10);
      let expertises = wrapper.findAll(".expertise-bonus-item-label");

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeTruthy();

      selectedSkill.trigger("click");
      await wrapper.vm.$nextTick();

      expect(expertises.at(0).attributes("disabled")).toBeFalsy(); // Should always be enabled
      expect(expertises.at(1).attributes("disabled")).toBeTruthy();
      expect(expertises.at(2).attributes("disabled")).toBeTruthy();
      expect(expertises.at(3).attributes("disabled")).toBeTruthy();
      expect(expertises.at(4).attributes("disabled")).toBeTruthy();
      expect(expertises.at(5).attributes("disabled")).toBeTruthy();
      expect(expertises.at(6).attributes("disabled")).toBeTruthy();
      expect(expertises.at(7).attributes("disabled")).toBeTruthy();
      expect(expertises.at(8).attributes("disabled")).toBeTruthy();
      expect(expertises.at(9).attributes("disabled")).toBeTruthy();
      expect(expertises.at(10).attributes("disabled")).toBeTruthy();
      expect(expertises.at(11).attributes("disabled")).toBeFalsy(); // Stealth Enabled
    }, 5000);
  });
});
