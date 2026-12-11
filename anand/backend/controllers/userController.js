const mongoose = require('mongoose');
const User = require('../models/User');

const isValidObjectId = (id) => mongoose.isObjectIdOrHexString(id);

const isRequestBody = (body) => body !== null && typeof body === 'object' && !Array.isArray(body);

// Create a user and return the saved document.
const createUser = async (req, res, next) => {
  try {
    if (!isRequestBody(req.body)) {
      return res.status(400).json({ message: 'A JSON object is required.' });
    }

    const { name, email } = req.body;

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ message: 'Name is required.' });
    }

    if (typeof email !== 'string' || !email.trim()) {
      return res.status(400).json({ message: 'Email is required.' });
    }

    const user = await User.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
    });

    return res.status(201).json(user);
  } catch (error) {
    return next(error);
  }
};

// Return every user.
const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    return res.status(200).json(users);
  } catch (error) {
    return next(error);
  }
};

// Return one user or a 404 response.
const getUserById = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user ID.' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
};

// Update only the supported user fields.
const updateUser = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user ID.' });
    }

    if (!isRequestBody(req.body)) {
      return res.status(400).json({ message: 'A JSON object is required.' });
    }

    const updates = {};
    if (Object.prototype.hasOwnProperty.call(req.body, 'name')) {
      if (typeof req.body.name !== 'string' || !req.body.name.trim()) {
        return res.status(400).json({ message: 'Name cannot be empty.' });
      }
      updates.name = req.body.name.trim();
    }

    if (Object.prototype.hasOwnProperty.call(req.body, 'email')) {
      if (typeof req.body.email !== 'string' || !req.body.email.trim()) {
        return res.status(400).json({ message: 'Email cannot be empty.' });
      }
      updates.email = req.body.email.trim().toLowerCase();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'Provide a name or email to update.' });
    }

    const user = await User.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json(user);
  } catch (error) {
    return next(error);
  }
};

// Delete one user and confirm the result.
const deleteUser = async (req, res, next) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid user ID.' });
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.status(200).json({ message: 'User deleted successfully.' });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};
