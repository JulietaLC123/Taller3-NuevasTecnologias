let projects = [];

// Función para crear un proyecto
function createProject() {
  const projectName = document.getElementById('project-name').value;

  if (projectName.trim() === '') {
    alert('Por favor, ingresa un nombre para el proyecto');
    return;
  }

  const newProject = {
    name: projectName,
    members: [],
    tasks: []
  };

  projects.push(newProject);
  document.getElementById('project-name').value = '';
  renderProjects();
}

// Función para renderizar proyectos
function renderProjects() {
  const projectList = document.getElementById('project-list');
  projectList.innerHTML = ''; // Limpiar la lista antes de renderizar

  projects.forEach((project, index) => {
    const projectItem = document.createElement('li');
    projectItem.classList.add('project-item');

    const projectHeader = document.createElement('h3');
    projectHeader.textContent = project.name;
    projectItem.appendChild(projectHeader);

    // Agregar botón para gestionar miembros
    const memberButton = document.createElement('button');
    memberButton.textContent = 'Gestionar Miembros';
    memberButton.onclick = () => manageMembers(index);
    projectItem.appendChild(memberButton);

    // Agregar botón para gestionar tareas
    const taskButton = document.createElement('button');
    taskButton.textContent = 'Gestionar Tareas';
    taskButton.onclick = () => manageTasks(index);
    projectItem.appendChild(taskButton);

    // Agregar botón para ver miembros
    const viewMembersButton = document.createElement('button');
    viewMembersButton.textContent = 'Ver Miembros';
    viewMembersButton.onclick = () => viewMembers(index);
    projectItem.appendChild(viewMembersButton);

    // Agregar botón para ver tareas
    const viewTasksButton = document.createElement('button');
    viewTasksButton.textContent = 'Ver Tareas';
    viewTasksButton.onclick = () => viewTasks(index);
    projectItem.appendChild(viewTasksButton);

    projectList.appendChild(projectItem);
  });
}

// Función para gestionar miembros de un proyecto
function manageMembers(projectIndex) {
  const project = projects[projectIndex];
  const memberName = prompt('Ingresa el nombre del miembro para agregar:');

  if (memberName) {
    project.members.push(memberName);
    alert(`Miembro ${memberName} agregado al proyecto.`);
  }
}

// Función para gestionar tareas de un proyecto
function manageTasks(projectIndex) {
  const project = projects[projectIndex];
  const taskName = prompt('Ingresa el nombre de la tarea:');
  const taskResponsible = prompt('Ingresa el nombre del responsable de la tarea:');

  if (taskName && taskResponsible) {
    project.tasks.push({ name: taskName, responsible: taskResponsible });
    alert(`Tarea ${taskName} asignada a ${taskResponsible}.`);
  }
}

// Función para ver miembros de un proyecto
function viewMembers(projectIndex) {
  const project = projects[projectIndex];
  if (project.members.length === 0) {
    alert('Este proyecto no tiene miembros.');
  } else {
    alert('Miembros del proyecto: ' + project.members.join(', '));
  }
}

// Función para ver tareas de un proyecto
function viewTasks(projectIndex) {
  const project = projects[projectIndex];
  if (project.tasks.length === 0) {
    alert('Este proyecto no tiene tareas asignadas.');
  } else {
    const taskList = project.tasks.map(task => `${task.name} - Responsable: ${task.responsible}`).join('\n');
    alert('Tareas del proyecto: \n' + taskList);
  }
}