const allIcons = {
  ...import.meta.glob('./assets/icons/AlignmentIcons/*.vue'),
  ...import.meta.glob('./assets/icons/BagIcons/*.vue'),
  ...import.meta.glob('./assets/icons/ClassIcons/*.vue'),
  ...import.meta.glob('./assets/icons/CoinIcons/*.vue'),
  ...import.meta.glob('./assets/icons/GeneralIcons/*.vue'),
  ...import.meta.glob('./assets/icons/NavMenuIcons/*.vue'),
  ...import.meta.glob('./assets/icons/RaceIcons/*.vue'),
  ...import.meta.glob('./assets/icons/StatsIcons/*.vue'),
  ...import.meta.glob('./assets/icons/ToolKitIcons/*.vue'),
};

export default {
  install(app) {
    for (const path in allIcons) {
      const componentName = path.substring(path.lastIndexOf('/') + 1, path.lastIndexOf('.'));
      const modulesConent = allIcons[path];
      modulesConent().then((res) => {
        console.log('here', componentName, res.default, res);
        app.component(componentName, res.default);
      });
    }
  },
};
