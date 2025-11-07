const taskInitBtn = document.getElementById("taskInitBtn");
const taskTitleInput = document.getElementById("taskTitle");
const dateInput = document.getElementById("dateInput");
const dialog = document.getElementById("dialog");
const addTaskBtn = document.getElementById("addTaskBtn");
const todoRenderDiv = document.getElementById("todoRenderDiv");
let option = { year: "numeric", month: "long", day: "numeric" };

const today = new Date().toISOString().split("T")[0];
dateInput.min = today;

let todos = [];

const addTask = () => {
  let dueDate;
  if (dateInput.value !== "") {
    dueDate = dateInput.value;
  } else {
    dueDate = "until completed";
  }
  let task = {
    title: taskTitleInput.value,
    date: dueDate,
    status: "due",
  };
  todos.push(task);
  taskTitleInput.value = "";
  dateInput.value = "";
};

const renderTodos = () => {
  let statusClass;
  let statusClassText;
  let statusDueDate;
  let statusCompBtn;
  let marker;
  let statusDelBtn;
  todoRenderDiv.innerHTML = "";

  todos.forEach((todo, index) => {
    //
    if (todo.status === "done") {
      statusClass = "bg-slate-900/10 border-slate-900";
      statusClassText = "text-slate-800";
      statusCompBtn = "text-slate-600 hover:text-slate-500";
      statusDueDate = "text-slate-800";
      statusDelBtn = "text-slate-700";
      marker = "Unmark as done";
    } else {
      statusClass = "border-slate-800 bg-slate-950 md:hover:bg-gray-900/50";
      statusClassText = "text-white";
      statusCompBtn = "hover:text-green-500";
      statusDueDate = " text-slate-600";
      statusDelBtn = "text-white";
      marker = "Mark as done";
    }

    //converting date format
    let fDate;
    if (todo.date !== "until completed") {
      let date = new Date(todo.date);
      fDate = date.toLocaleDateString("en", option);
    } else {
      fDate = "until completed";
    }

    indivisualTaskDisplay = document.createElement("div");
    indivisualTaskDisplay.innerHTML = `<div id="taskStatus"
          class="p-3 mb-5 md:mb-2 m-auto border-2 transition-all duration-300 ease-in-out rounded-xl  ${statusClass}"
        >
          <p class="text-xl ${statusClassText}">${todo.title}</p>

          <p class="text-md mt-3 font-medium ${statusDueDate}">
            Due <span>${fDate}</span>
          </p>

          <div class="flex py-3 gap-4">
            <button data-id="${index}"
              class="taskCompletedBtn flex items-center justify-between p-1 gap-2 text-sm hover:cursor-pointer transition duration-500 ${statusCompBtn}"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-check2-square"
                viewBox="0 0 16 16"
              >
                <path
                  d="M3 14.5A1.5 1.5 0 0 1 1.5 13V3A1.5 1.5 0 0 1 3 1.5h8a.5.5 0 0 1 0 1H3a.5.5 0 0 0-.5.5v10a.5.5 0 0 0 .5.5h10a.5.5 0 0 0 .5-.5V8a.5.5 0 0 1 1 0v5a1.5 1.5 0 0 1-1.5 1.5z"
                />
                <path
                  d="m8.354 10.354 7-7a.5.5 0 0 0-.708-.708L8 9.293 5.354 6.646a.5.5 0 1 0-.708.708l3 3a.5.5 0 0 0 .708 0"
                />
              </svg>
              <p>${marker}</p>
            </button>
            <button data-id="${index}"
              id="taskDelete"
              class="flex items-center justify-between p-1 gap-2 text-sm hover:cursor-pointer hover:text-red-600 transition duration-500 ${statusDelBtn}"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="currentColor"
                class="bi bi-trash3"
                viewBox="0 0 16 16"
              >
                <path
                  d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"
                />
              </svg>
              <p>Delete</p>
            </button>
          </div>
        </div>
    `;

    //adding elements to render
    todoRenderDiv.appendChild(indivisualTaskDisplay);
  });
  //targetting mark as complete button
  let taskCompleteBtns = document.querySelectorAll(".taskCompletedBtn");
  taskCompleteBtns.forEach((task) => {
    completeTask(task);
  });

  //targetting delete button
  let deleteTaskBtns = document.querySelectorAll("#taskDelete");
  deleteTaskBtns.forEach((task) => {
    deleteTask(task);
  });
};

const completeTask = (task) => {
  task.addEventListener("click", (e) => {
    let index = e.currentTarget.getAttribute("data-id");
    if (todos[index].status === "due") {
      todos[index].status = "done";
    } else {
      todos[index].status = "due";
    }

    todoRenderDiv.innerHTML = "";
    renderTodos();
  });
};
const deleteTask = (task) => {
  task.addEventListener("click", (e) => {
    let index = e.currentTarget.getAttribute("data-id");
    todos.splice(index, 1);
    todoRenderDiv.innerHTML = "";
    renderTodos();
  });
};

taskInitBtn.addEventListener("click", () => {
  // getting input to focus automatically when the dialog opens
  requestAnimationFrame(() => {
    //this waits for a second to render the changes in screen for a little while before implementing the call back
    taskTitleInput.focus();
  });
});

addTaskBtn.addEventListener("click", () => {
  if (taskTitleInput.value.trim() !== "") {
    addTask();
    renderTodos();
  } else {
    displayError();
  }
});

//adding sortable
var el = todoRenderDiv;

new Sortable(el, {
  animation: 150,
  ghostClass: "blue-background-class",
});

//trying to get task added on enter
dialog.addEventListener("keydown", (e) => {
  if (
    e.key === "Enter" &&
    (e.target === taskTitleInput || e.target === dateInput) &&
    taskTitleInput.value.trim() !== ""
  ) {
    e.preventDefault();
    addTask();
    renderTodos();
    document.getElementById("cancel").click();
  } else if (
    e.key === "Enter" &&
    (e.target === taskTitleInput || e.target === dateInput) &&
    taskTitleInput.value.trim() === ""
  ) {
    e.preventDefault();
    displayError();

    document.getElementById("cancel").click();
  }
});

const displayError = () => {
  document.getElementById("error").classList.remove("hidden");
  document.getElementById("error").classList.add("flex");
  document.getElementById("errorBg").classList.remove("hidden");
  setTimeout(() => {
    document.getElementById("error").classList.add("hidden");
    document.getElementById("error").classList.remove("flex");
    document.getElementById("errorBg").classList.add("hidden");
  }, 500);
};
