const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('list')

function addTask(){
    if (inputBox.value === '') {
        alert('Add some task')
    }
    else{
        let li = document.createElement('li');
        li.innerHTML = inputBox.value
        list.appendChild(li)
        let span = document.createElement("span")
        span.innerHTML = '\u00d7'
        li.appendChild(span)
    }
    inputBox.value = '';
    saveData()
}

addBtn.addEventListener('click', () => {
  addTask()
})

list.addEventListener('click', (e) => {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle("checked")
    saveData()

  }
  else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove()
    saveData()
  }
},false);

function saveData() {
    localStorage.setItem("data", list.innerHTML);
}
function showTask(){
    list.innerHTML = localStorage.getItem("data");
}
showTask()