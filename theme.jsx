let isDark = false;
const listeners = new Set();

export const getIsDark = () => isDark;

const notifyListeners = () => {
  listeners.forEach((listener) => listener(isDark));
};

export const setIsDark = (val) => {
  isDark = val;
  notifyListeners();
};

export const toggleTheme = () => setIsDark(!isDark);

export const subscribeTheme = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};