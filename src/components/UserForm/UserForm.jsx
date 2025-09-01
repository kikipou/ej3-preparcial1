import "./Userform.css"
function UserForm({eventButton, eventNombre, eventCorreo, eventRol, userObj}) {
    
    return(
        <div id="UserForm">
        <h2>UserForm</h2>
        <input type="text" placeholder="Nombre" onChange={eventNombre}></input>
        <input type="email" placeholder="Correo" onChange={eventCorreo}></input>
        <select id="Rol" onChange={eventRol}>
            <option value="usuario">Usuario</option>
            <option value="administrador">Administrador</option>
        </select>
        <button onClick={eventButton}>Agregar</button>
        </div>
    )
}

export default UserForm