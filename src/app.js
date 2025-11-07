const dateInput = document.querySelector("#dateInput");
const addTaskBtn = document.querySelector("#addTaskBtn");
const taskTitleInput = document.querySelector("#taskTitle");
const todoDisplay = document.querySelector("#todoRenderDiv");
let option = { year: "numeric", month: "long", day: "numeric" };

const now = new Date();
const isoString = now.toISOString();
const dateTimeLocal = isoString.substring(0, 16);
dateInput.min = dateTimeLocal;

let todos = [];

const renderTodos = () => {
  todos.forEach((todo, index) => {
    let date = new Date(todo.dueDate);
    let fDate = date.toLocaleDateString("en", option);
    let div = document.createElement("div");

    div.innerHTML = `
        <div 
          class="p-3 mb-2 m-auto border-2 border-slate-800 transition-all duration-300 ease-in-out rounded-xl hover:bg-gray-900/50"
        >
          <p class="text-xl">${todo.title}</p>

          <p class="text-md mt-3 font-medium text-slate-600">Due <span>${fDate}</span></p>

          <div class="flex py-3 gap-4">
            <button id="taskCompleted" data-id="${index}"
              class="flex items-center justify-between p-1 gap-2 text-sm hover:cursor-pointer hover:text-green-500"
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
              <p >Mark as done</p>
            </button>
            <button id="taskDelete"
              class="flex items-center justify-between p-1 gap-2 text-sm hover:cursor-pointer hover:text-red-600"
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
        </div>`;
    todoDisplay.appendChild(div);
    markCompleteBtns = document.querySelectorAll("#taskCompleted");
    markCompleteBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        console.log(e.target.getAttribute("data-id"));
      });
    });
  });
};

addTaskBtn.addEventListener("click", () => {
  let task = {
    title: taskTitleInput.value,
    dueDate: dateInput.value,
  };
  todos.push(task);
  console.log(todos);
  taskTitleInput.value = "";
  dateInput.value = "";
  todoDisplay.innerHTML = "";
  renderTodos();
});
