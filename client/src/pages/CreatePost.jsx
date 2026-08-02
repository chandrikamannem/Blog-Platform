import { useState } from "react";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const createPost = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        content,
        author: "Chandrika"
      })
    });

    alert("Post created");
  };

  return (
    <div>
      <h2>Create Blog</h2>

      <input
        placeholder="Title"
        onChange={(e)=>setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        onChange={(e)=>setContent(e.target.value)}
      />

      <button onClick={createPost}>
        Create
      </button>
    </div>
  );
}

export default CreatePost;