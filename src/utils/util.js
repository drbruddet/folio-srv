export const isEmpty = (obj) => {
  if (obj) {
    return JSON.stringify(obj) === '{}';
  }
  return true;
};

export const getPagination = (page, size) => {
  const limit = size ? +size : 100;
  const offset = page ? page * limit : 0;

  return { limit, offset };
};
