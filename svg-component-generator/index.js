#!/usr/bin/env node
import prettier from 'prettier';
import fs from 'fs';

// Helpers
const formatIconName = (name) => {
  const trimmedName = name.replace(/icon/gi, '').trim();
  return `${trimmedName}Icon`;
};
const capitalize = (fileName) =>
  fileName.replace(/^\w/, (stringCharacter) => stringCharacter.toUpperCase());
const toTitleCase = (fileName) => fileName.split('-').map(capitalize).join('');
const removeExtension = (fileName) => fileName.replace(/\..*$/, '');
const toFileContents = (fileName) => fs.readFileSync(`src/assets/svgs/${fileName}`, 'utf8');
const toTemplateComponent = (iconNames) => (svgData, iconIndex) => {
  const splitSvgData = svgData.split('<style scoped>');
  console.log(
    'XXXXXXXXXXXXXXXXXXXXXXX',
    svgData === splitSvgData[0],
    svgData[svgData.length - 1],
    svgData.substr(svgData[0].length - 50),
  );
  if (svgData !== splitSvgData[0])
    console.log(
      'YYYYYYYYYYYYYYYYYYYYYYYYY',
      svgData[svgData.length - 1],
      svgData.substr(svgData[0].length - 50),
      splitSvgData[0][splitSvgData[0].length - 1],
      splitSvgData[0].substr(splitSvgData[0].length - 50),
      splitSvgData[1],
    );
  let compString = `
  <script lang="ts">
  export default {
    name: '${formatIconName(iconNames[iconIndex])}',
  }
  </script>

  <template>
  ${splitSvgData[0]}
  </template>
  `;

  // if (splitSvgData[1]) {
  //   compString += `
  //   <style scoped>
  //   ${splitSvgData[1]}
  //   `;
  // }

  return compString;
};
const indexFile = (fileName) => fileName !== 'index.ts';
const toVueFile = (fileNames) => (componentData, componentIndex) =>
  fs.writeFileSync(`src/assets/svg-components/${fileNames[componentIndex]}`, componentData);
const addExtension = (extension) => (fileName) => `${fileName}.${extension}`;
const toExportLine = (iconNames) => (extension, iconIndex) =>
  `export { default as ${formatIconName(iconNames[iconIndex])} } from './${extension}';`;
const toMultilineString = (start, end) => `${start}\n${end}`;
const toFormatted =
  (parser = 'babel') =>
  (source) =>
    prettier.format(source, { parser });

// Read file names from disk
const svgFileNames = fs.readdirSync('src/assets/svgs').filter(indexFile);
// Truncate the `.svg` ending
const fileNames = svgFileNames.map(removeExtension);
// Add `.vue` ending
const vueFileNames = fileNames.map(addExtension('vue'));
// Map filenames to TitleCase
const iconNames = fileNames.map(toTitleCase);
// Create array of contents for each component file-to-be
const fileContents = svgFileNames.map(toFileContents).map(toTemplateComponent(iconNames));
// Create `index.ts` contents
const indexFileContents = vueFileNames.map(toExportLine(iconNames)).reduce(toMultilineString, '');
// Create `icon-values.ts` contents
const iconValuesContents = `
import * as comps from './svg-components';
export const values = {
  ${iconNames.map(
    (n) => `
  ${formatIconName(n)}: {
    component: comps.${formatIconName(n)},
  }`,
  )}
};`;
// Format the file contents before writing to disk
const formattedComponentFiles = fileContents.map(toFormatted('vue'));
const formattedIndexFile = toFormatted()(indexFileContents);
const formattedIconValues = toFormatted()(iconValuesContents);
// Write each component to disk
formattedComponentFiles.map(toVueFile(vueFileNames));
// Write the index.ts file
fs.writeFileSync('src/assets/svg-components/index.ts', formattedIndexFile);
// Write the icon-values.ts file
fs.writeFileSync('src/icon-values.ts', formattedIconValues);
