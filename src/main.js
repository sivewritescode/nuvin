import { projects } from "./projects.js";
import { createProject } from "./projects.js";
import {createTodo} from "./todos.js"

createProject("Boston Tea Party Essay");
createTodo(
  "Boston Tea Party Essay",
  "Rough Draft",
  "Create 500 word rough draft of the essay.",
  "13/08/2010",
  "Soon"
);

createTodo(
  "Boston Tea Party Essay",
  "Demarcation",
  "Find out from Mr Williams where the demarcation is.",
  "01/08/2010",
  "Now"
)

console.log(projects);