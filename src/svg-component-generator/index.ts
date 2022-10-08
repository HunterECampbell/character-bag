#!/usr/bin/env node
import prettier from 'prettier';
import fs from 'fs';

// Helpers
const formatIconName = (name: string) => {
  const trimmedName = name
    .replace(/vasion/gi, '')
    .replace(/icon/gi, '')
    .trim();
  return `Vasion${trimmedName}Icon`;
};
const capitalize = (fileName: string) =>
  fileName.replace(/^\w/, (stringCharacter: string) => stringCharacter.toUpperCase());
const toTitleCase = (fileName: string) => fileName.split('-').map(capitalize).join('');
const removeExtension = (fileName: string) => fileName.replace(/\..*$/, '');
const toFileContents = (fileName: string) => fs.readFileSync(`src/svgs/${fileName}`, 'utf8');
const toTemplateComponent = (iconNames: string[]) => (svgData: string, iconIndex: number) =>
  `
<script lang="ts">
export default {
  name: '${formatIconName(iconNames[iconIndex])}',
}
</script>

<template>
${svgData}
</template>
`;
const indexFile = (fileName: string) => fileName !== 'index.ts';
const toVueFile = (fileNames: string[]) => (componentData: string, componentIndex: number) =>
  fs.writeFileSync(`src/svg-components/${fileNames[componentIndex]}`, componentData);
const addExtension = (extension: string) => (fileName: string) => `${fileName}.${extension}`;
const toExportLine = (iconNames: string[]) => (extension: string, iconIndex: number) =>
  `export { default as ${formatIconName(iconNames[iconIndex])} } from './${extension}';`;
const toMultilineString = (start: string, end: string) => `${start}\n${end}`;
const toFormatted =
  (parser = 'babel') =>
  (source: string) =>
    prettier.format(source, { parser });

// Read file names from disk
const svgFileNames = fs.readdirSync('src/svgs').filter(indexFile);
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
fs.writeFileSync('src/svg-components/index.ts', formattedIndexFile);
// Write the icon-values.ts file
fs.writeFileSync('src/icon-values.ts', formattedIconValues);
