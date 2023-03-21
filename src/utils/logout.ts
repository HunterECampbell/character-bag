const logout = (): void => {
  sessionStorage.clear();
  window.location.replace('/login');
};

export default logout;
