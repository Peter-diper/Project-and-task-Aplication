import { useState } from "react";
import NewProject from "./components/NewProject";
import NoProjectSelected from "./components/NoProjectSelected";
import ProjectSideBar from "./components/ProjectSideBar";
import SelecteProject from "./components/SelecteProject";

function App() {
  const [projectsState, setProjectsState] = useState({
    SelectedProjectId: undefined,
    projects: [],
    tasks: [],
  });
  function handleStartAddProject() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        SelectedProjectId: null,
      };
    });
  }

  function handleAddTask(text) {
    setProjectsState((prevState) => {
      const taskId = Date.now();
      const newTask = {
        text,
        projectId: prevState.SelectedProjectId,
        id: taskId,
      };
      return {
        ...prevState,
        SelectedProjectId: prevState.SelectedProjectId,
        tasks: [newTask, ...prevState.tasks],
      };
    });
  }
  function handleDeleteTask(id) {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        SelectedProjectId: prevState.SelectedProjectId,
        tasks: prevState.tasks.filter((tasks) => id !== tasks.id),
      };
    });
  }

  function handelDeletePoject() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        SelectedProjectId: undefined,
        projects: prevState.projects.filter(
          (project) => project.id !== prevState.SelectedProjectId,
        ),
      };
    });
  }

  function handleCancelAddProject() {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        SelectedProjectId: undefined,
      };
    });
  }

  function handleSelectProject(id) {
    setProjectsState((prevState) => {
      return {
        ...prevState,
        SelectedProjectId: id,
      };
    });
  }

  function handleAddProject(projectData) {
    setProjectsState((prevState) => {
      const projectId = Date.now();
      const project = {
        ...projectData,
        id: projectId,
      };
      return {
        ...prevState,
        SelectedProjectId: undefined,
        projects: [...prevState.projects, project],
      };
    });
  }
  const selectedProject = projectsState.projects.find(
    (project) => project.id === projectsState.SelectedProjectId,
  );

  let content = (
    <SelecteProject
      tasks={projectsState.tasks}
      onAddTask={handleAddTask}
      onDeleteTask={handleDeleteTask}
      onDelete={handelDeletePoject}
      project={selectedProject}
    />
  );

  switch (projectsState.SelectedProjectId) {
    case null:
      content = (
        <NewProject
          onCancel={handleCancelAddProject}
          onAdd={handleAddProject}
        />
      );
      break;
    case undefined:
      content = <NoProjectSelected onStartAddProject={handleStartAddProject} />;
      break;
  }
  return (
    <main className="h-screen my-8 flex gap-8 ">
      <ProjectSideBar
        onSelectProject={handleSelectProject}
        projects={projectsState.projects}
        onStartAddProject={handleStartAddProject}
        selectedProjectId={projectsState.SelectedProjectId}
      />
      {content}
    </main>
  );
}

export default App;
