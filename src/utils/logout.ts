const logout = (): void => {
  sessionStorage.clear();
  window.location.replace(`/login?redirect=${window.location.pathname}`);
};

export default logout;
