
function Dashboard({cantidadUsers, cantidadAdmins}) {
    
    return(
        <div>
            <h2>Dashboard</h2>
            <p>Usuarios: {cantidadUsers}</p>
            <p>Administradores: {cantidadAdmins}</p>
        </div>
    )
}

export default Dashboard