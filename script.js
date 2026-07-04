// create elements
const box = document.getElementById("box");
const list = document.getElementById("list");
const add = document.getElementById("addTask");

function addTask(e) {
    e.preventDefault();
    
    // validation
    let task = list.value.trim();
    if (task === "") {
        alert("Plese Enter the list");
        return;
    }
    
    
    // Add classes
    const li = document.createElement("li");
    const btn = document.createElement("button");
    
    btn.type = "button";
    btn.textContent = "Remove";

    li.classList.add("addList");
    btn.classList.add("remove");

    li.append(list.value);
    li.append(btn);

    box.append(li);

    // remove list
    btn.addEventListener('click', ()=>{    
        let confirmRemove = confirm("confirm remove the task?");
        if(confirmRemove == true){
            li.remove();
        }
    });

    list.value = "";
};

add.addEventListener('click', addTask);
