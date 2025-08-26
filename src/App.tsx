import "./App.css";
import { Input, List, Card, Button, Typography, Space } from "antd";
import { useState } from "react";
import {
  CheckCircleOutlined,
  DeleteOutlined,
  UndoOutlined,
} from "@ant-design/icons";
import {
  useAddTaskMutation,
  useDeleteTaskMutation,
  useGetTasksQuery,
  useUpdateTaskMutation,
  type Todo,
} from "./services/todoApi";

const App = () => {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const { data, error, isLoading } = useGetTasksQuery();
  const [createTask, { isLoading: isCreating }] = useAddTaskMutation();
  const [updateTask, { isLoading: isUpdating }] = useUpdateTaskMutation();
  const [deleteTask] = useDeleteTaskMutation();

  if (error) return <p> There was on error in fetching data</p>;

  const handleCreateTask = async () => {
    if (!newTaskTitle.trim()) return;

    try {
      await createTask({ title: newTaskTitle, completed: false }).unwrap();
      setNewTaskTitle("");
    } catch (err) {
      console.log("Error in createing task", err);
    }
  };

  const handleToggleTask = async (task: Todo) => {
    try {
      await updateTask({ ...task, completed: !task.completed }).unwrap();
    } catch (err) {
      console.log("Error in updating Task", err);
    }
  };

  const handleDelete = async (id: string) => {
    {
      try {
        await deleteTask(id).unwrap();
      } catch (err) {
        console.log("Error in deleting", err);
      }
    }
  };

  return (
    <Card>
      <List
        loading={isLoading}
        header={
          <>
            <Typography.Title level={3}>To Do List</Typography.Title>
            <Space>
              <Input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleCreateTask();
                }}
              />
              <Button
                type="primary"
                onClick={handleCreateTask}
                loading={isCreating}
              >
                Add
              </Button>
            </Space>
          </>
        }
        dataSource={data}
        renderItem={(task) => (
          <List.Item
            actions={[
              <Button
                type="link"
                icon={
                  task.completed ? <UndoOutlined /> : <CheckCircleOutlined />
                }
                loading={isUpdating}
                onClick={() => handleToggleTask(task)}
              />,
              <Button
                type="link"
                icon={<DeleteOutlined />}
                onClick={() => handleDelete(task.id)}
              />,
            ]}
          >
            <Typography.Text style={{ color: task.completed ? "gray" : "" }}>
              {task.title}
            </Typography.Text>
          </List.Item>
        )}
      ></List>
    </Card>
  );
};

export default App;
