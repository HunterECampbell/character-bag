<template>
  <div class="bonus-selections">
    <div
      v-if="classData.id === 'custom'"
      class="input-area"
    >
      <label for="custom-class-input">{{
        $t("character_creation.classes.modal.inputs.class")
      }}</label>
      <input
        id="custom-class-input"
        v-model="classData.name"
        @input="checkIsValid"
      >
    </div>

    <h1 class="bonus-header card-header">
      {{ $t("general_labels.select_bonus") }}
    </h1>

    <div
      v-if="lands && lands.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ lands.amount }}
        {{
          lands.amount === 1
            ? $t("general_labels.land")
            : $t("general_labels.lands")
        }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t("character_creation.classes.druid.land") }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(land, landIndex) in lands.choices"
          :id="`land-bonus-${landIndex}`"
          :key="`land-bonus-${landIndex}`"
          class="bonus-item card pack-item land-item"
          :class="{ selected: bonuses.lands.selected.includes(land) }"
          :title="`${$t(
            `character_creation.classes.druid.lands.${land}.title`
          )} ${$t(
            'character_creation.classes.modal.buttons.titles.land_bonus'
          )}`"
          :disabled="
            !bonuses.lands.selected.includes(land) && bonuses.lands.amount === 0
          "
          @click="updateLandSelections(land)"
        >
          <div class="pack-div">
            <p class="class-feature-title">
              {{ $t(`character_creation.classes.druid.lands.${land}.title`) }}
            </p>
            <div class="pack-items-list">
              <ul>
                <li
                  v-for="(landSpell, landSpellIndex) in availableLands[land]"
                  :key="`land-spell-${landSpellIndex}`"
                >
                  {{ landSpell }}
                </li>
              </ul>
            </div>
          </div>
        </button>
      </div>
    </div>

    <div
      v-if="fightingStyles && fightingStyles.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ fightingStyles.amount }}
        {{
          fightingStyles.amount === 1
            ? $t("general_labels.fighting_style")
            : $t("general_labels.fighting_styles")
        }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t("character_creation.classes.fighter.fighting_style") }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(fightingStyle, fightingStyleIndex) in fightingStyles.choices"
          :id="`fighting-style-bonus-${fightingStyleIndex}`"
          :key="`fighting-style-bonus-${fightingStyleIndex}`"
          class="bonus-item card fighting-style-item"
          :class="{
            selected: bonuses.fightingStyles.selected.includes(fightingStyle),
          }"
          :title="`${$t(
            `character_creation.classes.fighter.fighting_styles.${fightingStyle}.title`
          )} ${$t(
            'character_creation.classes.modal.buttons.titles.fighting_style_bonus'
          )}`"
          :disabled="
            !bonuses.fightingStyles.selected.includes(fightingStyle) &&
              bonuses.fightingStyles.amount === 0
          "
          @click="updateFightingStyleSelections(fightingStyle)"
        >
          <p class="class-feature-title">
            {{
              $t(
                `character_creation.classes.fighter.fighting_styles.${fightingStyle}.title`
              )
            }}
          </p>
          <p class="class-feature-description">
            {{
              $t(
                `character_creation.classes.fighter.fighting_styles.${fightingStyle}.description`
              )
            }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="favoredEnemies && favoredEnemies.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ favoredEnemies.amount }}
        {{
          favoredEnemies.amount === 1
            ? $t("general_labels.favored_enemy")
            : $t("general_labels.favored_enemies")
        }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t("character_creation.classes.ranger.favored_enemy.subheader") }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(favoredEnemy, favoredEnemyIndex) in favoredEnemies.choices"
          :id="`favored-enemy-bonus-${favoredEnemyIndex}`"
          :key="`favored-enemy-bonus-${favoredEnemyIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.favoredEnemies.selected.includes(favoredEnemy),
          }"
          :title="`${favoredEnemy} ${$t(
            'character_creation.classes.modal.buttons.titles.favored_enemy'
          )}`"
          :disabled="
            !bonuses.favoredEnemies.selected.includes(favoredEnemy) &&
              bonuses.favoredEnemies.amount === 0
          "
          @click="updateFavoredEnemySelections(favoredEnemy)"
        >
          <p class="bonus-item-label favored-enemy-bonus-item-label">
            {{ favoredEnemy }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="favoredEnemies && favoredEnemies.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ enemyLanguages.amount }}
        {{
          enemyLanguages.amount === 1
            ? $t("general_labels.enemy_language")
            : $t("general_labels.enemy_languages")
        }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t("character_creation.classes.ranger.enemy_languages") }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(enemyLanguage, enemyLanguageIndex) in enemyLanguages.choices"
          :id="`enemy-languages-bonus-${enemyLanguageIndex}`"
          :key="`enemy-languages-bonus-${enemyLanguageIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.enemyLanguages.selected.includes(enemyLanguage),
          }"
          :title="`${enemyLanguage} ${$t(
            'character_creation.classes.modal.buttons.titles.enemy_languages'
          )}`"
          :disabled="
            (!bonuses.enemyLanguages.selected.includes(enemyLanguage) &&
              bonuses.enemyLanguages.amount === 0) ||
              !allowedEnemyLanguages.includes(enemyLanguage)
          "
          @click="updateEnemyLanguageSelections(enemyLanguage)"
        >
          <p class="bonus-item-label enemy-language-bonus-item-label">
            {{ enemyLanguage }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="favoredTerrains && favoredTerrains.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ favoredTerrains.amount }}
        {{
          favoredTerrains.amount === 1
            ? $t("general_labels.favored_terrain")
            : $t("general_labels.favored_terrains")
        }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t("character_creation.classes.ranger.favored_terrain.subheader") }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(
            favoredTerrain, favoredTerrainIndex
          ) in favoredTerrains.choices"
          :id="`favored-terrain-bonus-${favoredTerrainIndex}`"
          :key="`favored-terrain-bonus-${favoredTerrainIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.favoredTerrains.selected.includes(favoredTerrain),
          }"
          :title="`${favoredTerrain} ${$t(
            'character_creation.classes.modal.buttons.titles.favored_terrain'
          )}`"
          :disabled="
            !bonuses.favoredTerrains.selected.includes(favoredTerrain) &&
              bonuses.favoredTerrains.amount === 0
          "
          @click="updateFavoredTerrainSelections(favoredTerrain)"
        >
          <p class="bonus-item-label">
            {{ favoredTerrain }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="dragonAncestors && dragonAncestors.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ dragonAncestors.amount }}
        {{
          dragonAncestors.amount === 1
            ? $t("general_labels.dragon_ancestor")
            : $t("general_labels.dragon_ancestors")
        }}
      </h1>
      <h2 class="mini-subheader">
        {{
          $t("character_creation.classes.sorcerer.dragon_ancestor.subheader")
        }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(
            dragonAncestor, dragonAncestorIndex
          ) in dragonAncestors.choices"
          :id="`dragon-ancestor-bonus-${dragonAncestorIndex}`"
          :key="`dragon-ancestor-bonus-${dragonAncestorIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.dragonAncestors.selected.includes(dragonAncestor),
          }"
          :title="`${dragonAncestor.dragon} ${$t(
            'character_creation.classes.modal.buttons.titles.dragon_ancestor'
          )}`"
          :disabled="
            !bonuses.dragonAncestors.selected.includes(dragonAncestor) &&
              bonuses.dragonAncestors.amount === 0
          "
          @click="updateDragonAncestorSelections(dragonAncestor)"
        >
          <p class="bonus-item-label-large">
            {{ dragonAncestor.dragon }}
          </p>
          <p class="bonus-item-label">
            {{ dragonAncestor.damageType }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="hitPoints && hitPoints.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ hitPoints.amount }}
        {{ $t("character_creation.classes.labels.hit_points_value") }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t("character_creation.classes.labels.hit_points_value_subheader") }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(hitPoint, hitPointIndex) in hitPoints.choices"
          :id="`hit-point-bonus-${hitPointIndex}`"
          :key="`hit-point-bonus-${hitPointIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.hitPoints.selected.includes(hitPoint) }"
          :title="`${hitPoint} ${$t(
            'character_creation.classes.modal.buttons.titles.hit_point_bonus'
          )}`"
          :disabled="
            !bonuses.hitPoints.selected.includes(hitPoint) &&
              bonuses.hitPoints.amount === 0
          "
          @click="updateHitPointSelections(hitPoint)"
        >
          <p class="bonus-item-number">
            {{ hitPoint }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="stats && stats.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ stats.amount }}
        {{
          stats.amount === 1
            ? $t("general_labels.stat_proficiency")
            : $t("general_labels.stat_proficiencies")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(stat, statIndex) in stats.choices"
          :id="`stat-bonus-${statIndex}`"
          :key="`stat-bonus-${statIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.stats.selected.includes(stat) }"
          :title="`${stat} ${$t(
            'character_creation.classes.modal.buttons.titles.stat_bonus'
          )}`"
          :disabled="
            !bonuses.stats.selected.includes(stat) && bonuses.stats.amount === 0
          "
          @click="updateStatSelections(stat)"
        >
          <p class="bonus-item-label">
            {{ stat }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="skills && skills.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ skills.amount }}
        {{
          skills.amount === 1
            ? $t("general_labels.skill_proficiency")
            : $t("general_labels.skill_proficiencies")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(skill, skillIndex) in skills.choices"
          :id="`skill-bonus-${skillIndex}`"
          :key="`skill-bonus-${skillIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.skills.selected.includes(skill) }"
          :title="`${skill} ${$t(
            'character_creation.classes.modal.buttons.titles.skill_bonus'
          )}`"
          :disabled="
            !bonuses.skills.selected.includes(skill) &&
              bonuses.skills.amount === 0
          "
          @click="updateSkillSelections(skill)"
        >
          <p class="bonus-item-label skill-bonus-item-label">
            {{ skill }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="expertises && expertises.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ expertises.amount }}
        {{
          expertises.amount === 1
            ? $t("general_labels.expertise")
            : $t("general_labels.expertises")
        }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t("character_creation.classes.rogue.expertise.subheader_1") }}
      </h2>
      <h2 class="mini-subheader">
        {{ $t("character_creation.classes.rogue.expertise.subheader_2") }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(expertise, expertiseIndex) in expertises.choices"
          :id="`expertise-bonus-${expertiseIndex}`"
          :key="`expertise-bonus-${expertiseIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.expertises.selected.includes(expertise) }"
          :title="`${expertise} ${$t(
            'character_creation.classes.modal.buttons.titles.expertise_bonus'
          )}`"
          :disabled="
            (!bonuses.expertises.selected.includes(expertise) &&
              bonuses.expertises.amount === 0) ||
              (!bonuses.skills.selected.includes(expertise) &&
                expertiseIndex !== 0)
          "
          @click="updateExpertiseSelections(expertise)"
        >
          <p class="bonus-item-label expertise-bonus-item-label">
            {{ expertise }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="spellModifiers && spellModifiers.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ spellModifiers.amount }}
        {{
          spellModifiers.amount === 1
            ? $t("general_labels.spell_modifier")
            : $t("general_labels.spell_modifiers")
        }}
      </h1>
      <h2 class="mini-subheader">
        {{ $t("character_creation.classes.labels.spell_modifier") }}
      </h2>
      <div class="bonus-item-area">
        <button
          v-for="(spellModifier, spellModifierIndex) in spellModifiers.choices"
          :id="`spell-modifier-bonus-${spellModifierIndex}`"
          :key="`spell-modifier-bonus-${spellModifierIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.spellModifiers.selected.includes(spellModifier),
          }"
          :title="`${spellModifier} ${$t(
            'character_creation.classes.modal.buttons.titles.spell_modifier_bonus'
          )}`"
          :disabled="
            !bonuses.spellModifiers.selected.includes(spellModifier) &&
              bonuses.spellModifiers.amount === 0
          "
          @click="updateSpellModifierSelections(spellModifier)"
        >
          <p class="bonus-item-label">
            {{ spellModifier }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="cantrips && cantrips.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ cantrips.amount }}
        {{
          cantrips.amount === 1
            ? $t("general_labels.cantrip")
            : $t("general_labels.cantrips")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(cantrip, cantripIndex) in cantrips.choices"
          :id="`cantrip-bonus-${cantripIndex}`"
          :key="`cantrip-bonus-${cantripIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.cantrips.selected.includes(cantrip) }"
          :title="`${cantrip.name} ${$t(
            'character_creation.classes.modal.buttons.titles.cantrip_bonus'
          )}`"
          :disabled="
            !bonuses.cantrips.selected.includes(cantrip) &&
              bonuses.cantrips.amount === 0
          "
          @click="openModalWithSpellData(cantrip)"
        >
          <div class="icons-area">
            <mdicon
              v-if="cantrip.damage"
              class="attack-icon icon"
              name="sword-cross"
            />
            <mdicon
              v-if="cantrip.healing"
              class="heal-icon icon"
              name="bottle-tonic-plus"
            />
          </div>
          <p class="bonus-item-label">
            {{ cantrip.name }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="level1Spells && level1Spells.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ level1Spells.amount }}
        {{
          level1Spells.amount === 1
            ? $t("general_labels.level_1_spell")
            : $t("general_labels.level_1_spells")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(level1Spell, level1SpellIndex) in level1Spells.choices"
          :id="`level-1-spell-bonus-${level1SpellIndex}`"
          :key="`level-1-spell-bonus-${level1SpellIndex}`"
          class="bonus-item card"
          :class="{
            selected: bonuses.level1Spells.selected.includes(level1Spell),
          }"
          :title="`${level1Spell.name} ${$t(
            'character_creation.classes.modal.buttons.titles.level_1_spell_bonus'
          )}`"
          :disabled="
            !bonuses.level1Spells.selected.includes(level1Spell) &&
              bonuses.level1Spells.amount === 0
          "
          @click="openModalWithSpellData(level1Spell)"
        >
          <div class="icons-area">
            <mdicon
              v-if="level1Spell.damage"
              class="attack-icon icon"
              name="sword-cross"
            />
            <mdicon
              v-if="level1Spell.healing"
              class="heal-icon icon"
              name="bottle-tonic-plus"
            />
          </div>
          <p class="bonus-item-label">
            {{ level1Spell.name }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="tools && tools.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ tools.amount }}
        {{
          tools.amount === 1
            ? $t("general_labels.tool_proficiency")
            : $t("general_labels.tool_proficiencies")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(tool, toolIndex) in tools.choices"
          :id="`tool-bonus-${toolIndex}`"
          :key="`tool-bonus-${toolIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.tools.selected.includes(tool) }"
          :title="`${tool} ${$t(
            'character_creation.classes.modal.buttons.titles.tool_bonus'
          )}`"
          :disabled="
            !bonuses.tools.selected.includes(tool) && bonuses.tools.amount === 0
          "
          @click="updateToolSelections(tool)"
        >
          <p class="bonus-item-label">
            {{ tool }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="armors && armors.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ armors.amount }}
        {{
          armors.amount === 1
            ? $t("general_labels.armor_proficiency")
            : $t("general_labels.armor_proficiencies")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(armor, armorIndex) in armors.choices"
          :id="`armor-bonus-${armorIndex}`"
          :key="`armor-bonus-${armorIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.armors.selected.includes(armor) }"
          :title="`${armor} ${$t(
            'character_creation.classes.modal.buttons.titles.armor_bonus'
          )}`"
          :disabled="
            !bonuses.armors.selected.includes(armor) &&
              bonuses.armors.amount === 0
          "
          @click="updateArmorSelections(armor)"
        >
          <p class="bonus-item-label">
            {{ armor }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="weapons && weapons.choices"
      class="bonus-section"
    >
      <h1 class="card-subheader">
        {{ $t("general_labels.choose") }}
        {{ weapons.amount }}
        {{
          weapons.amount === 1
            ? $t("general_labels.weapon_proficiency")
            : $t("general_labels.weapon_proficiencies")
        }}
      </h1>
      <div class="bonus-item-area">
        <button
          v-for="(weapon, weaponIndex) in weapons.choices"
          :id="`weapon-bonus-${weaponIndex}`"
          :key="`weapon-bonus-${weaponIndex}`"
          class="bonus-item card"
          :class="{ selected: bonuses.weapons.selected.includes(weapon) }"
          :title="`${weapon} ${$t(
            'character_creation.classes.modal.buttons.titles.weapon_bonus'
          )}`"
          :disabled="
            !bonuses.weapons.selected.includes(weapon) &&
              bonuses.weapons.amount === 0
          "
          @click="updateWeaponSelections(weapon)"
        >
          <p class="bonus-item-label">
            {{ weapon }}
          </p>
        </button>
      </div>
    </div>

    <div
      v-if="equipment && equipment.choices"
      class="bonus-section"
    >
      <div
        v-for="(choice, equipmentIndex) in equipment.choices"
        :key="`equipment-choice-${equipmentIndex}`"
        class="bonus-section-loop"
      >
        <h1 class="card-subheader">
          {{ $t("general_labels.choose") }}
          {{ choice.amount }}
          {{
            choice.amount === 1
              ? $t("general_labels.equipment_item")
              : $t("general_labels.equipment_items")
          }}
        </h1>
        <div
          v-for="(itemGroup, choiceIndex) in choice.choices"
          :key="`equipment-item-group-${choiceIndex}`"
          class="bonus-item-area item-group-area"
          :class="{
            'item-group-area-or': choiceIndex < choice.choices.length - 1,
          }"
        >
          <div class="sub-area">
            <button
              v-for="(item, itemIndex) in getAvailableItems(
                itemGroup,
                choice.choices
              )"
              :id="`equipment-bonus-${itemIndex}`"
              :key="`equipment-item-${itemIndex}`"
              class="bonus-item card"
              :class="{
                selected: choice.selected.includes(item),
                'pack-item': checkIsAPack(itemGroup),
              }"
              :title="`${
                item.pack ? $t(`packs.${item.pack}.title`) : item
              } ${$t(
                'character_creation.classes.modal.buttons.titles.general'
              )}`"
              :disabled="!choice.selected.includes(item) && choice.amount === 0"
              @click="
                updateEquipmentSelections(
                  item,
                  equipment.choices.indexOf(choice)
                )
              "
            >
              <div
                v-if="checkIsAPack(itemGroup)"
                class="pack-div"
              >
                <p class="class-feature-title">
                  {{ $t(`packs.${item.pack}.title`) }}
                </p>
                <div class="pack-items-list">
                  <ul>
                    <li
                      v-for="(packItem, packIndex) in packs[item.pack]"
                      :key="`pack-item-${packIndex}`"
                    >
                      {{ packItem }}
                    </li>
                  </ul>
                </div>
              </div>
              <p
                v-else
                class="bonus-item-label"
              >
                {{ item }}
              </p>
            </button>
          </div>
          <p
            v-if="choiceIndex < choice.choices.length - 1"
            class="equipment-or"
          >
            {{ $t("general_labels.or").toUpperCase() }}
          </p>
        </div>
      </div>
    </div>

    <div
      v-if="showSpellData"
      id="spell-data-modal"
      class="modal"
    >
      <div
        id="spell-data-card"
        v-on-clickaway="closeModal"
        class="card"
      >
        <div id="spell-data-header-area">
          <h1
            id="spell-data-header"
            class="card-header"
          >
            {{ displayedSpellData.name }}
          </h1>

          <button
            class="close-modal-button icon-button"
            :title="$t('spell_library.buttons.titles.close')"
            @click="closeModal"
          >
            <mdicon name="close" />
          </button>
        </div>

        <div id="spell-data-body-area">
          <SpellData :spellData="displayedSpellData" />
        </div>

        <div
          id="spell-data-footer-area"
          class="card-footer"
        >
          <button
            v-if="
              !bonuses[displayedSpellData.type].selected.includes(
                displayedSpellData
              )
            "
            id="learn-spell-button"
            class="primary-button"
            :title="$t('spell_library.buttons.titles.learn_spell')"
            @click="updateSpellSelections(displayedSpellData.type)"
          >
            {{ $t("spell_library.buttons.learn_spell") }}
          </button>
          <button
            v-else
            id="unlearn-spell-button"
            class="red-button"
            :title="$t('spell_library.buttons.titles.forget_spell')"
            @click="updateSpellSelections(displayedSpellData.type)"
          >
            {{ $t("spell_library.buttons.forget_spell") }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mixin as clickaway } from "vue-clickaway";
import { isEqual } from "lodash";
import cantripsJSON from "@/dataJSON/spellsJSON/cantripsJSON";
import level1JSON from "@/dataJSON/spellsJSON/level1JSON";
import SpellData from "@/components/spellLibrary/SpellData.vue";

export default {
  name: "BonusSelections",
  components: {
    SpellData,
  },
  mixins: [clickaway],
  props: {
    classData: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      allowedEnemyLanguages: [],
      availableArmors: [
        this.$t("armors.breastplate"),
        this.$t("armors.chain_mail"),
        this.$t("armors.chain_shirt"),
        this.$t("armors.half_plate"),
        this.$t("armors.hide"),
        this.$t("armors.leather"),
        this.$t("armors.padded"),
        this.$t("armors.plate"),
        this.$t("armors.ring_mail"),
        this.$t("armors.scale_mail"),
        this.$t("armors.shield"),
        this.$t("armors.splint"),
        this.$t("armors.studded_leather"),
        this.$t("armors.wooden_shield"),
      ],
      availableFavoredEnemies: [
        this.$t("enemy_types.aberrations"),
        this.$t("enemy_types.beasts"),
        this.$t("enemy_types.celestials"),
        this.$t("enemy_types.constructs"),
        this.$t("enemy_types.dragons"),
        this.$t("enemy_types.elementals"),
        this.$t("enemy_types.fey"),
        this.$t("enemy_types.fiends"),
        this.$t("enemy_types.giants"),
        this.$t("enemy_types.monstrosities"),
        this.$t("enemy_types.oozes"),
        this.$t("enemy_types.plants"),
        this.$t("enemy_types.undead"),
      ],
      availableFavoredTerrains: [
        this.$t("terrains.arctic"),
        this.$t("terrains.coast"),
        this.$t("terrains.desert"),
        this.$t("terrains.forest"),
        this.$t("terrains.grassland"),
        this.$t("terrains.mountain"),
        this.$t("terrains.swamp"),
      ],
      availableLands: {
        arctic: [
          this.$t("character_creation.classes.druid.lands.arctic.hold_person"),
          this.$t("character_creation.classes.druid.lands.arctic.spike_growth"),
          this.$t("character_creation.classes.druid.lands.arctic.sleet_storm"),
          this.$t("character_creation.classes.druid.lands.arctic.slow"),
          this.$t(
            "character_creation.classes.druid.lands.arctic.freedom_of_movement"
          ),
          this.$t("character_creation.classes.druid.lands.arctic.ice_storm"),
          this.$t(
            "character_creation.classes.druid.lands.arctic.commune_with_nature"
          ),
          this.$t("character_creation.classes.druid.lands.arctic.cone_of_cold"),
        ],
        coastal: [
          this.$t(
            "character_creation.classes.druid.lands.coastal.mirror_image"
          ),
          this.$t("character_creation.classes.druid.lands.coastal.misty_step"),
          this.$t(
            "character_creation.classes.druid.lands.coastal.water_breathing"
          ),
          this.$t("character_creation.classes.druid.lands.coastal.water_walk"),
          this.$t(
            "character_creation.classes.druid.lands.coastal.control_water"
          ),
          this.$t(
            "character_creation.classes.druid.lands.coastal.freedom_of_movement"
          ),
          this.$t(
            "character_creation.classes.druid.lands.coastal.conjure_elemental"
          ),
          this.$t("character_creation.classes.druid.lands.coastal.scrying"),
        ],
        desert: [
          this.$t("character_creation.classes.druid.lands.desert.blur"),
          this.$t("character_creation.classes.druid.lands.desert.silence"),
          this.$t(
            "character_creation.classes.druid.lands.desert.create_food_and_water"
          ),
          this.$t(
            "character_creation.classes.druid.lands.desert.protection_from_energy"
          ),
          this.$t("character_creation.classes.druid.lands.desert.blight"),
          this.$t(
            "character_creation.classes.druid.lands.desert.hallucinatory_terrain"
          ),
          this.$t(
            "character_creation.classes.druid.lands.desert.insect_plague"
          ),
          this.$t(
            "character_creation.classes.druid.lands.desert.wall_of_stone"
          ),
        ],
        forest: [
          this.$t("character_creation.classes.druid.lands.forest.barkskin"),
          this.$t("character_creation.classes.druid.lands.forest.spider_climb"),
          this.$t(
            "character_creation.classes.druid.lands.forest.call_lightning"
          ),
          this.$t("character_creation.classes.druid.lands.forest.plant_growth"),
          this.$t("character_creation.classes.druid.lands.forest.divination"),
          this.$t(
            "character_creation.classes.druid.lands.forest.freedom_of_movement"
          ),
          this.$t(
            "character_creation.classes.druid.lands.forest.commune_with_nature"
          ),
          this.$t("character_creation.classes.druid.lands.forest.tree_stride"),
        ],
        grassland: [
          this.$t(
            "character_creation.classes.druid.lands.grassland.invisibility"
          ),
          this.$t(
            "character_creation.classes.druid.lands.grassland.pass_without_trace"
          ),
          this.$t("character_creation.classes.druid.lands.grassland.daylight"),
          this.$t("character_creation.classes.druid.lands.grassland.haste"),
          this.$t(
            "character_creation.classes.druid.lands.grassland.divination"
          ),
          this.$t(
            "character_creation.classes.druid.lands.grassland.freedom_of_movement"
          ),
          this.$t("character_creation.classes.druid.lands.grassland.dream"),
          this.$t(
            "character_creation.classes.druid.lands.grassland.insect_plague"
          ),
        ],
        mountain: [
          this.$t(
            "character_creation.classes.druid.lands.mountain.spider_climb"
          ),
          this.$t(
            "character_creation.classes.druid.lands.mountain.spike_growth"
          ),
          this.$t(
            "character_creation.classes.druid.lands.mountain.lightning_bolt"
          ),
          this.$t(
            "character_creation.classes.druid.lands.mountain.meld_into_stone"
          ),
          this.$t(
            "character_creation.classes.druid.lands.mountain.stone_shape"
          ),
          this.$t("character_creation.classes.druid.lands.mountain.stoneskin"),
          this.$t("character_creation.classes.druid.lands.mountain.passwall"),
          this.$t(
            "character_creation.classes.druid.lands.mountain.wall_of_stone"
          ),
        ],
        swamp: [
          this.$t("character_creation.classes.druid.lands.swamp.acid_arrow"),
          this.$t("character_creation.classes.druid.lands.swamp.darkness"),
          this.$t("character_creation.classes.druid.lands.swamp.water_walk"),
          this.$t(
            "character_creation.classes.druid.lands.swamp.stinking_cloud"
          ),
          this.$t(
            "character_creation.classes.druid.lands.swamp.freedom_of_movement"
          ),
          this.$t(
            "character_creation.classes.druid.lands.swamp.locate_creature"
          ),
          this.$t("character_creation.classes.druid.lands.swamp.insect_plague"),
          this.$t("character_creation.classes.druid.lands.swamp.scrying"),
        ],
      },
      availableLanguages: [
        this.$t("languages.abyssal"),
        this.$t("languages.celestial"),
        this.$t("languages.common"),
        this.$t("languages.deep_speech"),
        this.$t("languages.draconic"),
        this.$t("languages.dwarvish"),
        this.$t("languages.elvish"),
        this.$t("languages.giant"),
        this.$t("languages.gnomish"),
        this.$t("languages.goblin"),
        this.$t("languages.halfling"),
        this.$t("languages.infernal"),
        this.$t("languages.orc"),
        this.$t("languages.primordial"),
        this.$t("languages.sylvan"),
        this.$t("languages.undercommon"),
      ],
      availableMartialWeapons: [
        this.$t("proficiencies.battleaxe"),
        this.$t("proficiencies.blowgun"),
        this.$t("proficiencies.flail"),
        this.$t("proficiencies.glaive"),
        this.$t("proficiencies.greataxe"),
        this.$t("proficiencies.greatsword"),
        this.$t("proficiencies.halberd"),
        this.$t("proficiencies.hand_crossbow"),
        this.$t("proficiencies.heavy_crossbow"),
        this.$t("proficiencies.lance"),
        this.$t("proficiencies.longbow"),
        this.$t("proficiencies.longsword"),
        this.$t("proficiencies.maul"),
        this.$t("proficiencies.morningstar"),
        this.$t("proficiencies.net"),
        this.$t("proficiencies.pike"),
        this.$t("proficiencies.rapier"),
        this.$t("proficiencies.scimitar"),
        this.$t("proficiencies.shortsword"),
        this.$t("proficiencies.trident"),
        this.$t("proficiencies.war_pick"),
        this.$t("proficiencies.warhammer"),
        this.$t("proficiencies.whip"),
      ],
      availableMusicalInstruments: [
        this.$t("musical_instruments.bagpipes"),
        this.$t("musical_instruments.drum"),
        this.$t("musical_instruments.dulcimer"),
        this.$t("musical_instruments.flute"),
        this.$t("musical_instruments.lute"),
        this.$t("musical_instruments.lyre"),
        this.$t("musical_instruments.horn"),
        this.$t("musical_instruments.pan_flute"),
        this.$t("musical_instruments.shawm"),
        this.$t("musical_instruments.viol"),
      ],
      availableSimpleMeleeWeapons: [
        this.$t("proficiencies.club"),
        this.$t("proficiencies.dagger"),
        this.$t("proficiencies.greatclub"),
        this.$t("proficiencies.handaxe"),
        this.$t("proficiencies.javelin"),
        this.$t("proficiencies.light_hammer"),
        this.$t("proficiencies.mace"),
        this.$t("proficiencies.quarterstaff"),
        this.$t("proficiencies.sickle"),
        this.$t("proficiencies.spear"),
      ],
      availableSimpleWeapons: [
        this.$t("proficiencies.club"),
        this.$t("proficiencies.dagger"),
        this.$t("proficiencies.dart"),
        this.$t("proficiencies.greatclub"),
        this.$t("proficiencies.handaxe"),
        this.$t("proficiencies.javelin"),
        this.$t("proficiencies.light_crossbow"),
        this.$t("proficiencies.light_hammer"),
        this.$t("proficiencies.mace"),
        this.$t("proficiencies.quarterstaff"),
        this.$t("proficiencies.shortbow"),
        this.$t("proficiencies.sickle"),
        this.$t("proficiencies.sling"),
        this.$t("proficiencies.spear"),
      ],
      availableSkills: [
        this.$t("skills.acrobatics"),
        this.$t("skills.animal_handling"),
        this.$t("skills.arcana"),
        this.$t("skills.athletics"),
        this.$t("skills.deception"),
        this.$t("skills.history"),
        this.$t("skills.insight"),
        this.$t("skills.intimidation"),
        this.$t("skills.investigation"),
        this.$t("skills.medicine"),
        this.$t("skills.nature"),
        this.$t("skills.perception"),
        this.$t("skills.performance"),
        this.$t("skills.persuasion"),
        this.$t("skills.religion"),
        this.$t("skills.sleight_of_hand"),
        this.$t("skills.stealth"),
        this.$t("skills.survival"),
      ],
      availableStats: [
        this.$t("stats.charisma"),
        this.$t("stats.constitution"),
        this.$t("stats.dexterity"),
        this.$t("stats.intelligence"),
        this.$t("stats.strength"),
        this.$t("stats.wisdom"),
      ],
      enemyLanguagesSpoken: {
        aberrations: [
          this.$t("languages.deep_speech"),
          this.$t("languages.undercommon"),
        ],
        beasts: [],
        celestials: [this.$t("languages.celestial")],
        constructs: [],
        dragons: [this.$t("languages.draconic")],
        elementals: [this.$t("languages.primordial")],
        fey: [this.$t("languages.sylvan")],
        fiends: [this.$t("languages.abyssal"), this.$t("languages.infernal")],
        giants: [this.$t("languages.giant")],
        monstrosities: [
          this.$t("languages.primordial"),
          this.$t("languages.sylvan"),
          this.$t("languages.undercommon"),
        ],
        oozes: [],
        plants: [],
        undead: [],
      },
      packs: {
        burglars_pack: [
          this.$t("packs.burglars_pack.backpack"),
          this.$t("packs.burglars_pack.ball_bearings"),
          this.$t("packs.burglars_pack.string"),
          this.$t("packs.burglars_pack.bell"),
          this.$t("packs.burglars_pack.candles"),
          this.$t("packs.burglars_pack.crowbar"),
          this.$t("packs.burglars_pack.hammer"),
          this.$t("packs.burglars_pack.pitons"),
          this.$t("packs.burglars_pack.hooded_lantern"),
          this.$t("packs.burglars_pack.oil_flasks"),
          this.$t("packs.burglars_pack.rations"),
          this.$t("packs.burglars_pack.tinderbox"),
          this.$t("packs.burglars_pack.waterskin"),
          this.$t("packs.burglars_pack.hempen_rope"),
        ],
        diplomats_pack: [
          this.$t("packs.diplomats_pack.chest"),
          this.$t("packs.diplomats_pack.maps_and_scrolls"),
          this.$t("packs.diplomats_pack.fine_clothes"),
          this.$t("packs.diplomats_pack.bottle_of_ink"),
          this.$t("packs.diplomats_pack.ink_pen"),
          this.$t("packs.diplomats_pack.lamp"),
          this.$t("packs.diplomats_pack.oil_flasks"),
          this.$t("packs.diplomats_pack.paper"),
          this.$t("packs.diplomats_pack.perfume"),
          this.$t("packs.diplomats_pack.sealing_wax"),
          this.$t("packs.diplomats_pack.soap"),
        ],
        dungeoneers_pack: [
          this.$t("packs.dungeoneers_pack.backpack"),
          this.$t("packs.dungeoneers_pack.crowbar"),
          this.$t("packs.dungeoneers_pack.hammer"),
          this.$t("packs.dungeoneers_pack.pitons"),
          this.$t("packs.dungeoneers_pack.torches"),
          this.$t("packs.dungeoneers_pack.tinderbox"),
          this.$t("packs.dungeoneers_pack.rations"),
          this.$t("packs.dungeoneers_pack.waterskin"),
          this.$t("packs.dungeoneers_pack.hempen_rope"),
        ],
        entertainers_pack: [
          this.$t("packs.entertainers_pack.backpack"),
          this.$t("packs.entertainers_pack.bedroll"),
          this.$t("packs.entertainers_pack.costumes"),
          this.$t("packs.entertainers_pack.candles"),
          this.$t("packs.entertainers_pack.rations"),
          this.$t("packs.entertainers_pack.waterskin"),
          this.$t("packs.entertainers_pack.disguise_kit"),
        ],
        explorers_pack: [
          this.$t("packs.explorers_pack.backpack"),
          this.$t("packs.explorers_pack.bedroll"),
          this.$t("packs.explorers_pack.mess_kit"),
          this.$t("packs.explorers_pack.tinderbox"),
          this.$t("packs.explorers_pack.torches"),
          this.$t("packs.explorers_pack.rations"),
          this.$t("packs.explorers_pack.waterskin"),
          this.$t("packs.explorers_pack.hempen_rope"),
        ],
        priests_pack: [
          this.$t("packs.priests_pack.backpack"),
          this.$t("packs.priests_pack.blanket"),
          this.$t("packs.priests_pack.candles"),
          this.$t("packs.priests_pack.tinderbox"),
          this.$t("packs.priests_pack.alms_box"),
          this.$t("packs.priests_pack.incense_blocks"),
          this.$t("packs.priests_pack.censer"),
          this.$t("packs.priests_pack.vestments"),
          this.$t("packs.priests_pack.rations"),
          this.$t("packs.priests_pack.waterskin"),
        ],
        scholars_pack: [
          this.$t("packs.scholars_pack.backpack"),
          this.$t("packs.scholars_pack.book_of_lore"),
          this.$t("packs.scholars_pack.bottle_of_ink"),
          this.$t("packs.scholars_pack.ink_pen"),
          this.$t("packs.scholars_pack.parchment"),
          this.$t("packs.scholars_pack.bag_of_sand"),
          this.$t("packs.scholars_pack.knife"),
        ],
      },
      showSpellData: false,
    };
  },
  computed: {
    armors() {
      return this.bonuses?.armors ?? [];
    },
    bonuses() {
      return this.classData?.bonuses;
    },
    cantrips() {
      let allowedCantrips = [];
      let filteredCantrips = {};

      if (
        this.classData?.classFeatures?.availableSpells?.cantrips?.length > 0
      ) {
        cantripsJSON.forEach((cantrip) => {
          this.classData?.classFeatures?.availableSpells?.cantrips.forEach(
            (choice) => {
              if (choice === cantrip.id) {
                cantrip.type = "cantrips";
                allowedCantrips.push(cantrip);
              }
            }
          );
        });

        filteredCantrips = {
          choices: allowedCantrips,
          amount: this.bonuses.cantrips.amount,
          selected: this.bonuses.cantrips.selected,
        };
      }

      return filteredCantrips;
    },
    dragonAncestors() {
      return this.bonuses?.dragonAncestors ?? [];
    },
    enemyLanguages() {
      let choices = [];
      if (this.bonuses?.enemyLanguages) {
        if (this.bonuses?.enemyLanguages?.choices?.[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.enemyLanguages.choices = this.availableLanguages;
        }
        choices = this.bonuses.enemyLanguages;
      }
      return choices;
    },
    equipment() {
      return this.bonuses?.equipment ?? [];
    },
    expertises() {
      return this.bonuses?.expertises ?? [];
    },
    favoredEnemies() {
      let choices = [];
      if (this.bonuses?.favoredEnemies) {
        if (this.bonuses?.favoredEnemies?.choices?.[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.favoredEnemies.choices = this.availableFavoredEnemies;
        }
        choices = this.bonuses.favoredEnemies;
      }
      return choices;
    },
    favoredTerrains() {
      let choices = [];
      if (this.bonuses?.favoredTerrains) {
        if (this.bonuses?.favoredTerrains?.choices?.[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.favoredTerrains.choices = this.availableFavoredTerrains;
        }
        choices = this.bonuses.favoredTerrains;
      }
      return choices;
    },
    fightingStyles() {
      return this.bonuses?.fightingStyles ?? [];
    },
    hitPoints() {
      return this.bonuses?.hitPoints ?? [];
    },
    lands() {
      return this.bonuses?.lands ?? [];
    },
    level1Spells() {
      let allowedLevel1Spells = [];
      let filteredLevel1Spells = {};

      if (
        this.classData?.classFeatures?.availableSpells?.level1Spells?.length >
          0 &&
        this.classData?.bonuses?.level1Spells
      ) {
        level1JSON.forEach((level1Spell) => {
          this.classData?.classFeatures?.availableSpells?.level1Spells.forEach(
            (choice) => {
              if (choice === level1Spell.id) {
                level1Spell.type = "level1Spells";
                allowedLevel1Spells.push(level1Spell);
              }
            }
          );
        });

        filteredLevel1Spells = {
          choices: allowedLevel1Spells,
          amount: this.bonuses.level1Spells.amount,
          selected: this.bonuses.level1Spells.selected,
        };
      }

      return filteredLevel1Spells;
    },
    skills() {
      let choices = [];
      if (this.bonuses?.skills) {
        if (this.bonuses?.skills?.choices?.[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.skills.choices = this.availableSkills;
        }
        choices = this.bonuses.skills;
      }
      return choices;
    },
    spellModifiers() {
      let choices = [];
      if (this.bonuses?.spellModifiers) {
        if (this.bonuses?.spellModifiers?.choices?.[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.spellModifiers.choices = this.availableStats;
        }
        choices = this.bonuses.spellModifiers;
      }
      return choices;
    },
    stats() {
      let choices = [];
      if (this.bonuses?.stats) {
        if (this.bonuses?.stats?.choices?.[0] === "all") {
          // eslint-disable-next-line vue/no-side-effects-in-computed-properties
          this.bonuses.stats.choices = this.availableStats;
        }
        choices = this.bonuses.stats;
      }
      return choices;
    },
    tools() {
      let choices = [];
      if (this.bonuses?.tools?.choices?.length > 0) {
        this.bonuses?.tools?.choices?.forEach((choice) => {
          if (choice === "musical_instruments")
            choices.push(this.availableMusicalInstruments);
          else choices.push(choice);
        });
        // eslint-disable-next-line vue/no-side-effects-in-computed-properties
        this.bonuses.tools.choices = choices.flat();
        choices = this.bonuses.tools;
      }
      return choices;
    },
    weapons() {
      return this.bonuses?.weapons ?? [];
    },
  },
  created() {
    this.filterEnemyLanguages();
    this.checkIsValid();
  },
  methods: {
    checkIsAPack(item) {
      return item[0].pack;
    },
    checkIsValid() {
      let landsAreValid = false;
      let fightingStylesAreValid = false;
      let favoredEnemiesAreValid = false;
      let enemyLanguagesAreValid = false;
      let favoredTerrainsAreValid = false;
      let dragonAncestorsAreValid = false;
      let hitPointsAreValid = false;
      let statsAreValid = false;
      let skillsAreValid = false;
      let expertisesAreValid = false;
      let spellModifiersAreValid = false;
      let cantripsAreValid = false;
      let level1SpellsAreValid = false;
      let toolsAreValid = false;
      let armorsAreValid = false;
      let weaponsAreValid = false;
      let equipmentSelectionsAreValid = true;

      if (this.lands && Object.entries(this.lands)?.length > 0) {
        if (this.lands.amount === 0) landsAreValid = true;
      } else landsAreValid = true;

      if (
        this.fightingStyles &&
        Object.entries(this.fightingStyles)?.length > 0
      ) {
        if (this.fightingStyles.amount === 0) fightingStylesAreValid = true;
      } else fightingStylesAreValid = true;

      if (
        this.favoredEnemies &&
        Object.entries(this.favoredEnemies)?.length > 0
      ) {
        if (this.favoredEnemies.amount === 0) favoredEnemiesAreValid = true;
      } else favoredEnemiesAreValid = true;

      if (
        this.enemyLanguages &&
        Object.entries(this.enemyLanguages)?.length > 0
      ) {
        if (this.enemyLanguages.amount === 0) enemyLanguagesAreValid = true;
      } else enemyLanguagesAreValid = true;

      if (
        this.favoredTerrains &&
        Object.entries(this.favoredTerrains)?.length > 0
      ) {
        if (this.favoredTerrains.amount === 0) favoredTerrainsAreValid = true;
      } else favoredTerrainsAreValid = true;

      if (
        this.dragonAncestors &&
        Object.entries(this.dragonAncestors)?.length > 0
      ) {
        if (this.dragonAncestors.amount === 0) dragonAncestorsAreValid = true;
      } else dragonAncestorsAreValid = true;

      if (this.hitPoints && Object.entries(this.hitPoints)?.length > 0) {
        if (this.hitPoints.amount === 0) hitPointsAreValid = true;
      } else hitPointsAreValid = true;

      if (this.stats && Object.entries(this.stats)?.length > 0) {
        if (this.stats.amount === 0) statsAreValid = true;
      } else statsAreValid = true;

      if (this.skills && Object.entries(this.skills)?.length > 0) {
        if (this.skills.amount === 0) skillsAreValid = true;
      } else skillsAreValid = true;

      if (this.expertises && Object.entries(this.expertises)?.length > 0) {
        if (this.expertises.amount === 0) expertisesAreValid = true;
      } else expertisesAreValid = true;

      if (
        this.spellModifiers &&
        Object.entries(this.spellModifiers)?.length > 0
      ) {
        if (this.spellModifiers.amount === 0) spellModifiersAreValid = true;
      } else spellModifiersAreValid = true;

      if (this.cantrips && Object.entries(this.cantrips)?.length > 0) {
        if (this.cantrips.amount === 0) cantripsAreValid = true;
      } else cantripsAreValid = true;

      if (this.level1Spells && Object.entries(this.level1Spells)?.length > 0) {
        if (this.level1Spells.amount === 0) level1SpellsAreValid = true;
      } else level1SpellsAreValid = true;

      if (this.tools && Object.entries(this.tools)?.length > 0) {
        if (this.tools.amount === 0) toolsAreValid = true;
      } else toolsAreValid = true;

      if (this.armors && Object.entries(this.armors)?.length > 0) {
        if (this.armors.amount === 0) armorsAreValid = true;
      } else armorsAreValid = true;

      if (this.weapons && Object.entries(this.weapons)?.length > 0) {
        if (this.weapons.amount === 0) weaponsAreValid = true;
      } else weaponsAreValid = true;

      let equipmentListsValidity = [];
      this.bonuses?.equipment?.choices.forEach((choiceGroup) => {
        equipmentListsValidity.push(choiceGroup?.amount === 0);
      });
      equipmentListsValidity.forEach((validList) => {
        if (!validList) equipmentSelectionsAreValid = false;
      });

      this.$emit(
        "allBonusesSelected",
        landsAreValid &&
          fightingStylesAreValid &&
          favoredEnemiesAreValid &&
          enemyLanguagesAreValid &&
          favoredTerrainsAreValid &&
          dragonAncestorsAreValid &&
          hitPointsAreValid &&
          statsAreValid &&
          skillsAreValid &&
          expertisesAreValid &&
          spellModifiersAreValid &&
          cantripsAreValid &&
          level1SpellsAreValid &&
          toolsAreValid &&
          armorsAreValid &&
          weaponsAreValid &&
          equipmentSelectionsAreValid
      );
    },
    closeModal() {
      this.showSpellData = false;
      this.displayedSpellData = {};
      this.$emit("updateSpellModalIsOpen", false);
    },
    filterEnemyLanguages() {
      if (this.bonuses?.favoredEnemies?.selected?.length > 0) {
        const selectedEnemy =
          this.bonuses.favoredEnemies.selected[0].toLowerCase();
        this.allowedEnemyLanguages = this.enemyLanguagesSpoken[selectedEnemy];
        switch (selectedEnemy) {
          case "beasts":
          case "constructs":
          case "oozes":
          case "plants":
          case "undead":
            this.bonuses.enemyLanguages.amount = 0;
            this.bonuses.enemyLanguages.selected = [];
            break;
          case "celestials":
          case "dragons":
          case "elementals":
          case "fey":
          case "giants":
            this.bonuses.enemyLanguages.amount = 0;
            this.bonuses.enemyLanguages.selected.push(
              this.allowedEnemyLanguages[0]
            );
            break;

          case "aberrations":
          case "fiends":
          case "monstrosities":
            this.bonuses.enemyLanguages.amount = 1;
            break;
          default:
            break;
        }
      } else {
        if (this.bonuses?.enemyLanguages) {
          this.bonuses.enemyLanguages.amount = 0;
          this.bonuses.enemyLanguages.selected = [];
          this.allowedEnemyLanguages = [];
        }
      }
    },
    getAvailableItems(itemList, choiceGroups) {
      const itemLists = {
        all_armors: this.availableArmors,
        martial_weapons: this.availableMartialWeapons,
        musical_instruments: this.availableMusicalInstruments,
        simple_melee_weapons: this.availableSimpleMeleeWeapons,
        simple_weapons: this.availableSimpleWeapons,
      };

      // Filter the item choices so there are no duplicates from other choices arrays
      let fullItemList = [];
      if (itemList?.length > 1) {
        itemList.forEach((itemValue) => {
          if (itemLists[itemValue]) {
            choiceGroups.forEach((group) => {
              if (!isEqual(itemValue, group)) {
                group.forEach((item) => {
                  if (itemLists?.[itemValue]?.includes(item))
                    itemLists[itemValue].splice(item, 1);
                });
              }
            });
            fullItemList.push(itemLists[itemValue]);
          } else fullItemList.push(itemValue);
        });
      } else {
        if (itemLists[itemList]) {
          choiceGroups.forEach((group) => {
            if (!isEqual(itemList, group)) {
              group.forEach((item) => {
                if (itemLists?.[itemList]?.includes(item))
                  itemLists[itemList].splice(item, 1);
              });
            }
          });
          fullItemList.push(itemLists[itemList]);
        }
      }

      let returnList = null;
      if (fullItemList.flat().length > 0) returnList = fullItemList.flat();
      else if (itemLists[itemList]) returnList = itemLists[itemList];
      else returnList = itemList;

      return returnList;
    },
    openModalWithSpellData(spell) {
      this.displayedSpellData = spell;
      this.showSpellData = true;
      this.$emit("updateSpellModalIsOpen", true);
    },
    updateArmorSelections(armor) {
      if (this.bonuses?.armors?.selected?.includes(armor)) {
        this.bonuses.armors.selected.splice(
          this.bonuses.armors.selected.indexOf(armor),
          1
        );
        this.bonuses.armors.amount++;
      } else {
        this.bonuses.armors.selected.push(armor);
        this.bonuses.armors.amount--;
      }
      this.checkIsValid();
    },
    updateDragonAncestorSelections(dragonAncestor) {
      if (this.bonuses?.dragonAncestors?.selected?.includes(dragonAncestor)) {
        this.bonuses.dragonAncestors.selected.splice(
          this.bonuses.dragonAncestors.selected.indexOf(dragonAncestor),
          1
        );
        this.bonuses.dragonAncestors.amount++;
      } else {
        this.bonuses.dragonAncestors.selected.push(dragonAncestor);
        this.bonuses.dragonAncestors.amount--;
      }
      this.checkIsValid();
    },
    updateEnemyLanguageSelections(enemyLanguage) {
      if (this.bonuses?.enemyLanguages?.selected?.includes(enemyLanguage)) {
        this.bonuses.enemyLanguages.selected.splice(
          this.bonuses.enemyLanguages.selected.indexOf(enemyLanguage),
          1
        );
        this.bonuses.enemyLanguages.amount++;
      } else {
        this.bonuses.enemyLanguages.selected.push(enemyLanguage);
        this.bonuses.enemyLanguages.amount--;
      }
      this.checkIsValid();
    },
    updateEquipmentSelections(choice, choicesGroupIndex) {
      if (
        this.bonuses?.equipment?.choices?.[
          choicesGroupIndex
        ]?.selected?.includes(choice)
      ) {
        this.bonuses.equipment.choices[choicesGroupIndex].selected.splice(
          this.bonuses.equipment.choices[choicesGroupIndex].selected.indexOf(
            choice
          ),
          1
        );
        this.bonuses.equipment.choices[choicesGroupIndex].amount++;
      } else {
        this.bonuses.equipment.choices[choicesGroupIndex].selected.push(choice);
        this.bonuses.equipment.choices[choicesGroupIndex].amount--;
      }
      this.checkIsValid();
    },
    updateExpertiseSelections(expertise) {
      if (this.bonuses?.expertises?.selected?.includes(expertise)) {
        this.bonuses.expertises.selected.splice(
          this.bonuses.expertises.selected.indexOf(expertise),
          1
        );
        this.bonuses.expertises.amount++;
      } else {
        this.bonuses.expertises.selected.push(expertise);
        this.bonuses.expertises.amount--;
      }
      this.checkIsValid();
    },
    updateFavoredEnemySelections(favoredEnemy) {
      if (this.bonuses?.favoredEnemies?.selected?.includes(favoredEnemy)) {
        this.bonuses.favoredEnemies.selected.splice(
          this.bonuses.favoredEnemies.selected.indexOf(favoredEnemy),
          1
        );
        this.bonuses.favoredEnemies.amount++;
      } else {
        this.bonuses.favoredEnemies.selected.push(favoredEnemy);
        this.bonuses.favoredEnemies.amount--;
      }
      this.filterEnemyLanguages();
      this.checkIsValid();
    },
    updateFavoredTerrainSelections(favoredTerrain) {
      if (this.bonuses?.favoredTerrains?.selected?.includes(favoredTerrain)) {
        this.bonuses.favoredTerrains.selected.splice(
          this.bonuses.favoredTerrains.selected.indexOf(favoredTerrain),
          1
        );
        this.bonuses.favoredTerrains.amount++;
      } else {
        this.bonuses.favoredTerrains.selected.push(favoredTerrain);
        this.bonuses.favoredTerrains.amount--;
      }
      this.checkIsValid();
    },
    updateFightingStyleSelections(fightingStyle) {
      if (this.bonuses?.fightingStyles?.selected?.includes(fightingStyle)) {
        this.bonuses.fightingStyles.selected.splice(
          this.bonuses.fightingStyles.selected.indexOf(fightingStyle),
          1
        );
        this.bonuses.fightingStyles.amount++;
      } else {
        this.bonuses.fightingStyles.selected.push(fightingStyle);
        this.bonuses.fightingStyles.amount--;
      }
      this.checkIsValid();
    },
    updateHitPointSelections(hitPoint) {
      if (this.bonuses?.hitPoints?.selected?.includes(hitPoint)) {
        this.bonuses.hitPoints.selected.splice(
          this.bonuses.hitPoints.selected.indexOf(hitPoint),
          1
        );
        this.bonuses.hitPoints.amount++;
      } else {
        this.bonuses.hitPoints.selected.push(hitPoint);
        this.bonuses.hitPoints.amount--;
      }
      this.checkIsValid();
    },
    updateLandSelections(land) {
      if (this.bonuses?.lands?.selected?.includes(land)) {
        this.bonuses.lands.selected.splice(
          this.bonuses.lands.selected.indexOf(land),
          1
        );
        this.bonuses.lands.amount++;
      } else {
        this.bonuses.lands.selected.push(land);
        this.bonuses.lands.amount--;
      }
      this.checkIsValid();
    },
    updateSpellModifierSelections(spellModifier) {
      if (this.bonuses?.spellModifiers?.selected?.includes(spellModifier)) {
        this.bonuses.spellModifiers.selected.splice(
          this.bonuses.spellModifiers.selected.indexOf(spellModifier),
          1
        );
        this.bonuses.spellModifiers.amount++;
      } else {
        this.bonuses.spellModifiers.selected.push(spellModifier);
        this.bonuses.spellModifiers.amount--;
      }
      this.checkIsValid();
    },
    updateStatSelections(stat) {
      if (this.bonuses?.stats?.selected?.includes(stat)) {
        this.bonuses.stats.selected.splice(
          this.bonuses.stats.selected.indexOf(stat),
          1
        );
        this.bonuses.stats.amount++;
      } else {
        this.bonuses.stats.selected.push(stat);
        this.bonuses.stats.amount--;
      }
      this.checkIsValid();
    },
    updateSkillSelections(skill) {
      if (this.bonuses?.skills?.selected?.includes(skill)) {
        this.bonuses.skills.selected.splice(
          this.bonuses.skills.selected.indexOf(skill),
          1
        );
        this.bonuses.skills.amount++;

        if (this.bonuses?.expertises?.selected?.includes(skill)) {
          this.bonuses.expertises.selected.splice(
            this.bonuses.expertises.selected.indexOf(skill),
            1
          );
          this.bonuses.expertises.amount++;
        }
      } else {
        this.bonuses.skills.selected.push(skill);
        this.bonuses.skills.amount--;
      }
      this.checkIsValid();
    },
    updateSpellSelections(type) {
      if (this.bonuses?.[type]?.selected?.includes(this.displayedSpellData)) {
        this.bonuses[type].selected.splice(
          this.bonuses[type].selected.indexOf(this.displayedSpellData),
          1
        );
        this.bonuses[type].amount++;
      } else {
        this.bonuses[type].selected.push(this.displayedSpellData);
        this.bonuses[type].amount--;
      }
      this.showSpellData = false;
      this.$emit("updateSpellModalIsOpen", false);
      this.checkIsValid();
    },
    updateToolSelections(tool) {
      if (this.bonuses?.tools?.selected?.includes(tool)) {
        this.bonuses.tools.selected.splice(
          this.bonuses.tools.selected.indexOf(tool),
          1
        );
        this.bonuses.tools.amount++;
      } else {
        this.bonuses.tools.selected.push(tool);
        this.bonuses.tools.amount--;
      }
      this.checkIsValid();
    },
    updateWeaponSelections(weapon) {
      if (this.bonuses?.weapons?.selected?.includes(weapon)) {
        this.bonuses.weapons.selected.splice(
          this.bonuses.weapons.selected.indexOf(weapon),
          1
        );
        this.bonuses.weapons.amount++;
      } else {
        this.bonuses.weapons.selected.push(weapon);
        this.bonuses.weapons.amount--;
      }
      this.checkIsValid();
    },
  },
};
</script>

<style lang="scss" scoped>
.input-area {
  width: 90%;
  padding: 0 32px;
}

.bonus-item-area {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding-bottom: 24px;

  .bonus-item {
    height: 150px;
    width: 150px;
    margin: 8px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: var(--primary-color-transparent);
    border: solid 4px transparent;
    position: relative;
    transition-duration: 0.3s;
    cursor: pointer;

    &:disabled {
      background: $disabled;
      color: var(--secondary-text-color);
      cursor: default !important;
      border: solid 4px transparent !important;
      box-shadow: none !important;

      .icon ::v-deep svg {
        fill: var(--secondary-text-color) !important;
      }
    }

    &:hover {
      border: solid 4px var(--secondary-color);
    }

    .bonus-item-label {
      text-align: center;
      font-size: 18px;
    }

    .bonus-item-label-large {
      text-align: center;
      font-size: 24px;
      margin: 0;
    }
    .bonus-item-number {
      text-align: center;
      font-size: 48px;
      margin: 0;
    }

    .icons-area {
      width: 90%;
      position: absolute;
      top: 4px;
      display: flex;
      justify-content: flex-end;

      .icon ::v-deep svg {
        fill: var(--primary-text-color);
      }
    }
  }
  .land-item {
    .pack-items-list {
      overflow: auto;
      max-height: 80% !important;
    }
  }
  .fighting-style-item {
    height: 225px;
    width: 225px;

    .class-feature-title {
      margin: 0;
      padding-bottom: 16px;
    }

    .class-feature-description {
      font-size: 24px;
      font-weight: normal;
      overflow: auto;
      margin: auto;
      padding-right: 8px;
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(white, 0.7);
    }
  }
  .pack-item {
    height: 282px !important;
    width: 232px !important;
    position: relative;

    .pack-div {
      height: 100%;

      .class-feature-title {
        font-size: 28px;
        margin: 0 12px 4px 12px;
      }

      .pack-items-list {
        overflow: auto;
        max-height: 70%;
        margin-top: 16px;

        ul {
          margin: 0;
          padding-left: 24px;
          padding-right: 8px;

          li {
            text-align: left;
            font-size: 20px;
            font-weight: normal;
          }
        }
      }
      ::-webkit-scrollbar-thumb {
        background: rgba(white, 0.7);
      }
    }
  }
  .selected {
    border: solid 4px var(--secondary-color);
  }
}
.item-group-area {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding-bottom: 24px;

  .sub-area {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
  }

  .equipment-or {
    font-size: 22px;
    font-weight: bold;
  }
}
.item-group-area-or {
  padding-bottom: 0;
}

#spell-data-card {
  width: 60%;
  max-height: 80%;

  #spell-data-header-area {
    display: flex;
    justify-content: flex-end;
    align-items: center;

    .card-header {
      width: 100%;
      margin-right: -48px;
    }

    .close-modal-button {
      align-self: flex-start;
    }
  }

  #spell-data-body-area {
    overflow: auto;
  }
}

.mini-subheader {
  font-size: 24px;
  text-align: center;
  width: 70%;
  margin: -16px auto 24px auto;
}

@media (max-width: $phone) {
  .input-area {
    width: 70%;
    padding: 0 16px;
  }
}
</style>
