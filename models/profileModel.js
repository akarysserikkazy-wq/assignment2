let profiles = [
  {
    id: 1,
    name: 'Akarys Serikkazy',
    email: 'akarys@example.com',
    professionalTitle: 'Backend Developer',
    biography: 'I build REST APIs with Node.js and Express.',
  },
];

let nextId = 2;

const getAll = () => profiles;

const getById = (id) => profiles.find((p) => p.id === id);

const create = ({ name, email, professionalTitle, biography }) => {
  const profile = { id: nextId++, name, email, professionalTitle, biography };
  profiles.push(profile);
  return profile;
};

const update = (id, { name, email, professionalTitle, biography }) => {
  const profile = getById(id);
  if (!profile) return null;

  profile.name = name;
  profile.email = email;
  profile.professionalTitle = professionalTitle;
  profile.biography = biography;
  return profile;
};

const remove = (id) => {
  const index = profiles.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const [removed] = profiles.splice(index, 1);
  return removed;
};

module.exports = { getAll, getById, create, update, remove };