import express from 'express';
const app = express();

app.get('/', (req, res)=>{
  res.send('Congratulations! You have successfully completed the Node.js application deployment + Docker + GitHub Actions CI/CD roadmap.')
})

app.get('/health', (req,res)=>{
    res.json({ 'status':'up' })    
})

const PORT = 3000

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`);
});
console.log("GitHub Actions CI test started");
