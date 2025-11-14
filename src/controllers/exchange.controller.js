import Exchange from '../models/exchange.model';

const findAll = async (req, res) => {
  const { page, size, select, sort, paginate, ...condition } = req.query;
  const limit = size ? +size : 100;

  let options = {
    page,
    limit,
    sort: sort ? sort : { code: 1 },
  };

  if (select) {
    options.select = select.replaceAll(',', ' ');
  }

  try {
    try {
      const data = await Exchange.paginate({ condition }, options);
      res.status(200).send(data);
    } catch (err) {
      res.status(500).send({ message: err });
      return;
    }
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const findById = async (req, res) => {
  try {
    const result = await Exchange.findOne({ _id: req.params.id });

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

    const result = new Exchange(req.body);
    const isSaved = await result.save();

    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const updateById = async (req, res) => {
  try {
    const result = await Exchange.findOneAndUpdate(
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
    const result = await Exchange.findOneAndReplace(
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
    const result = await Exchange.deleteOne({ _id: req.params.id });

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
    const result = await Exchange.deleteMany(condition);
    console.log(result);
    res.status(200).send({
      message: `${result.deletedCount} items well deleted!`,
    });
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const getTypes = async (req, res) => {
  try {
    const result = await Exchange.getExchangeTypes();

    if (!result) {
      return res.status(404).send({ message: 'No Result Found' });
    }

    res.status(200).send(result);
  } catch (err) {
    console.log(err);
    res.status(500).send({ message: err });
    return;
  }
};

const getChainTypes = async (req, res) => {
  try {
    const result = await Exchange.getChainTypes();

    if (!result) {
      return res.status(404).send({ message: 'No Result Found' });
    }

    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const ExchangeController = {
  findAll,
  findById,
  createOne,
  updateById,
  updateAndReplaceById,
  deleteById,
  deleteMany,
  getTypes,
  getChainTypes,
};

export default ExchangeController;
