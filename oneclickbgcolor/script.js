const changeColorBtn = document.getElementById('changeColorBtn');
const body= document.querySelector('body');

changeColorBtn.addEventListener('click', () => {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16)}`;
    body.style.backgroundColor = randomColor;
});