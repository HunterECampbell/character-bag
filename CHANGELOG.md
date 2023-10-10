# CHANGELOG

## 1.5.1 - Small Updates - Oct 9, 2023

- Move Delete Character button to Notes section
- Changed used components from my-component to MyComponent
- Added totals messaging to Healing and Damage modals
- Fix number inputs to stop forcing 0 at start of input
- Make character sheet tabs to scroll only on phone views
- Fix tabbing for MyInput being used in v-for
- Reverted skill modifier input display

## 1.5.0 - Dice Roller - Oct 3, 2023

- Setup dice roller logic with tests
- Build toggle component with storybook story
- Build dice roller

## 1.4.0 - Updated Character Sheet - Oct 2, 2023

- Add project version to alpha label
- Add redirection route when logged out
- Update Character Sheet to have tabs to reduce scrolling

## 1.3.6 - Meta Tags & About Page Update - Sep 28, 2023

- Added meta tags to each page for SEO optimization
- Updated About Page
- Renamed About Page to Welcome Page

## 1.3.5 - Changelog - Sep 26, 2023

- Added changelog

## 1.3.4 - Skills UI Update - Sep 26, 2023

- Change skill input from bonus to level
- Automatically calculates bonus from level input
- Updated loading background for Character Bag Page
- Updated loading message when saving spells

## 1.3.3 - Spells Upgrade 4 - Sep 23, 2023

- Updated wording for spell creation
- Small bug fixes
- Built spell slots store actions and tests
- Built spell slots displays
- Reset spell slots on long rests

## 1.3.2 - Spells Upgrade 3 - Sep 22, 2023

- Built Spell Creation Type modal
- Added disabled states to spells
- Built Learn From Spellbook creation type
- Made responsive

## 1.3.1 - Spells Upgrade 2 - Sep 22, 2023

- Built Spell Carousel
- Added more spell store actions and tests
- Fixed some UI bugs
- Built Manual Spell creation type

## 1.3.0 - Spells Upgrade 1 - Sep 20, 2023

- Change spells textbox to be spell components
- Added new spell store actions and tests
- Built null spellbook area
- Made responsive

## 1.2.1 - Storybook - Sep 18, 2023

- Updated dependencies
- Added storybook with example stories
- Fixed number inputs to clear "0" on focus

## 1.2.0 - Coin Converter Upgrade - Jun 24, 2023

- Fixed alignment UI bugs
- Upgraded coin converter
- Upgraded coin converter unit tests

## 1.1.0 - Character Sheet's Alignment - Jun 21, 2023

- Built Alignment area
- Upgraded Vite
- Wrote unit tests

## 0.12.0 - Welcome Page - Mar 20, 2023

- Added login button to header
- Built Welcome Page
- Made responsive
- 🎉🎉🎉 Published alpha!! 🎉🎉🎉

## 0.11.0 - Character Sheet's Coins - Mar 15, 2023

- Built coins store with tests
- Built Coins area
- Built Add Coins modal
- Built Remove Coins modal
- Built Convert Coins modal
- Fixed some UI bugs
- Updated dependencies
- Fixed modal header icons
- Fixed Death Saves wrapping
- Fixed reordering characters header's responsiveness
- Fixed lint errors

## 0.10.0 - API and Test Updates - Mar 13, 2023

- Convert user UUID to use Google's user ID
- Added authentication to APIs
- Tied up real backend
- Updated broken API calls and wrote tests
- Automatically save character changes

## 0.9.0 - Consent Forms and Email Us - Feb 11, 2023

- Built Consent Form
- Built Terms and Conditions
- Require consent forms to be checkboxed to use the site
- Built Footer and added consent forms to footer
- Built Contact Us Page
- Autopopulate email field is user is logged in
- Made responsive
- Updated API consumptions from POST to PUT
- Added baseURL variable in mocks

## 0.8.1 - Class Rename - Feb 6, 2023

- Change "class" to "characterClass" because "class" is a reserved keyword

## 0.8.0 - Save, Delete, Reorder - Feb 6, 2023

- Added store actions and tests for Reordering characters, deleting characters, and saving characters
- Used store's character actions

## 0.7.0 - Bug Fixes - Feb 4, 2023

- Fixed logout theme changes
- Updated aws version

## 0.6.0 - Settings Page - Feb 3, 2023

- Fixed Skills store location
- Added theme to store with tests
- Built Settings Page with theme options
- Made responsive
- Wrote unit tests

## 0.5.9 - Character Sheet Responsiveness - Feb 3, 2023

- Made entire Character Sheet responsive

## 0.5.8 - Character Sheet's Skills - Feb 2, 2023

- Built Skills store and tests
- Built Skills area

## 0.5.7 - Character Sheet's Ability Scores - Feb 1, 2023

- Added Ability Scores store actions and tests
- Built Ability Score area
- Added constitution bonus to short rest

## 0.5.6 - Character Sheet's Racial Traits and Class Features - Feb 1, 2023

- Built Racial Traits and Class Features area
- Wrote unit tests

## 0.5.5 - Character Sheet's Textareas - Feb 1, 2023

- Built Equipment area
- Built Spells area
- Built Proficiencies area
- Built Notes area
- Built Inventory area
- Built Descriptions area
- Wrote unit tests

## 0.5.4 - Character Sheet's Quick Stats - Jan 31, 2023

- Fix alert text color
- Built Quick Stats area
- Wrote unit tests

## 0.5.3 - Character Sheet's Death Save - Jan 30, 2023

- Built Death Saves area
- Wrote unit tests

## 0.5.2 - Tests - Jan 30, 2023

- Fixed bugs
- Moved Name and XP logic to store and wrote tests for store actions
- Moved Health and Rests logic to store and wrote tests for store actions
- Fixed number inputs
- Disabled Heal button if health is full
- Added Hit Dice logic and tests
- Fixed XP Progress logic
- Added number input constraints for max and min

## 0.5.1 - Character Sheet's Health and Rests Area - Jan 25, 2023

- Fixed data not clearing when switching characters
- Fixed Add XP bugs
- Built Health and Rests area
- Built Heal modal
- Built Take Damage modal
- Built Long Rest modal
- Built Short Rest modal

## 0.5.0 - Character Sheet's Name and XP Area - Jan 24, 2023

- Built Character Sheet Page template
- Updated website to use a dark theme
- Built circular progress bar component
- Built Name and XP area
- Added XP update logic
- Built Add XP modal

## 0.4.0 - Character Bag Page - Jan 21, 2023

- Built Character Bag Page
- Add character mocks and tests
- Allow reordering of characters with drag and drop
- Made responsive
- Wrote unit tests

## 0.3.0 - Header - Jan 21, 2023

- Built header
- Added state persistence
- Added profile settings

## 0.2.0 - Login Page - Jan 19, 2023

- Replaced naiveUI with Quasar
- Removed Quasar to use self-made components
- Build card component
- Added custom built icons
- Built Login Page
- Added Google Auth
- Setup login logic and API consumption
- Setup axios interceptor
- Built loader component
- Built alert component
- Made responsive
- Wrote unit tests

## 0.1.0 - Setup Frontend - Jan 14, 2023

- Deleted all previous work
- Setup Vue 3, eslint, prettier, i18n, scss, msw, axios, and naiveUI
- Added favicon
