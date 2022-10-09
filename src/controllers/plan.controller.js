import Plan from '../models/plan.model';
import Currency from '../models/currency.model';
import { getPagination } from '../utils/util';
import { isEmpty } from '../utils/util';
import Exchange from '../models/exchange.model';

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
    const data = await Plan.paginate({ condition }, options);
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
    const result = await Plan.findOne({ _id: req.params.id });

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

    if (isEmpty(newRes.prices)) {
      newRes.prices = {
        month: '0',
        year: '0',
      };
    }

    if (isEmpty(newRes.prices.currency)) {
      newRes.prices.currency = await Currency.findOne({ code: 'USD' });
    }

    const result = new Plan(newRes);
    const isSaved = await result.save();
    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const updateById = async (req, res) => {
  try {
    const result = await Plan.findOneAndUpdate(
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

    if (isEmpty(newRes.prices)) {
      newRes.prices = {
        month: '0',
        year: '0',
      };
    }

    if (isEmpty(newRes.prices.currency)) {
      newRes.prices.currency = await Currency.findOne({ code: 'USD' });
    }

    const result = await Plan.findOneAndReplace(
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
    const result = await Plan.deleteOne({ _id: req.params.id });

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
    const result = await Plan.deleteMany(condition);
    console.log(result);
    res.status(200).send({
      message: `${result.deletedCount} items well deleted!`,
    });
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const PlanController = {
  findAll,
  findById,
  createOne,
  updateById,
  updateAndReplaceById,
  deleteById,
  deleteMany,
};

export default PlanController;
