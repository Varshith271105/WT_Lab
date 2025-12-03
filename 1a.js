const readline = require('readline');
var RL = readline.createInterface({input:process.stdin,output:process.stdout});
RL.question("Please enter the text: ",(name)=>{
    let x = name;
    let y = [];
    for(let i=0;i<x.length;i++){
        if(x.charAt(i)>='A' && x.charAt(i)<='Z') y.push(x.charAt(i).toLowerCase());
        else if(x.charAt(i)>='a' && x.charAt(i)<='z') y.push(x.charAt(i).toUpperCase());
        else y.push(x.charAt(i));
    }
    console.log(y.join(""));
    RL.close(); 
    
})
