export const projects = [];

export const createProject = function(title) {
  const projectObj = {projectTitle: title};
  projects.push(projectObj);
}