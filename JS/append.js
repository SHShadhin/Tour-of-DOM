// parent node 
const mainContainer = document.getElementById('main-container');


// create child
const newSection = document.createElement('section');
// create h2
const heading = document.createElement('h2');
heading.innerText = 'Legend Cricket Players'
// create ul
const ul = document.createElement('ul')
// create li 
const li1 = document.createElement('li')
li1.innerText = 'Tendulkar'
ul.appendChild(li1);

const li2 = document.createElement('li');
li2.innerText = 'Bret Lee';
ul.appendChild(li2);

// append newSection to the mainContainer 
mainContainer.appendChild(newSection)
newSection.appendChild(heading);
newSection.appendChild(ul)



// simple way to create html

const newBooks = document.createElement('seciton');
newBooks.innerHTML = `
    <h2> Book list </h2>
    <ul>
        <li>English</li>
        <li>Math</li>
        <li>Bangla</li>
    </ul>
`;

mainContainer.appendChild(newBooks);