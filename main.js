//Data
const todos = [
  {
    id: 1,
    title: "Làm btvn",
    isDone: true,
  },
  {
    id: 2,
    title: "Đi nhậu",
    isDone: true,
  },
  {
    id: 3,
    title: "Chơi game",
    isDone: false,
  },
];

 // Render
  const renderData = (todos) => {
    const list = document.querySelector(".task-list");
    list.innerHTML = todos
      .map((item) => {
        if (item.isEditing) {
          return `
            <li class="task-item editing">
              <input type="text" id="edit-${item.id}" value="${item.title}" class="edit-input" />
              <div class="settings">
                <button onclick="saveUpdate('${item.id}')" class="setting-btn btn-save">
                  <i class="fa-solid fa-check"></i>
                </button>
                <button onclick="cancelUpdate('${item.id}')" class="setting-btn btn-cancel">
                  <i class="fa-solid fa-xmark"></i>
                </button>
              </div>
            </li>
          `;
        }

        return `
          <li class="task-item">
            <span onclick="onToggleLineThrough('${item.id}')" class="${item.isDone ? "toggle" : ""}">
              ${item.title}
            </span>
            
            <div class="settings">
              <button class="setting-btn btn-edit" onclick="startUpdate('${item.id}')">
                <i class="fa-regular fa-pen-to-square"></i>
              </button>

              <button class="setting-btn btn-del" onclick="removeItem('${item.id}')">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </li>
        `;
      })
      .join("");
  };

  renderData(todos);

  // Add task
  const addItems = () => {
    const input = document.getElementById("input");
    const btn = document.querySelector(".btn");

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const title = input.value.trim();
      if (!title) return;

      const newTask = {
        id: uuid.v4(),
        title: title,
        isDone: false,
      };

      todos.push(newTask);
      renderData(todos);
      input.value = "";
    });
  };
  addItems();

  // Remove task
  const removeItem = (id) => {
    const index = todos.findIndex((item) => item.id == id);
    if (index !== -1) {
      todos.splice(index, 1);
      renderData(todos);
    }
  };

  // Toggle line-through
  const onToggleLineThrough = (id) => {
    const item = todos.find((todo) => todo.id == id);
    if (item) {
      item.isDone = !item.isDone;
      renderData(todos);
    }
  };

  // Start edit
  const startUpdate = (id) => {
    todos.forEach((item) => {
      item.isEditing = item.id == id;
    });
    renderData(todos);
  };

  // Save update
  const saveUpdate = (id) => {
    const input = document.getElementById(`edit-${id}`);
    const newValue = input.value.trim();
    if (!newValue) return;

    todos.forEach((item) => {
      if (item.id == id) {
        item.title = newValue;
        item.isEditing = false;
      }
    });
    renderData(todos);
  };

  // Cancel update
  const cancelUpdate = (id) => {
    todos.forEach((item) => {
      if (item.id == id) item.isEditing = false;
    });
    renderData(todos);
  };