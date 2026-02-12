export const setData = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getData = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (err) {
    console.warn(`Invalid JSON for key "${key}"`, err);
    return null;
  }
};

export const removeData = (key) => {
  localStorage.removeItem(key);
};
