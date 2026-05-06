const fs=require('fs');

fs.readFile('input.txt','utf8',(err,data)=>{
    if(err){
        console.error('Error reading file:',err.message);
        return;
    }
    //counting lines
    const lines=data.trim().split('\n').length;
    //counting words
    const words=data.trim().split(/\s+/).length;

    const result=`Total Lines: ${lines}\nTotal Words: ${words}`;

    fs.writeFile('output.txt',result,(err)=>{
        if(err){
            console.error('Error writing file:',err.message);
            return;
        }
        console.log('Data successfully written to output.txt');
    });
});
