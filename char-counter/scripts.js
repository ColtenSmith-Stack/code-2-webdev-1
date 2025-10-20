function updateCharCounter(){
    let newValue = document.getElementById('textArea').value.length 
    document.getElementById('charCounter').textContent = newValue 
}
document.addEventListener('DOMContentLoaded', function() {
    updateCharCounter()
    document.getElementById('textArea').addEventListener('input', function() {
        updateCharCounter()
    })
})