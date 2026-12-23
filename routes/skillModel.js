let nextId = 1;

const getAll = (profile) => profile.skills ?? [];

const create = (profile, name) => {
  const skill = { id: nextId++, name };
  profile.skills = [...getAll(profile), skill];
  return skill;
};

const update = (profile, id, name) => {
  const skill = getAll(profile).find((s) => s.id === id);
  if (!skill) return null;
  skill.name = name;
  return skill;
};

const remove = (profile, id) => {
  const skill = getAll(profile).find((s) => s.id === id);
  if (!skill) return null;
  profile.skills = profile.skills.filter((s) => s.id !== id);
  return skill;
};

module.exports = { getAll, create, update, remove };