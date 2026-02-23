
import "./index.css"
import { useState, useEffect } from "react"
import axios from "axios"

const App = () => {
  const [users, setUsers] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const name = e.target.name.value
    const email = e.target.email.value
    try {
      const user = await axios.post("http://localhost:3000/user", { name, email })
      getUser()
    }
    catch (error) {
      console.log(error)
    }
  }


  const getUser = async () => {
    try {
      const users = await axios.get("http://localhost:3000/user")
      setUsers(users.data)

    }
    catch (error) {
      console.log(error)
    }

  }

  useEffect(() => {
    getUser()
  }, [])

  const handleEdit = async (id) => {
    try {
      const user = await axios.get("http://localhost:3000/user/" + id)
      console.log(user.data)

    } catch (error) {
      console.log(error)
    }
  }

  const handleDelete = async (id) => {
    try {
      const user = await axios.delete("http://localhost:3000/user/" + id)
      getUser()
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="container">
      <h1>CRUD App</h1>
      <form onSubmit={handleSubmit} className="form">
        <input type="text" placeholder="Name" name="name" />

        <input type="text" placeholder="Email" name="email" />

        <button type="submit">Submit</button>
      </form>

      <div className="users">
        <h2>Users</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <button onClick={() => handleEdit(user._id)}>Edit</button>
                    <button onClick={() => handleDelete(user._id)}>Delete</button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App