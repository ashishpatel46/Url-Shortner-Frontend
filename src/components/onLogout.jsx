export const onLogout = () => {
  // Clear user session or token
  localStorage.removeItem('userToken'); // Example: remove token from local storage
  // Redirect to login page or home page
  window.location.href = '/auth'; // Redirect to the login page
};