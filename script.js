function saveTasks() {
    const tasks = []

    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        })
    })

    localStorage.setItem("tasks", JSON.stringify(tasks))
}

const taskInput = document.getElementById("taskInput")
const addButton = document.getElementById("addButton")
const taskList = document.getElementById("taskList")

addButton.addEventListener("click", function () {

    const taskText = taskInput.value

    if (taskText === "") return

    const li = document.createElement("li")

    li.textContent = taskText

    li.addEventListener("click", function () {
        li.classList.toggle("completed")
        saveTasks()
    })

    const deleteBtn = document.createElement("button")
    deleteBtn.textContent = "Delete"

    deleteBtn.addEventListener("click", function (e) {
        e.stopPropagation()
        li.remove()
        saveTasks()
    })

    li.appendChild(deleteBtn)
    taskList.appendChild(li)
    saveTasks()

    taskInput.value = ""
})

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || []

    tasks.forEach(task => {
        const li = document.createElement("li")

        li.textContent = task.text

        if (task.completed) {
            li.classList.add("completed")
        }

        li.addEventListener("click", function () {
            li.classList.toggle("completed")
            saveTasks()
        })

        const deleteBtn = document.createElement("button")
        deleteBtn.textContent = "Delete"

        deleteBtn.addEventListener("click", function (e) {
            e.stopPropagation()
            li.remove()
            saveTasks()
        })

        li.appendChild(deleteBtn)
        taskList.appendChild(li)
    })
}

loadTasks()