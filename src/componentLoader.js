import Vue from "vue";
// Dynamically load components
const registerGlobalComponents = (context) => {
  context.keys().forEach((fileName) => {
    const componentConfig = context(fileName);
    const updatedFileName = fileName.replace(/^\.\//, "").replace(/\.\w+$/, "");

    // Register component globally
    Vue.component(updatedFileName, componentConfig.default || componentConfig);
  });
};

registerGlobalComponents(
  require.context("./assets/icons/AlignmentIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponents(
  require.context("./assets/icons/BagIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponents(
  require.context("./assets/icons/ClassIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponents(
  require.context("./assets/icons/CoinIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponents(
  require.context("./assets/icons/GeneralIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponents(
  require.context("./assets/icons/NavMenuIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponents(
  require.context("./assets/icons/RaceIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponents(
  require.context("./assets/icons/StatsIcons", false, /[\w]+\.vue$/)
);
registerGlobalComponents(
  require.context("./assets/icons/ToolKitIcons", false, /[\w]+\.vue$/)
);
