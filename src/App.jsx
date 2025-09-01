import { useEffect, useState } from 'react'
import './App.css'
import UserForm from './components/UserForm/UserForm'
import UserList from './components/UserList/UserList'
import Usuarios from './Data/data'
import Dashboard from './components/Dashboard/Dashborad'

function App() {
  const [arrayUsers, setArrayUser] = useState(
    JSON.parse(localStorage.getItem("Usuarios")) || [Usuarios] 
  );

  const [newNombre, setNewNombre] = useState("")
  const [newCorreo, setNewCorreo] = useState("")
  const [newRol, setNewRol] = useState("usuario")

  const [cantidad, setCantidad] = useState({})


  useEffect(()=>{
    localStorage.setItem("Usuarios", JSON.stringify(arrayUsers))
  }, [arrayUsers])

  function updateNombre(event) {
    setNewNombre(event.target.value)
    console.log(setNewNombre);
  }

  function updateCorreo(event) {
    setNewCorreo(event.target.value)
  }
  
  function updateRol(event) {
    setNewRol(event.target.value)
    console.log(setNewRol);
  }

  function addUser() {
    
    setArrayUser([...arrayUsers, {nombre: newNombre, correo: newCorreo, rol: newRol}])
    console.log(arrayUsers);
  }

  return (
    <>
      <UserForm eventNombre={updateNombre} eventCorreo={updateCorreo} 
      eventRol={updateRol} eventButton={addUser}></UserForm>
      <UserList array={arrayUsers}></UserList>
      <Dashboard cantidadUsers={1} cantidadAdmins={1}></Dashboard>
    </>
  )
}

export default App
