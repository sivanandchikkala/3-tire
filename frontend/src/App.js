import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get("http://backend:5000/api/users")
      .then(res => setUsers(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>3-Tier App (Frontend)</h1>
      <ul>
        {users.map(u => <li key={u._id}>{u.name}</li>)}
      </ul>
    </div>
  );
}

export default App;
