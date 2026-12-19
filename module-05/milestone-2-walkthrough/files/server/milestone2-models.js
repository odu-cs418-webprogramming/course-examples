import mongoose from 'mongoose';

// Both project-specific collections belong to the authenticated user.
const projectSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });
projectSchema.index({ owner: 1, name: 1 }, { unique: true });

const projectTaskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  completed: { type: Boolean, default: false },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true }
}, { timestamps: true });
projectTaskSchema.index({ owner: 1, project: 1, createdAt: -1 });

export const Project = mongoose.model('Project', projectSchema);
export const ProjectTask = mongoose.model('ProjectTask', projectTaskSchema);
