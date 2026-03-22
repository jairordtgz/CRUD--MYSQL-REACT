import './App.css';
import { useState, useEffect } from 'react';
import axios from "axios";
import 'bootstrap/dist/css/bootstrap.min.css';

import Swal from 'sweetalert2'; 
import withReactContent from 'sweetalert2-react-content'; 

const notificaciones = withReactContent(Swal); 

function App() {
  const [nombre, setNombre] = useState(""); 
  const [edad,setEdad] = useState(); 
  const [pais,setPais] = useState(""); 
  const [cargo, setCargo] = useState(""); 
  const [años, setAños] = useState();
  const [id, setId] = useState(); 
  const [editar, setEditar] = useState(false); 
  const [empleadosList, setEmpleados] = useState([]); 

const add = () =>{
  if(!nombre || !edad || !pais || !cargo || !años){
    alert("Debe llenar todos los campos para hacer un registro"); 
    return ;
  }
  axios.post("http://localhost:3001/create",{
    nombre: nombre,
    edad:edad,
    pais:pais,
    cargo:cargo,
    años:años
  }).then(()=>{
    getEmpleados();
    limpiarCampos(); 
    //alert("Empleado registrado con exito")
    notificaciones.fire({
      title: <strong> Registro exitoso! </strong>,
      html: <i> El empleado  <strong> {nombre} </strong> fue registrado con exito </i>,
      icon: 'success',
      timer: 5000
    })
  }).catch(function(error){
          notificaciones.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'No se logro registrar la informacion del empleado',
            footer: JSON.parse(JSON.stringify(error)).message
          })
      })

}

const update = () =>{
  axios.put("http://localhost:3001/update",{
    id: id,
    nombre: nombre,
    edad:edad,
    pais:pais,
    cargo:cargo,
    años:años
  }).then(()=>{
    getEmpleados();
    limpiarCampos(); 
    notificaciones.fire({
      title: <strong> Actualización exitoso! </strong>,
      html: <i> Se ha actualizado la informacion del empleado <strong> {nombre} </strong> </i>,
      icon: 'success',
      timer: 5000
    })
  }).catch(function(error){
          notificaciones.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'No se logro actualizar la informacion del empleado',
            footer: JSON.parse(JSON.stringify(error)).message
          })
      })

}

const deleteEmpleado = (val) =>{
      notificaciones.fire({
      title: "Confirmar eliminado",
      html: <i> Realmente desea eliminar a <strong> {val.nombre} </strong> ? </i>,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Si, eliminarlo!"
    }).then((result) => {
      if (result.isConfirmed) {
        axios.delete(`http://localhost:3001/delete/${val.id}`).then(()=>{
        getEmpleados();
        limpiarCampos();

        notificaciones.fire({
        title: "Eliminado",
        text: `${val.nombre} fue eliminado`,
        icon: "success",
        timer: 3000
        });
      }).catch(function(error){
          notificaciones.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'No se logro eliminar el empleado',
            footer: JSON.parse(JSON.stringify(error)).message
          })
      })
      }
    })


}


const limpiarCampos = () => {
  setNombre(""); 
  setEdad(""); 
  setCargo(""); 
  setPais(""); 
  setAños("");
  setEditar(false); 
}

const editarEmpleado = (val) => {
  setEditar(true);
  setNombre(val.nombre); 
  setEdad(val.edad); 
  setCargo(val.cargo); 
  setPais(val.pais); 
  setAños(val.años); 
  setId(val.id); 
}

const getEmpleados = () =>{
  axios.get("http://localhost:3001/empleados").then((response)=>{
    setEmpleados(response.data); 
  });

}

useEffect(()=>{ //sin esto hace peticiones en corto a lo loco
  getEmpleados(); 
},[])

  return (
    <div className='container'> 
    <div className="card text-center">

      <div className="card-header">
        GESTION DE EMPLEADOS
      </div>

      <div className="card-body">
        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1">Nombre:</span>
          <input type="text" 
            onChange={(event)=>{
              setNombre(event.target.value);
            }}
          className="form-control" value={nombre} placeholder="Ingrese un nombre" aria-label="Username" aria-describedby="basic-addon1"/>
        </div>

        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1"> Edad: </span>
          <input type="number" 
            onChange={(event)=>{
              setEdad(event.target.value);
            }}
          className="form-control" value={edad} placeholder="Ingrese una edad" aria-label="Username" aria-describedby="basic-addon1"/>
        </div>


        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1"> Pais: </span>
          <input type="text" 
            onChange={(event)=>{
              setPais(event.target.value);
            }}
          className="form-control" value={pais} placeholder="Ingrese un pais" aria-label="Username" aria-describedby="basic-addon1"/>
        </div>

        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1"> Cargo: </span>
          <input type="text" 
            onChange={(event)=>{
              setCargo(event.target.value);
            }}
          className="form-control" value={cargo} placeholder="Ingrese un cargo" aria-label="Username" aria-describedby="basic-addon1"/>
        </div>

        <div className="input-group mb-3">
          <span className="input-group-text" id="basic-addon1"> Años: </span>
          <input type="number" 
            onChange={(event)=>{
              setAños(event.target.value);
            }}
          className="form-control" value={años} placeholder="Ingrese los años de experiencia" aria-label="Username" aria-describedby="basic-addon1"/>
        </div>
      </div>

      <div className="card-footer text-body-secondary">
          {
            editar? 
            <div>
              <button className="btn btn-warning m-2" onClick={update}> Actualizar </button> 
                <button className="btn btn-info m-2" onClick={limpiarCampos}> Cancelar </button>
            </div>
             
            : <button className="btn btn-success" onClick={add}> Registrar </button> 

          }
      </div>

    </div>
      <table className="table table-striped">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Nombre</th>
              <th scope="col">Edad</th>
              <th scope="col">País</th>
              <th scope="col">Cargo</th>
              <th scope="col">Años de experiencia</th>
              <th scope="col">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {
              empleadosList.map((value,key)=>{
                return (
                <tr key={value.id}>
                  <th scope="row">{value.id}</th>
                  <td>{value.nombre}</td>
                  <td>{value.edad}</td>
                  <td>{value.pais}</td>
                  <td>{value.cargo} </td>
                  <td> {value.años}</td>
                  <td> 
                    <div className="btn-group" role="group" aria-label="Basic example">
                      <button type="button" 
                      onClick={()=>{
                        editarEmpleado(value)
                      }}
                      className="btn btn-info">Editar</button>
                      <button type="button" onClick={()=>{
                        deleteEmpleado(value)
                      }} className="btn btn-danger">Eliminar</button>
                    </div>

                  </td>
                </tr> 
                )   
              })
            }


          </tbody>        
      </table>

    </div>
  );
}

export default App;
