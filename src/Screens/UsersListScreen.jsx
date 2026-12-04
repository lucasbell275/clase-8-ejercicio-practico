import React, { useState } from 'react'

export default function UsersListScreen() {

    const [users, setUsers] = useState([])

    function agregarUsuario (nombre, dni, edad){
        const nuevo_usuario = {
            nombre: nombre,
            dni: dni,
            edad: edad,
            id: users.length + 1
        }

        setUsers([...users, nuevo_usuario])
    }
    
    function enviarAltaUser(event){
        event.preventDefault()
        console.log('Se esta cargando un user nuevo.')

        const form = event.target
        
        const nombre = form.nombre.value
        const dni = form.dni.value
        const edad = form.edad.value
        agregarUsuario(nombre, dni, edad)
    }

    console.log({users})

    return (
        <div>

            <h1>Tabla de usuarios</h1>
            <table >
                <thead> 
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>DNI</th>
                        <th>Edad</th>
                    </tr>
                </thead>
                <tbody>
                    {
                    users.map((user) =>{
                        return (
                            <tr key={user.id}>
                                <td> #{user.id}</td>
                                <td>{user.nombre}</td>
                                <td>{user.dni}</td>
                                <td>{user.edad}</td>


                            </tr>
                        )
                    })
                    }
                </tbody>
            </table>
            
            <h2>Alta de usuario</h2>
            <form onSubmit={enviarAltaUser}>
                <div>
                    <label htmlFor="nombre">Nombre:</label>
                    <input type="text" name='nombre' id='nombre' />
                </div>
                <div>
                    <label htmlFor="dni">DNI:</label>
                    <input type="number" name="dni" id="dni" />
                </div>
                <div>
                    <label htmlFor='edad'>Edad:</label>
                    <input type="number" name="edad" id="edad" />
                </div>
                <button type='submit'>Dar de alta</button>
            </form>
        </div>
    )
}
