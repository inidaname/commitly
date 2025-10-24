import { createTodoHandlers } from "../../../handlers/todo-handlers";
import {
  createTodoSchema,
  deleteTodoByIDSchema,
  getGoalTodosSchema,
  getTodoByIDSchema,
  updateTodoByIDSchema,
} from "../../../utils/schema/model/todo.schema";

const todoRoute: PluginType = async (app, opt) => {
  const todoHandler = createTodoHandlers(app);

  app.addHook("onRequest", app.authenticate);

  app.post("", { schema: createTodoSchema }, todoHandler.createTodo);
  app.get(
    "/g/:goalId",
    { schema: getGoalTodosSchema },
    todoHandler.getGoalTodo
  );
  app.get("/t/:todoId", { schema: getTodoByIDSchema }, todoHandler.getTodoById);
  app.put(
    "/t/:todoId",
    { schema: updateTodoByIDSchema },
    todoHandler.updateTodo
  );
  app.delete(
    "/t/:todoId",
    { schema: deleteTodoByIDSchema },
    todoHandler.deleteTodo
  );
};

export default todoRoute;
