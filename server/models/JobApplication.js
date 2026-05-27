const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, trim: true, lowercase: true },
  phone: { type: String, trim: true },
  title: { type: String, trim: true } // e.g., Recruiter, Hiring Manager
});

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  dueAt: { type: Date, required: true },
  completed: { type: Boolean, default: false }
});

const noteSchema = new mongoose.Schema({
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const jobApplicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    company: {
      type: String,
      required: [true, 'Please provide the company name'],
      trim: true,
    },
    roleTitle: {
      type: String,
      required: [true, 'Please provide the job role title'],
      trim: true,
    },
    location: {
      type: String,
      default: '',
    },
    source: {
      type: String,
      default: '', // LinkedIn, Indeed, Referral, Career Portal, etc.
    },
    url: {
      type: String,
      default: '',
    },
    salary: {
      type: String,
      default: '',
    },
    stage: {
      type: String,
      enum: ['SAVED', 'APPLIED', 'OA', 'SCREEN', 'TECH', 'HM', 'OFFER', 'REJECTED', 'ACCEPTED'],
      default: 'SAVED',
    },
    jdText: {
      type: String,
      default: '',
    },
    skills: [
      {
        type: String,
      },
    ],
    contacts: [contactSchema],
    tasks: [taskSchema],
    notes: [noteSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('JobApplication', jobApplicationSchema);
