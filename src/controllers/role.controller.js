import Role from '../models/role.model';

const findAll = async (req, res) => {
  console.log('passe in findAll');
  const { page, size, select, sort, paginate, ...condition } = req.query;
  const limit = size ? +size : 100;

  let options = {
    page,
    limit,
    sort: sort ? sort : { name: 1 },
  };

  if (select) {
    options.select = select.replaceAll(',', ' ');
  }

  try {
    const data = await Role.find({});
    console.log(data);
    res.status(200).send(data);
    //const data = await Role.paginate({ condition }, options);
    /*res.status(200).send({
      totalItems: data.totalDocs,
      data: data.docs,
      limit: data.limit,
      totalPages: data.totalPages,
      page: data.page === 1 ? data.page : data.page - 1,
      hasNextPage: data.hasNextPage,
      nextPage: data.nextPage,
      hasPrevPage: data.hasPrevPage,
      prevPage: data.prevPage,
    });*/
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const findById = async (req, res) => {
  try {
    const result = await Role.findOne({ _id: req.params.id });

    if (!result) {
      return res.status(404).send({ message: 'No Result Found' });
    }

    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const createOne = async (req, res) => {
  try {
    let newRes = req.body;

    if (newRes._id) {
      delete newRes._id;
    }

    const result = new Role({ name: newRes.name });
    const isSaved = await result.save();
    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const updateById = async (req, res) => {
  try {
    const result = await Role.findOneAndUpdate(
      { _id: req.params.id },
      { ...req.body, _id: req.params.id },
      { new: true, runValidators: true }
    );

    if (result === null) {
      res
        .status(404)
        .send(
          `${req.params.id} not updated! Check if it still exist in the database!`
        );
    }
    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

// BE CAREFUL, this one will destroy all nested documents if it's not set
const updateAndReplaceById = async (req, res) => {
  try {
    let newRes = req.body;

    const result = await Role.findOneAndReplace(
      { _id: req.params.id },
      { ...newRes, _id: req.params.id },
      { new: true, runValidators: true }
    );

    if (result === null) {
      res
        .status(404)
        .send(
          `${req.params.id} not updated! Check if it still exist in the database!`
        );
    }
    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const deleteById = async (req, res) => {
  try {
    const result = await Role.deleteOne({ _id: req.params.id });

    if (result === null) {
      res
        .status(404)
        .send(`${req.params.id} not deleted! It's not in the database`);
    }

    res.status(200).send({
      message: `${req.params.id} well deleted!`,
    });
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const deleteMany = async (req, res) => {
  const condition = {};

  try {
    const result = await Role.deleteMany(condition);
    res.status(200).send({
      message: `${result.deletedCount} items well deleted!`,
    });
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const RoleController = {
  findAll,
  findById,
  createOne,
  updateById,
  updateAndReplaceById,
  deleteById,
  deleteMany,
};

export default RoleController;
