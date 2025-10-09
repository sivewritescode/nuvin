import { projects } from "./projects.js";

export const createTodo = function(projectTitle, todoTitle, todoDescription, todoDueDate, todoPriority) {

  const todo = {todoTitle, todoDescription, todoDueDate, todoPriority};

  for (let project of projects) {
    if (project.projectTitle === projectTitle) {
      project.todos.push(todo);
    }
  }
}