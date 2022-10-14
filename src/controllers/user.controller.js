import User from '../models/user.model';

exports.allAccess = (req, res) => {
  res.status(200).send('Public Content.');
};

exports.userBoard = (req, res) => {
  res.status(200).send('User Content.');
};

exports.adminBoard = (req, res) => {
  res.status(200).send('Admin Content.');
};

exports.moderatorBoard = (req, res) => {
  res.status(200).send('Moderator Content.');
};

exports.updateById = async (req, res) => {
  console.log(req.params);
  console.log(req.body);
  try {
    const result = await User.findOneAndUpdate(
      { _id: req.params.id },
      { ...req.body, _id: req.params.id },
      { new: true, runValidators: true }
    );

    console.log(result);

    if (result === null) {
      res
        .status(404)
        .send(
          `${req.params.id} not updated! Check if it still exist in the database!`
        );
    }
    res.status(200).send(result);
  } catch (err) {
    console.log(err);
    res.status(500).send({ message: err });
    return;
  }
};
