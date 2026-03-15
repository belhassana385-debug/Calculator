function AddNum(a) {
    let input = document.getElementById("input");
    input.value = input.value + a;
}

function AddReset(){
    let display = document.getElementById("input");
    display.value = "";
}

function AddDel(){
    let valuer = document.getElementById("input");
    valuer.value = valuer.value.slice(0, -1);
}

function AddOP(a) {
    let display = document.getElementById("input");
    let lastChar = display.value[display.value.length - 1];

    if ("+-*/".includes(a) && "+-*/".includes(lastChar)) return;
    display.value += a;
}

function AddEql(){
    let display = document.getElementById("input");
    try {
        display.value = eval(display.value);
    } catch (e) {
        alert("Error: Invalid calculation!");
        display.value = "";
    }
}
