
let number = 23;
let str = "bipin";

let user = {
    name : "bipin",
    age : 23,
    grade : "A",
    marks : 94.5,

    e : function() {
        console.log("marks = " , this.marks)

    }
}

browsers = ["chrome","firefox","edge","brave","opera","samsung","internetExplorer"]

for(browser of browsers){
    console.log(browser);
}

for(let index in browsers){
    console.log(`${index} : ${browsers[index]}`)
}

browsers.forEach(browser => {
    console.log(browser);
})