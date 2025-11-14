const addEndOfDay = (dt) => {
  return new Date(dt.setHours(23, 59, 59, 999));
};

export const FormatDates = (property, others) => {
  let arr = others[property].split(',');
  let newDates = arr.map((date) => new Date(date));

  if (newDates.length === 1) {
    return { [property]: newDates[0] };
  } else if (newDates.length === 2) {
    return {
      [property]: {
        $gte: newDates[0].toString(),
        $lte: addEndOfDay(newDates[1]).toString(),
      },
    };
  }
};

export const FormatContainString = (property, others) => {
  return {
    [property]: {
      $regex: others[property],
      $options: 'i',
    },
  };
};

export const FormatBoolean = (property, others) => {
  return { [property]: others[property] === 'true' };
};

export const SetPopulate = (node, key, value) => {
  let obj = { path: node };

  if (value.length > 0) {
    obj.match = { [key]: value };
  }
  return obj;
};

export const Paginator = (items, page, limit) => {
  page = parseInt(page) || 1;
  limit = limit || 100;
  const offset = (page - 1) * limit;
  const docs = items.slice(offset).slice(0, limit);
  const totalPages = Math.ceil(items.length / limit);
  const prevPage = page - 1 ? page - 1 : null;
  const nextPage = totalPages > page ? page + 1 : null;

  return {
    docs,
    page: items.length > 0 ? page : 0,
    limit,
    prevPage,
    offset,
    hasPrevPage: prevPage !== null,
    nextPage,
    hasNextPage: nextPage !== null,
    totalDocs: items.length,
    totalPages,
  };
};
