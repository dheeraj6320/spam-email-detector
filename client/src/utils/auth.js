export const saveUserToLocalStorage = (userData) => {
  try {
    localStorage.setItem("userInfo", JSON.stringify(userData));
  } catch (err) {
    console.error("Error saving to localStorage:", err);
  }
};

export const getUserFromLocalStorage = () => {
  if (typeof window === "undefined") return null;

  try {
    const user = window.localStorage.getItem("userInfo");
    return user ? JSON.parse(user) : null;
  } catch (err) {
    console.error("Error reading localStorage:", err);
    return null;
  }
};

export const removeUserFromLocalStorage = () => {
  try {
    localStorage.removeItem("userInfo");
  } catch (err) {
    console.error("Error removing:", err);
  }
};

export const isAuthenticated = () => {
  try {
    const user = getUserFromLocalStorage();
    return !!user?.token;
  } catch {
    return false;
  }
};