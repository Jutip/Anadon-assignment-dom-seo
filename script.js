const facts = [
    "I live in Davao City!",
    "I used to crochet.",
    "I play games."
];

const list = [
    "I am from the Philippines.",
    "I can swim.",
    "I ride bikes.",
    "I browse the internet a lot.",
    "I want to be knowlegable."
];

let listIndex = 0;

document.getElementById('factButton').addEventListener('click', function() {
    const randomIndex = Math.floor(Math.random() * facts.length);
    document.getElementById('factDisplay').textContent = facts[randomIndex];
});
document.getElementById('listButton').addEventListener('click', function() {
    const ul = document.getElementById('myList');
    if (listIndex < list.length) {
    const li = document.createElement('li');
    li.textContent = list[listIndex];
    ul.appendChild(li);
    listIndex++;
    }
    else {
        let msg = document.getElementById('listMessage');
        if (!msg){
            msg = document.createElement('p');
            msg.id = 'listMessage';
        
            msg.textContent=("All items were added.");
            ul.parentNode.appendChild(msg);
        }
            
    }
});
document.getElementById('removeButton').addEventListener('click', function() {
    document.getElementById('myList').innerHTML = '';
    listIndex = 0;
    const msg = document.getElementById('listMessage');
    if (msg) msg.remove();
});