function addTask(){

  const input = document.getElementById("taskInput");

  if(input.value === "") return;

  const li = document.createElement("li");

  li.innerHTML = `
    <span onclick="toggleTask(this)">
      ${input.value}
    </span>

    <button onclick="deleteTask(this)">
      Delete
    </button>
  `;

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

function deleteTask(button){

  button.parentElement.remove();
}

function toggleTask(task){

  task.classList.toggle("completed");
}