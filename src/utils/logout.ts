const logout = (): void => {
  sessionStorage.clear();
  window.location.replace('/');
};

export default logout;
