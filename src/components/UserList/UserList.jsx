
import "./UserList.css"
import UserItem from "../UserItem/UserItem"

function UserList({array}) {
    console.log(array);
    
    return(
    
        <div id="UserList">
            <h2>UserList</h2>
            {array.length > 0 ? 
            array.map((user) => {
               return <UserItem nombre={user.nombre} correo={user.correo} rol={user.rol}></UserItem>
            }) : <p>Sin usuarios</p>
        }
        </div>
    )
}

export default UserList