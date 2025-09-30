let display=document.getElementById('display');
function appendValue(value) {
    display.value += value;
}
function clearAll() {
    display.value =" ";
}
function deleteLast() {
    display.value= display.value.slice(0,-1);
}
function calculateResult() {
    try{
        display.value = eval(display.value);
    } catch {
        display.value="Error";
    }
}
document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.value;
        if (value ==="AC") {
            clearAll();
        } else if(value=== "Del") {
            deleteLast();
        } else if (value === "=") {
            calculateResult();
        } else {
            appendValue(value);
        }
    });
});  






    
