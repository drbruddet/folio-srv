import Coin from '../models/coin.model';
import { getPagination } from '../utils/util';

const findAll = async (req, res) => {
  const { page, size, select, sort, paginate, ...condition } = req.query;
  const { limit, offset } = getPagination(page, size);

  let options = {
    offset,
    limit,
    sort: sort ? sort : { name: 1 },
  };

  if (select) {
    options.select = select.replaceAll(',', ' ');
  }

  try {
    const data = await Coin.paginate({ condition }, options);
    res.status(200).send({
      totalItems: data.totalDocs,
      data: data.docs,
      totalPages: data.totalPages,
      currentPage: data.page === 1 ? data.page : data.page - 1,
    });
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const findById = async (req, res) => {
  try {
    const result = await Coin.findOne({ _id: req.params.id });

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

    const result = new Coin(req.body);
    const isSaved = await result.save();

    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const updateById = async (req, res) => {
  try {
    const result = await Coin.findOneAndUpdate(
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
    const result = await Coin.findOneAndReplace(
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

const deleteById = async (req, res) => {
  try {
    const result = await Coin.deleteOne({ _id: req.params.id });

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
    const result = await Coin.deleteMany(condition);
    console.log(result);
    res.status(200).send({
      message: `${result.deletedCount} items well deleted!`,
    });
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const CoinController = {
  findAll,
  findById,
  createOne,
  updateById,
  updateAndReplaceById,
  deleteById,
  deleteMany,
};

export default CoinController;
