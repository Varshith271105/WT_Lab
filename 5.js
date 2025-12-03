const fs = require('fs');
fs.appendFile("5.txt","Hello world",function(err){
    if(err){
        throw err;
    }
    console.log("appened");
})