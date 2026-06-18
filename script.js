let cont = document.querySelector("#taskInput");
let btn = document.querySelector("#Btn");
btn.addEventListener("click", function () {
  let task = cont.value;
  let li = document.createElement("li");
  let div = document.createElement("div");
  div.classList.add("abc");
  li.textContent = task;
  let ul = document.querySelector(".taskList");
  ul.append(div);
  div.append(li);
  let btn2 = document.createElement("button");
  btn2.textContent = "Delete";
  div.append(btn2);
  btn2.classList.add("delBtn");
  btn2.addEventListener("click", function () {
    div.remove();
  });
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  div.append(editBtn);
  editBtn.classList.add("editBtn");
    editBtn.addEventListener("click", function () {
    const newTask = prompt("Edit your task:", task);
    if (newTask !== null && newTask.trim() !== "") {
      li.textContent = newTask;
      task = newTask; // Update the task variable with the new value
    }
});});
