import { useState } from "react";
import { loginUser } from "../services/authService";

function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const handleLogin = async (e) => {
e.preventDefault();


try {
  const data = await loginUser(email, password);

  console.log(data);

  if (data.token) {
    localStorage.setItem("token", data.token);
    alert("Login Successful");
  }
} catch (error) {
  console.error(error);
  alert("Login Failed");
}


};

return ( <div> <h2>Login</h2>

  <form onSubmit={handleLogin}>
    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <br /><br />

    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <br /><br />

    <button type="submit">Login</button>
  </form>
</div>


);
}

export default Login;
