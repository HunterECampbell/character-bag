export const sessionStorageMock = (() => {
  let store = {};

  return {
    getItem(key: string) {
      return store[key as keyof typeof store] || null;
    },
    setItem(key: string, value: string) {
      // @ts-expect-error "store" won't be of type "never"
      store[key as keyof typeof store] = value.toString();
    },
    removeItem(key: string) {
      delete store[key as keyof typeof store];
    },
    clear() {
      store = {};
    },
  };
})();
