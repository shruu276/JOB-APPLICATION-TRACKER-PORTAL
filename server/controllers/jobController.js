const JobApplication = require('../models/JobApplication');
const ics = require('ics');

// Dictionary of popular technology and corporate skills for Regex Extraction
const SKILL_KEYWORDS = [
  'javascript', 'typescript', 'python', 'java', 'c\\++', 'c#', 'rust', 'golang', 'ruby', 'php', 'swift', 'kotlin',
  'react', 'angular', 'vue', 'next\\.js', 'node\\.js', 'express', 'django', 'flask', 'spring boot', 'laravel',
  'mongodb', 'postgresql', 'mysql', 'sqlite', 'redis', 'firebase', 'prisma', 'sequelize', 'mongoose',
  'aws', 'gcp', 'azure', 'docker', 'kubernetes', 'jenkins', 'ci/cd', 'terraform', 'git', 'github',
  'graphql', 'rest api', 'restful api', 'microservices', 'html', 'css', 'sass', 'tailwind css', 'bootstrap',
  'machine learning', 'deep learning', 'data science', 'nlp', 'pytorch', 'tensorflow', 'pandas', 'numpy',
  'agile', 'scrum', 'jira', 'figma', 'ui/ux', 'unit testing', 'jest', 'cypress', 'selenium', 'redox', 'redux'
];

// @desc    Get all job applications for user
// @route   GET /api/jobs
// @access  Private
const getJobs = async (req, res) => {
  try {
    const { search, stage } = req.query;
    const query = { userId: req.user._id };

    if (stage) {
      query.stage = stage;
    }

    if (search) {
      query.$or = [
        { company: { $regex: search, $options: 'i' } },
        { roleTitle: { $regex: search, $options: 'i' } }
      ];
    }

    const applications = await JobApplication.find(query).sort({ updatedAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single job application details
// @route   GET /api/jobs/:id
// @access  Private
const getJobById = async (req, res) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a job application
// @route   POST /api/jobs
// @access  Private
const createJob = async (req, res) => {
  const { company, roleTitle, location, source, url, salary, stage, jdText } = req.body;

  try {
    if (!company || !roleTitle) {
      return res.status(400).json({ message: 'Company and Role Title are required' });
    }

    let skills = [];
    if (jdText) {
      skills = extractSkillsFromText(jdText);
    }

    const job = await JobApplication.create({
      userId: req.user._id,
      company,
      roleTitle,
      location: location || '',
      source: source || '',
      url: url || '',
      salary: salary || '',
      stage: stage || 'SAVED',
      jdText: jdText || '',
      skills
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a job application
// @route   PUT /api/jobs/:id
// @access  Private
const updateJob = async (req, res) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    const fieldsToUpdate = [
      'company', 'roleTitle', 'location', 'source', 'url', 'salary', 'stage', 'jdText'
    ];

    fieldsToUpdate.forEach((field) => {
      if (req.body[field] !== undefined) {
        job[field] = req.body[field];
      }
    });

    // If description changed, recalculate skills
    if (req.body.jdText !== undefined) {
      job.skills = extractSkillsFromText(job.jdText);
    }

    const updatedJob = await job.save();
    res.json(updatedJob);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a job application
// @route   DELETE /api/jobs/:id
// @access  Private
const deleteJob = async (req, res) => {
  try {
    const job = await JobApplication.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }
    res.json({ message: 'Job application removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Trigger skill extraction manually
// @route   POST /api/jobs/:id/extract-skills
// @access  Private
const extractSkillsEndpoint = async (req, res) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    job.skills = extractSkillsFromText(job.jdText || '');
    await job.save();
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a note to application
// @route   POST /api/jobs/:id/notes
// @access  Private
const addNote = async (req, res) => {
  const { content } = req.body;
  try {
    if (!content) {
      return res.status(400).json({ message: 'Content is required' });
    }
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    job.notes.push({ content });
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a note from application
// @route   DELETE /api/jobs/:id/notes/:noteId
// @access  Private
const deleteNote = async (req, res) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    job.notes = job.notes.filter(note => note._id.toString() !== req.params.noteId);
    await job.save();
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a task to application
// @route   POST /api/jobs/:id/tasks
// @access  Private
const addTask = async (req, res) => {
  const { title, dueAt } = req.body;
  try {
    if (!title || !dueAt) {
      return res.status(400).json({ message: 'Title and due date are required' });
    }
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    job.tasks.push({ title, dueAt });
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle task completion status
// @route   PATCH /api/jobs/:id/tasks/:taskId
// @access  Private
const toggleTask = async (req, res) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    const task = job.tasks.id(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    task.completed = !task.completed;
    await job.save();
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a task
// @route   DELETE /api/jobs/:id/tasks/:taskId
// @access  Private
const deleteTask = async (req, res) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    job.tasks = job.tasks.filter(task => task._id.toString() !== req.params.taskId);
    await job.save();
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a contact to application
// @route   POST /api/jobs/:id/contacts
// @access  Private
const addContact = async (req, res) => {
  const { name, email, phone, title } = req.body;
  try {
    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    job.contacts.push({ name, email, phone, title });
    await job.save();
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a contact
// @route   DELETE /api/jobs/:id/contacts/:contactId
// @access  Private
const deleteContact = async (req, res) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    job.contacts = job.contacts.filter(c => c._id.toString() !== req.params.contactId);
    await job.save();
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Generate ICS invite for a task
// @route   GET /api/jobs/:id/tasks/:taskId/ics
// @access  Private
const exportTaskICS = async (req, res) => {
  try {
    const job = await JobApplication.findOne({ _id: req.params.id, userId: req.user._id });
    if (!job) {
      return res.status(404).json({ message: 'Job application not found' });
    }

    const task = job.tasks.id(req.params.taskId);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const date = new Date(task.dueAt);
    const event = {
      start: [
        date.getFullYear(),
        date.getMonth() + 1,
        date.getDate(),
        date.getHours(),
        date.getMinutes(),
      ],
      duration: { hours: 1, minutes: 0 },
      title: `${task.title} - ${job.company}`,
      description: `Job Application Event: Prepare for ${job.roleTitle} role at ${job.company}. Source: ${job.source || 'N/A'}. Link: ${job.url || 'N/A'}.`,
      location: job.location || 'Remote/Online',
      status: 'CONFIRMED',
      busyStatus: 'BUSY',
      organizer: { name: 'Job Tracker Portal', email: 'reminders@jobtracker.com' }
    };

    ics.createEvent(event, (error, value) => {
      if (error) {
        return res.status(500).json({ message: 'Error generating calendar invite file' });
      }

      res.setHeader('Content-Type', 'text/calendar');
      res.setHeader('Content-Disposition', `attachment; filename=reminder-${task._id}.ics`);
      res.send(value);
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper: Custom Heuristics Skill Extraction
function extractSkillsFromText(text) {
  if (!text) return [];
  const lowercaseText = text.toLowerCase();
  const foundSkills = [];

  SKILL_KEYWORDS.forEach((skill) => {
    // Escape dots and special chars for pattern matching, matching boundaries where possible
    const escaped = skill.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'gi');
    if (regex.test(lowercaseText)) {
      // Un-escape original skill text for display
      foundSkills.push(skill.replace(/\\/g, ''));
    }
  });

  return Array.from(new Set(foundSkills));
}

module.exports = {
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
};
