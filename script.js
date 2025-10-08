var conf1 = prompt("give a expression?");
function calculate() {
    let userinput = document.getElementById("expression").value;
    if (userinput.includes("+")) {
        var conf2 = userinput.split("+");
        let output = Number(conf2[0]) + Number(conf2[1]);
        document.getElementById("kuchbhi").innerText = output;
    } else if (userinput.includes("-")) {
        var conf2 = userinput.split("-");
        let output = Number(conf2[0]) - Number(conf2[1]);
        document.getElementById("kuchbhi").innerText = output;
    } else if (userinput.includes("*")) {
        var conf2 = userinput.split("*");
        let output = Number(conf2[0]) * Number(conf2[1]);
        document.getElementById("kuchbhi").innerText = output;
    } else if (userinput.includes("/")) {
        var conf2 = userinput.split("/");
        let output = Number(conf2[0]) / Number(conf2[1]);
        document.getElementById("kuchbhi").innerText = output;
    }
    consolelog(output)
}
