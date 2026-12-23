const validateProfile = require('../middleware/validateProfile');

const express = require('express');
const controller = require('../controllers/profileController');

const router = express.Router();

router.get('/', controller.getProfiles);
router.get('/:id', controller.getProfile);
router.post('/', validateProfile, controller.createProfile);
router.put('/:id', validateProfile, controller.updateProfile);
router.delete('/:id', controller.deleteProfile);

const skills = require('../controllers/skillController');
const validateSkill = require('../middleware/validateSkill');

router.get('/:id/skills', skills.getSkills);
router.post('/:id/skills', validateSkill, skills.createSkill);
router.put('/:id/skills/:skillId', validateSkill, skills.updateSkill);
router.delete('/:id/skills/:skillId', skills.deleteSkill);

module.exports = router;