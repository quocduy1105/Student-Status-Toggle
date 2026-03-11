let students = [
    { name: "An", active: true },
    { name: "Bình", active: true },
    { name: "Cường", active: false },
    { name: "Dũng", active: true },
    { name: "Hà", active: true },
    { name: "Lan", active: true },
    { name: "Minh", active: false }
]

loadStudents()

function renderStudents(list = students){

    const table = document.getElementById("studentTable")

    table.innerHTML=""

    list.forEach(student => {

        const row=document.createElement("tr")

        row.innerHTML = `
        <td>${student.name}</td>

        <td class="${student.active ? "active":"inactive"}">
        ${student.active ? "Hoạt động":"Ngừng"}
        </td>

        <td>
        <button onclick="toggleStatus(${student.id})">
        ${student.active ? "Tắt":"Bật"}
        </button>
        </td>
        `

        table.appendChild(row)

    })

    updateStatusCount()

}

function toggleStatus(id){

    const student = students.find(s=>s.id===id)

    student.active=!student.active

    saveStudents()

    applyFilter()

}

function saveStudents(){

    localStorage.setItem("students",JSON.stringify(students))

}

function loadStudents(){

    const data=localStorage.getItem("students")

    if(data){
        students=JSON.parse(data)
    }

}

function updateStatusCount(){

    const active=students.filter(s=>s.active).length
    const inactive=students.filter(s=>!s.active).length

    document.getElementById("statusCount").innerText =
    `Hoạt động: ${active} | Ngừng: ${inactive}`

}

function applyFilter(){

    const filter=document.getElementById("filter").value

    if(filter==="active"){
        renderStudents(students.filter(s=>s.active))
    }
    else if(filter==="inactive"){
        renderStudents(students.filter(s=>!s.active))
    }
    else{
        renderStudents(students)
    }

}

document.getElementById("filter").addEventListener("change",applyFilter)

renderStudents()