const Profile = require('../models/profileModel');
const Skill = require('../models/skillModel');

const findProfile = (req) => Profile.getById(Number(req.params.id));
const notFound = (res, what) => res.status(404).json({ error: `${what} not found` });

exports.getSkills = (req, res) => {
  const profile = findProfile(req);
  if (!profile) return notFound(res, 'Profile');
  res.status(200).json(Skill.getAll(profile));
};

exports.createSkill = (req, res) => {
  const profile = findProfile(req);
  if (!profile) return notFound(res, 'Profile');
  res.status(201).json(Skill.create(profile, req.body.name));
};

exports.updateSkill = (req, res) => {
  const profile = findProfile(req);
  if (!profile) return notFound(res, 'Profile');
  const skill = Skill.update(profile, Number(req.params.skillId), req.body.name);
  if (!skill) return notFound(res, 'Skill');
  res.status(200).json(skill);
};

exports.deleteSkill = (req, res) => {
  const profile = findProfile(req);
  if (!profile) return notFound(res, 'Profile');
  const skill = Skill.remove(profile, Number(req.params.skillId));
  if (!skill) return notFound(res, 'Skill');
  res.status(200).json({ message: 'Skill deleted' });
};