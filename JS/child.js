// step-1 first of all create a new element and set inner text or innerHTML;
// step-2 find the parent where you will set newChild
// step-3 append newChild to the parent

const newChild = document.createElement('li')
newChild.innerText = 'New wonder kid footballer'
// console.log(newChild)

const player = document.getElementById('player-list')
player.appendChild(newChild);
console.log(player.innerText)
