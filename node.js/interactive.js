var rl=require('readline');
var read=rl.createInterface({
    input:process.stdin,
    output:process.stdout
})
read.question("Enter name: ",(uname)=>{
        console.log("HEY "+uname+" WELCOME TO NODE JS")
        
read.close();
    })