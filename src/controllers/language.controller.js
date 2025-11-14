import Language from '../models/language.model';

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
    const data = await Language.paginate({ condition }, options);
    res.status(200).send(data);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const findById = async (req, res) => {
  try {
    const result = await Language.findOne({ _id: req.params.id });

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

    const result = new Language(newRes);
    const isSaved = await result.save();
    res.status(200).send(result);
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const updateById = async (req, res) => {
  try {
    const result = await Language.findOneAndUpdate(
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
    const result = await Language.findOneAndReplace(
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
    const result = await Language.deleteOne({ _id: req.params.id });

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
    const result = await Language.deleteMany(condition);
    console.log(result);
    res.status(200).send({
      message: `${result.deletedCount} items well deleted!`,
    });
  } catch (err) {
    res.status(500).send({ message: err });
    return;
  }
};

const LanguageController = {
  findAll,
  findById,
  createOne,
  updateById,
  updateAndReplaceById,
  deleteById,
  deleteMany,
};

export default LanguageController;
