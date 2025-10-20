function changeBackgroundColor(color){
    document.body.style.backgroundColor = color 
}
function getRandomColor(){
    const symbols = '0123456789ABCDEF'
    let output = '#'
    for (i=0; i<6; i++){
        output+= symbols[Math.floor(Math.random() * 16)]
    }
    return output
}
document.addEventListener('DOMContentLoaded', function() {
document.getElementById('colorButton').addEventListener('click', function() {changeBackgroundColor(getRandomColor())})
})