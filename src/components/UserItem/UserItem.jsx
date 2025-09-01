
import "./UserItem.css"

function UserItem({nombre, correo, rol}) {
    
    return(
        <>
        <h5>Nombre: {nombre}</h5>
        <p>Rol: {rol}</p>
        <p>Correo: {correo}</p>
        <button>X</button>
        </>
    )
}

export default UserItem