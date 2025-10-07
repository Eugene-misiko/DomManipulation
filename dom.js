const myParagraph = document.getElementById('myPara');
const changeM = document.getElementById('changeMessage');
const hd = document.getElementById('head');
const cont = document.getElementById('container')
const add =document.getElementById('addBox')
const changeMessage = document.createElement ('button')

changeM.addEventListener('click', function(){
    myParagraph.textContent = 'This message has been changed';
})
add.addEventListener('click', function() {
    const box = document.createElement('div');
    //styling
    box.classList.add('box');
    box.style.width = '100px';
    box.style.backgroundColor = 'skyblue';
    Container.appendChild('box');
})
hd.addEventListener('click', function(){
    hd.style.color = 'blue'
})

