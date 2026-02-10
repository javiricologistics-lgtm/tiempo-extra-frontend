export const isLogged = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return !!user;
};

export const isAdmin = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.rol === "admin";
};

export const isConductor = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user?.rol === "conductor";
};