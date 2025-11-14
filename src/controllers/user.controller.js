import User from '../models/user.model';
import {
  FormatDates,
  FormatContainString,
  FormatBoolean,
  SetPopulate,
  Paginator,
} from '../utils/database.util';

const findAll = async (req, res) => {
  const { page, size, select, sort, paginate, ...others } = req.query;
  let condition = {};
  let populate = [];
  const limit = size ? +size : 100;
  let roleMatch = '';
  let planMatch = '';
  let sorting = sort ? sort : { username: 1 };

  if (
    others &&
    Object.keys(others).length !== 0 &&
    Object.getPrototypeOf(others) === Object.prototype
  ) {
    let filters = [];

    for (const property in others) {
      if (['createdAt', 'updatedAt'].includes(property)) {
        filters.push(FormatDates(property, others));
      } else if (['username', 'email'].includes(property)) {
        filters.push(FormatContainString(property, others));
      } else if (['isVerified', 'isBanned', 'isDeleted'].includes(property)) {
        filters.push(FormatBoolean(property, others));
      } else if (property === 'roles') {
        roleMatch = others[property] !== '0' ? others[property] : '';
      } else if (property === 'plan') {
        planMatch = others[property] !== '0' ? others[property] : '';
      }
    }

    if (filters.length > 1) {
      condition.$and = filters;
    } else {
      condition = filters[0];
    }
  }

  populate.push(SetPopulate('roles', 'name', roleMatch));
  populate.push(SetPopulate('plan', 'code', planMatch));

  if (select) {
    select = select.replaceAll(',', ' ');
  }

  console.log('condition: ', condition);

  try {
    let docs = await User.find(condition)
      .select(select)
      .populate(populate)
      .sort(sorting);
    docs = docs.filter((doc) => doc.roles.length > 0 && doc.plan?.code);
    const data = Paginator(docs, page, limit);
    //console.log('DATA: ', data);

    res.status(200).send(data);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const findById = async (req, res) => {
  try {
    const result = await User.findOne({ _id: req.params.id }).populate(
      'plan roles'
    );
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
    if (req.body._id) {
      delete req.body._id;
    }

    const result = new User(req.body);
    const isSaved = await result.save();

    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const updateById = async (req, res) => {
  try {
    const result = await User.findOneAndUpdate(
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

const updateProfileById = async (req, res) => {
  validKeys = ['username', 'email', 'password'];
  let values = req.body;
  Object.keys(values).forEach(
    (key) => validKeys.includes(key) || delete values[key]
  );

  try {
    const result = await User.findOneAndUpdate(
      { _id: req.params.id },
      { values, _id: req.params.id },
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
    const result = await User.findOneAndReplace(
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

const flagDeleteById = async (req, res) => {
  try {
    const result = await User.findOneAndUpdate(
      { _id: req.params.id },
      { isDeleted: true, _id: req.params.id },
      { new: true, runValidators: true }
    );

    if (result === null) {
      res
        .status(404)
        .send(
          `${req.params.id} not flagged as deleted! Check if it still exist in the database!`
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
    const result = await User.deleteOne({ _id: req.params.id });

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
    const result = await User.deleteMany(condition);
    res.status(200).send({
      message: `${result.deletedCount} items well deleted!`,
    });
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const UserController = {
  findAll,
  findById,
  createOne,
  updateById,
  updateProfileById,
  updateAndReplaceById,
  flagDeleteById,
  deleteById,
  deleteMany,
};

export default UserController;
