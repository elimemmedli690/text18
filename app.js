let fullName="Ali Mammadli"
let a = fullName.split(" ")[1] + fullName.split(" ")[0];
console.log(a);

let fullname="Ali Mammadli"
let b = fullName.split(" ")[1][0] + fullName.split(" ")[0][0];
console.log(b);

fullName="Ali Mammadli"
console.log(fullName.replace(" ", "").length);