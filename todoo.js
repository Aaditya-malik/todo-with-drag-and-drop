//variables defined

let todo = document.querySelector("#todo");
let progress = document.querySelector("#progress");
let done = document.querySelector("#done");

let draggedElement = null;

let coloums = [todo, progress, done];


//dragging function making 

function dragAndDrop(column){

column.addEventListener("dragenter",(e)=>{
    e.preventDefault();
    column.classList.add("hover-over");
});

column.addEventListener("dragleave",(e)=>{
    e.preventDefault();
    column.classList.remove("hover-over");
});

column.addEventListener("dragover",(e)=>{
    e.preventDefault();
});

column.addEventListener("drop",(e)=>{

    e.preventDefault();

    column.append(draggedElement);

    column.classList.remove("hover-over");

    updateCount();

    saveStorage();

});

}

dragAndDrop(todo);
dragAndDrop(progress);
dragAndDrop(done);



// modal aala kaam

let modalButton = document.querySelector("#toggle-modal");

let modal = document.querySelector(".modal");

let modalBg = document.querySelector(".bg");

let addNewTask = document.querySelector("#aaadd-neew-task");


modalButton.addEventListener("click",()=>{

    modal.classList.toggle("active");

});

modalBg.addEventListener("click",()=>{

    modal.classList.remove("active");

});



addNewTask.addEventListener("click",()=>{

    let taskTitle = document.querySelector("#taskName").value;

    let taskDesc = document.querySelector("#taskDesc").value;


    let div = document.createElement("div");

    div.classList.add("task");

    div.setAttribute("draggable","true");

    div.innerHTML = `
        <h2>${taskTitle}</h2>
        <p>${taskDesc}</p>
        <button>delete</button>
    `;


    div.addEventListener("drag",()=>{

        draggedElement = div;

    });


    div.querySelector("button").addEventListener("click",()=>{

        div.remove();

        saveStorage();

        updateCount();

    });


    todo.append(div);

    modal.classList.remove("active");

    updateCount();

    saveStorage();

});



// save localStorage
//yo save krta hai data jis coloumn mai gera usi mai rehgya 
//saveStorage() function ka kaam current tasks ko browser ke localStorage
//  me save karna hai. Sabse pehle ye ek empty array allTasks banata hai 
// aur page par jitne bhi .task elements hain unhe select karta hai.
//  Fir forEach loop ke through har task ka title, description aur 
// uska column name (parentElement.id) ek object ke form me store
//  karta hai. Ye sare objects allTasks array me push kiye jate hain.
//  Last me JSON.stringify() ki help se array ko string me convert
//  karke localStorage.setItem() ke through "tasks" key me save kar 
// diya jata hai. Isse browser refresh hone ke baad bhi tasks permanently save rehte hain.
function saveStorage(){

    let allTasks = [];

    let tasks = document.querySelectorAll(".task");

    tasks.forEach(task => {

        let obj = {

            title: task.querySelector("h2").innerText,

            desc: task.querySelector("p").innerText,

            column: task.parentElement.id

        };

        allTasks.push(obj);

    });

    localStorage.setItem("tasks", JSON.stringify(allTasks));

}

//Dono functions ek dusre se directly connected hain. saveStorage() ka kaam current
//  tasks ko save karna hai, jabki loadStorage() ka kaam saved tasks ko dubara load karna hai.
//  Matlab jab user koi naya task add karta hai,
//  delete karta hai ya task ko kisi dusre column me move karta hai,
//  tab saveStorage() updated data ko localStorage me save karta hai.
//  Fir jab page refresh hota hai ya website dobara open hoti hai,
//  to loadStorage() wahi saved data localStorage se nikal kar screen par dubara show kar deta hai.
//  Isi coordination ki wajah se task manager ka data persistent rehta hai aur user ka kaam lost nahi hota.

// load localStorage
//refresh k time sara item waps lana 






// loadStorage() function ka kaam browser ke localStorage me save tasks ko wapas screen par dikhana hai.
// Sabse pehle ye "tasks" naam ki key se data nikalta hai aur JSON.parse() ki help se usse JavaScript array me convert karta hai.
//Agar koi task save nahi ho to empty array [] le leta hai.
//Uske baad forEach loop ke through har task ko ek-ek karke read karta hai. 
//Har task ke liye ye dynamically ek div create karta hai jisme task ka
//title, description aur delete button add hota hai. Fir us div ko draggable banaya jata hai
//taki user us task ko drag and drop kar sake. Delete button par click karne se task 
//remove ho jata hai aur storage bhi update ho jata hai. Last me task ko uske saved
//column (todo, doing, done etc.) ke andar append kar diya jata hai.
// Is function ki wajah se page refresh hone ke baad bhi purane tasks screen par wapas aa jate hain.

function loadStorage(){

    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {

        let div = document.createElement("div");

        div.classList.add("task");

        div.setAttribute("draggable","true");

        div.innerHTML = `
            <h2>${task.title}</h2>
            <p>${task.desc}</p>
            <button>delete</button>
        `;


        div.addEventListener("drag",()=>{

            draggedElement = div;

        });


        div.querySelector("button").addEventListener("click",()=>{

            div.remove();

            saveStorage();

            updateCount();

        });


        document.querySelector(`#${task.column}`).append(div);

    });

}



// update counts

function updateCount(){

    coloums.forEach((e)=>{

        let tassks = e.querySelectorAll(".task");

        let count = e.querySelector(".right");

        count.innerText = `Total tasks:${tassks.length}`;

    });

}


loadStorage();

updateCount();