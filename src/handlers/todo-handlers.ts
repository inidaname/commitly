import { FastifyInstance } from "fastify";
import { TodoService } from "../service/todo-service";
import StatusCode from "status-code-enum";
import { CASSuccessCode, CASSuccessMessage } from "../utils/enums";

export function createTodoHandlers(app: FastifyInstance) {
  const todoService = new TodoService(app.prisma);

  const createTodo: CreateTodo = async (request, reply) => {
    const { id } = request.user;
    const body = request.body.map((data) => ({ ...data, creatorId: id }));

    const todos = await todoService.addTodo(body);

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_CREATED,
      message: CASSuccessMessage.DATA_CREATED,
      data: todos,
    });
  };

  const getGoalTodo: GetGoalsTodo = async (request, reply) => {
    const { id } = request.user;
    const { goalId } = request.params;

    const todos = await todoService.fetchAllGoalTodo(goalId, id);

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_CREATED,
      message: CASSuccessMessage.DATA_CREATED,
      data: todos,
    });
  };

  const getTodoById: GetTodoByID = async (request, reply) => {
    const { id } = request.user;
    const { todoId } = request.params;

    const todos = await todoService.fetchTodoById(todoId, id);

    return reply.status(StatusCode.SuccessCreated).send({
      status: "success",
      code: CASSuccessCode.DATA_CREATED,
      message: CASSuccessMessage.DATA_CREATED,
      data: todos,
    });
  };

  const updateTodo: UpdateTodoByID = async (request, reply) => {
    const { id } = request.user;
    const { todoId } = request.params;
    const body = request.body;

    const updatedTodo = await todoService.editTodoById(todoId, id, body);

    return reply.status(StatusCode.SuccessOK).send({
      status: "success",
      code: CASSuccessCode.DATA_UPDATED,
      message: CASSuccessMessage.DATA_UPDATED,
      data: updatedTodo,
    });
  };

  const deleteTodo: DeleteTodoByID = async (request, reply) => {
    const { id } = request.user;
    const { todoId } = request.params;

    await todoService.removeTodoById(todoId, id);

    return reply.status(StatusCode.SuccessNoContent).send({
      status: "success",
      code: CASSuccessCode.DATA_DELETED,
      message: CASSuccessMessage.DATA_DELETED,
      data: {},
    });
  };

  return {
    createTodo,
    getGoalTodo,
    getTodoById,
    updateTodo,
    deleteTodo,
  };
}
