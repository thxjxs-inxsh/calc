let display = document.getElementById("display");
let current = "";
function append(char){
    current += char;
    display.textContent = current;
}
function clearDisp(){
    current = "";
    display.textContent = current;
}
function equals(){
    try{
        let expression = current.replace(/x/g, "*").replace(/÷/g, "/");
        current = "";
        display.textContent = current;
        let result = eval(expression);
        display.textContent = result.toString();
    }catch{
        display.textContent = "Error";
        current = "";
    }
}

