const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/health',(req,res)=>{
    res.json('api is working fine');
})

function generatePassword(length) {
    const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$&";
    const randomValues = new Uint32Array(length);
    crypto.getRandomValues(randomValues); // More secure than Math.random()
    
    let password = "";
    for (let i = 0; i < length; i++) {
        const randomIndex = randomValues[i] % charset.length;
        password += charset[randomIndex];
    }
    
    return password;
}

app.get('/pass/:length',(req,res)=>{
    const {length} = req.params;
    const pass = generatePassword(length);
    res.status(201).json({'password':pass});
})


app.listen(PORT,()=>{
    console.log(`serevr is running at port ${PORT}`);
})