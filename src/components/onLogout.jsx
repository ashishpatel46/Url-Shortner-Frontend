export const onLogout = () => {

  localStorage.removeItem('userToken'); 
 
  window.location.href = '/auth'; 
};