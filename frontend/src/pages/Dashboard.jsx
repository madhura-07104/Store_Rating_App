import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
const [user, setUser] = useState(null);

useEffect(() => {
const fetchProfile = async () => {
try {
const token = localStorage.getItem("token");


    const response = await axios.get(
      "http://localhost:5000/api/auth/profile",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    setUser(response.data.user);
  } catch (error) {
    console.error(error);
  }
};

fetchProfile();


}, []);

return ( <div> <h1>Dashboard</h1>

  {user && (
    <>
      <p>Name: {user.name}</p>
      <p>Email: {user.email}</p>
      <p>Role: {user.role}</p>
    </>
  )}
</div>


);
}

export default Dashboard;
