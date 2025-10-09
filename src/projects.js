export const projects = [];

export const createProject = function(projectTitle) {

  const projectObj = {
    projectTitle,
    todos: [],
  }
  
  projects.push(projectObj);
}