const logout = (): void => {
  sessionStorage.removeItem('jwt');
  sessionStorage.removeItem('loggedIn');
  if (!window.location.pathname.includes('/login'))
    window.location.replace(`/login?redirect=${window.location.pathname}`);
};

export default logout;
