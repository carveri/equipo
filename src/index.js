import express from "express";


const app = express()


app.use(express.json())

app.get('/api/equipo', async(req,res)=>{

    res.json('respuesta del equipo')

})


app.listen(3000, ()=>{
    console.log('corriendo peca!!!');
})