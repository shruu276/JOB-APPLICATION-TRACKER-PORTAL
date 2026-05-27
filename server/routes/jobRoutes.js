const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  addNote,
  deleteNote,
  addTask,
  toggleTask,
  deleteTask,
  addContact,
  deleteContact,
  extractSkillsEndpoint,
  exportTaskICS
} = require('../controllers/jobController');

// All job routes are protected by Auth Middleware
router.use(protect);

router.route('/')
  .get(getJobs)
  .post(createJob);

router.route('/:id')
  .get(getJobById)
  .put(updateJob)
  .delete(deleteJob);

router.post('/:id/extract-skills', extractSkillsEndpoint);

// Nested Note management
router.post('/:id/notes', addNote);
router.delete('/:id/notes/:noteId', deleteNote);

// Nested Task management
router.post('/:id/tasks', addTask);
router.patch('/:id/tasks/:taskId', toggleTask);
router.delete('/:id/tasks/:taskId', deleteTask);
router.get('/:id/tasks/:taskId/ics', exportTaskICS);

// Nested Contact management
router.post('/:id/contacts', addContact);
router.delete('/:id/contacts/:contactId', deleteContact);

module.exports = router;
