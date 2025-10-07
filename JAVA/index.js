let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");
let cancel1 = document.getElementById("cancel1");
let cancel2 = document.getElementById("cancel2");
let cancel3 = document.getElementById("cancel3");
let page1 = document.getElementById("container");
let page2 = document.getElementById("AddPage");
let page3 = document.getElementById("ViewTask");
let page4 = document.getElementById("AddNote");
let AddTask = document.getElementById("Addtask");
let AddNote = document.getElementById("AddNote");
//let ViewAllTask = document.getElementById("");

btn1.addEventListener("click", () => {
  page2.style.display = "block";
  page3.style.display = "none";
  page4.style.display = "none";
});

btn2.addEventListener("click", () => {
  page2.style.display = "none";
  page4.style.display = "none";
  page3.style.display = "block";
});
btn3.addEventListener("click", () => {
  page2.style.display = "none";
  page3.style.display = "none";
  page4.style.display = "block";
});
cancel1.addEventListener("click", () => {
  page2.style.display = "none";
});
cancel2.addEventListener("click", () => {
  page3.style.display = "none";
});
cancel3.addEventListener("click", (e) => {
  page4.style.display = "none";
});

AddTask.addEventListener("click", (e) => {
  e.preventDefault();
  let title = document.getElementById("title").value;
  let discription = document.getElementById("discription").value;
  let date = document.getElementById("date").value;
  let priority = document.getElementById("FirstPriority").value;
  //   let div = document.getElementById("mydiv");
  console.log("Title", title);
  console.log("Description", discription);
  console.log("Date", date);
  console.log("Priority", priority);
  let obj = { title, discription, date, priority };
  console.log("myobject", obj);

  let items = JSON.parse(localStorage.getItem("user")) || [];
  let itemsArr = items;
  if (itemsArr) {
    itemsArr.push(obj);
    let set = localStorage.setItem("user", JSON.stringify(itemsArr));
    console.log(set);
  }
  console.log(itemsArr);
});

btn2.addEventListener("click", (e) => {
  let div = document.getElementById("mydiv");
  const getData = localStorage.getItem("user");
  const mydata = JSON.parse(getData);
  mydata.forEach((value) => {
    let createDiv = document.createElement("div");
    createDiv.setAttribute("class", "indiv");
    createDiv.innerHTML = `<h2 class="headingTitle">${value.title}</h2>
    <button id="crossbtn" onclick="deletebtn()">❌</button>
            <p class="dataPara">Due : ${value.date} - Priority : ${value.priority}</p>
            <h4 class="DiscriptionText">Discription : ${value.discription}</h4>`;
    div.appendChild(createDiv);
  });
});

AddNote.addEventListener("click", (e) => {
  e.preventDefault();
  let dataAdd = document.getElementById("addNote").value;
  //console.log("datamera" , dataAdd)
  let objTask = { dataAdd };
  //console.log( "my task Object" , objTask);

  let TaskItems = JSON.parse(localStorage.getItem("TASKS")) || [];
  let ItemsArr = TaskItems;
  if (ItemsArr) {
    ItemsArr.push(objTask);
    let SetTask = localStorage.setItem("TASKS", JSON.stringify(ItemsArr));
    console.log(SetTask);
  }
  console.log(ItemsArr);
});

btn3.addEventListener("click", (e) => {
  let addNotemyDiv = document.getElementById("addNotemyDiv");
  // console.log(dataAdd)c
  let gettaskdata = localStorage.getItem("TASKS");
  let MyTasksData = JSON.parse(gettaskdata);
  MyTasksData.forEach((value) => {
    let tasksDiv = document.createElement("div");
    tasksDiv.setAttribute("class", "mytaskDiv");
    tasksDiv.innerHTML = `
  <div class="overtask">
  <div>
  <h2>
  ${value.dataAdd}
  </h2>
  </div>
  <div>
<button onclick="deleteTask(this)" id="deleteTasks">❌</button>
  </div>
  `;
    addNotemyDiv.appendChild(tasksDiv);
  });
});

// btn3.addEventListener("click" , (e) => {
//   e.preventDefault();
//   let addNotemyDiv = document.getElementById("addNotemyDiv");
//   const GETDATA = localStorage.getItem("tasks");
//   const ConvertData = JSON.parse(GETDATA);
//   console.log(ConvertData);

// })

function deleteTask(val) {
  let mydataaa = localStorage.getItem("TASKS");
  localStorage.clear("mydataaa");
}
