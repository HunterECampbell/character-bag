const logout = (): void => {
  sessionStorage.clear();
  if (!window.location.pathname.includes('/login'))
    window.location.replace(`/login?redirect=${window.location.pathname}`);
};

export default logout;
