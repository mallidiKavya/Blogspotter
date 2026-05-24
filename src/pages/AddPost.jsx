import { useState } from "react";
import { db } from "../firebase/firebase";
import { collection, addDoc } from "firebase/firestore";

export default function AddPost() {
  const [title, setTitle] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "posts"), { title });
    alert("Added!");
  };
  return <form onSubmit={handleSubmit}><input onChange={e=>setTitle(e.target.value)} /><button>Add</button></form>;
}