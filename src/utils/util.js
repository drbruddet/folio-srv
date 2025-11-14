export const isEmpty = (obj) => {
  if (obj) {
    return JSON.stringify(obj) === '{}';
  }
  return true;
};
