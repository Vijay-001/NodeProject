import express from 'express';
const app = express();

app.get('/', (req, res)=>{
  res.send('Hello World! Node.js deployed successfully')
})

app.get('/health', (req,res)=>{
    res.json({ 'status':'up' })    
})

const PORT = 3000

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});
console.log("GitHub Actions CI test started");
