import { useState } from "react";
import { db } from "../firebase/firebase"; // firebase.js నుండి db ని ఇంపోర్ట్ చేసుకోవాలి
import { collection, addDoc } from "firebase/firestore"; 

function AddPost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 'posts' అనేది మీ డేటాబేస్ కలెక్షన్ పేరు
      await addDoc(collection(db, "posts"), {
        title: title,
        content: content,
        createdAt: new Date()
      });
      alert("Post Added Successfully!");
      setTitle("");
      setContent("");
    } catch (error) {
      console.error("Error adding post: ", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} 
        placeholder="Title" 
      />
      <textarea 
        value={content} 
        onChange={(e) => setContent(e.target.value)} 
        placeholder="Content" 
      />
      <button type="submit">Submit Post</button>
    </form>
  );
}