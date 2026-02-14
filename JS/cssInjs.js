// const sections = document.getElementsByTagName('section');
const sections = document.querySelectorAll('section');
// console.log(sections);
for(const section of sections) {
    // console.log(section);
    // section.style.backgroundColor = 'pink';
    // section.style.padding = '30px';
    // section.style.margin = '30px';
    // section.style.border = '5px solid tomato'
    // section.style.borderRadius = '15px'
}

// dynamic css apply 
for (const section of sections) {
    section.classList.add('section-card')
}

// const mixedItems = document.querySelectorAll('#country-list .country-name');
// for (const item of mixedItems) {
    
// }