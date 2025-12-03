const fs = require('fs');

try{
    var data = fs.readFileSync('4.txt','utf8');
    console.log(data);

}
catch(e){
    console.log("Error!!!"+e.stack)
}