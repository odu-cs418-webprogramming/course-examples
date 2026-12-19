import { models } from './model-doubles.js';

// Independent in-memory collections for local practice and tests only.
export function milestone2Fixtures() {
  const data = models();
  const projects = models().Task;
  const Project = {
    ...projects,
    async create(values) {
      if (await projects.findOne({ name: values.name, owner: values.owner })) {
        throw Object.assign(new Error('duplicate'), { code: 11000 });
      }
      return projects.create(values);
    }
  };
  return { ...data, Project, ProjectTask: models().Task };
}
