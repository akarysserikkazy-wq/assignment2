const Profile = require('../models/profileModel');

const parseId = (req) => Number(req.params.id);

exports.getProfiles = (req, res) => {
  res.status(200).json(Profile.getAll());
};

exports.getProfile = (req, res) => {
  const profile = Profile.getById(parseId(req));
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json(profile);
};

exports.createProfile = (req, res) => {
  const profile = Profile.create(req.body);
  res.status(201).json(profile);
};

exports.updateProfile = (req, res) => {
  const profile = Profile.update(parseId(req), req.body);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json(profile);
};

exports.deleteProfile = (req, res) => {
  const profile = Profile.remove(parseId(req));
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json({ message: 'Profile deleted' });
};