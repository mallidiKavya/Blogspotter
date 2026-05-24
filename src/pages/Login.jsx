import { useState } from "react";
import { auth } from "../firebase/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Success!");
    } catch (error) {
      alert(error.message);
    }
  };
  return (
    <div className="flex flex-col items-center p-10">
      <h1 className="text-2xl font-bold">Login</h1>
      <input className="border p-2 m-2" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input className="border p-2 m-2" type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button className="bg-blue-500 text-white p-2 rounded" onClick={handleLogin}>Login</button>
    </div>
  );
}