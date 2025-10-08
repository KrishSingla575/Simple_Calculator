// let age = 25;

// if (age>18) {
//     console.log("Eligible to Vote.")
// } else if (age > 70) {
//     console.log("Too much old to vote.")
// } else  {
//     console.log("NOT Eligible to Vote.")
// }


// for (var i = 0; i<100; ++i) {
//     console.log(i);
// }

// var x = 5;

// if (x > 0) {
//     var x = 10;
//     console.log(x, "inner");
// }
// console.log(x, "output")


// function func() {
//     console.log(5);
// }
// func()

// function func(a = 10,b = 10) {
//     console.log(a+b);
// }
// func(10,20)


// alert("Hello")


// var conf = confirm("Hello");


// var conf1 = prompt("give 1st number?");
// var conf2 = prompt("give 2st number?");
// alert(Number(conf1) + Number(conf2));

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
