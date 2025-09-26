function buttonclick(value)
{
    document.getElementById("screen").value= document.getElementById("screen").value + value;
}

function clearDisplay()
{
    document.getElementById("screen").value = "";

}

 
function equalClick(){
    var text = document.getElementById("screen").value;
    try {
        var result = Function('"use strict"; return (' + text + ')')();
        document.getElementById("screen").value = result;
    } catch (error) {
        document.getElementById("screen").value = "Error";
    }
}

function oneDigitClear(){
    var text = document.getElementById("screen").value;
    if(text.length > 0){
        document.getElementById("screen").value = text.slice(0,-1);
    }
}   
