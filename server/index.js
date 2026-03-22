const express = require("express");
const app = express(); 
const mysql = require("mysql2");
const cors = require("cors"); 

app.use(cors()); 
app.use(express.json());

const db = mysql.createConnection({
    host:"localhost",
    user: "root",
    password:"bdjairo",
    database:"empleados_crud"
})
//registrar empleados
app.post("/create",(req,res)=>{
    const nombre = req.body.nombre
    const edad = req.body.edad
    const pais = req.body.pais
    const cargo = req.body.cargo
    const años = req.body.años
    db.query('INSERT INTO empleados(nombre,edad,pais,cargo,años) VALUES (?,?,?,?,?)',[nombre, edad, pais, cargo, años],
    (err,result) => {
        if(err){
            console.log(err); 
        } else{
            res.send(result); 
        }
    }
    );
})

// listar empleados
app.get("/empleados",(req,res)=>{
    db.query('SELECT * FROM empleados',
    (err,result) => {
        if(err){
            console.log(err); 
        } else{
            res.send(result); 
        }
    }
    );
})
//actualizar informacioooooooon
app.put("/update",(req,res)=>{
    const id = req.body.id; 
    const nombre = req.body.nombre
    const edad = req.body.edad
    const pais = req.body.pais
    const cargo = req.body.cargo
    const años = req.body.años
    db.query('UPDATE empleados SET nombre=?, edad=?, pais=?, cargo=?, años=? WHERE id=?',[nombre, edad, pais, cargo, años, id],
    (err,result) => {
        if(err){
            console.log(err); 
        } else{
            res.send(result); 
        }
    }
    );
})

//eliminar empleados

app.delete("/delete/:id",(req,res)=>{
    const id = req.params.id; 
    db.query('DELETE from empleados WHERE id=?',[id],
    (err,result) => {
        if(err){
            console.log(err); 
        } else{
            res.send(result); 
        }
    }
    );
})
app.listen(3001,()=>{
    console.log("Corriendo en el puerto 3001")
})