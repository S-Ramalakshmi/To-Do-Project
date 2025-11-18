let input=document.getElementById('input');
let tasks=document.getElementById('tasks');
let submit=document.getElementById('submit');
let completedTasks=document.getElementById('completedTasks');

function addTask(){
    if(input.value.trim()===''){
        return;
    }

    let li=document.createElement('li');

    let checkbox=document.createElement('input');
    checkbox.type='checkbox';

    let span=document.createElement('span');
    span.textContent=" "+input.value;

    let btn=document.createElement('button');
    btn.textContent='Delete';

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(btn);

        checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            span.classList.add('completed-text');
            completedTasks.appendChild(li);
        } else {
            span.classList.remove('completed-text');
            tasks.appendChild(li);
        }
    });

    btn.addEventListener('click',()=>{
        li.remove();
    })

    tasks.appendChild(li);

    input.value='';
    
}
submit.addEventListener('click',addTask);

