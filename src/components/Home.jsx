import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [bookmarks, setBookmarks] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3000/bookmarks")
      .then((res) => res.json())
      .then((data) => {
        setBookmarks(data);
        setFiltered(data); 
      });
  }, []);

  const handleInput = (value) => {
    setInput(value);
    setFiltered(
      bookmarks.filter((b) =>
        b.title.toLowerCase().includes(value.toLowerCase())
      )
    );
  };

  const handleAdd = () => {
    navigate("/form");
  };

  const handleRemove = (item) => {
    if (window.confirm("Delete this bookmark?")) {
      fetch(`http://localhost:3000/bookmarks/${item.id}`, { method: "DELETE" })
        .then(() => {
          const updated = bookmarks.filter((x) => x.id !== item.id);
          setBookmarks(updated);
          setFiltered(updated); 
        });
    }
  };

  const handleEdit = (item) => {
    navigate("/form", { state: item });
  };

  return (
    <div>
      <button className="btn-primary" onClick={handleAdd}>
        Add
      </button>
      <input
        className="inp"
        type="text"
        value={input}
        placeholder="Search"
        onChange={(e) => handleInput(e.target.value)}
      />

      {filtered.map((item) => (
        <div className="container" key={item.id}>
          <h3>ID: {item.id}</h3>
          <h3>Title: {item.title}</h3>
          <h3>URL: {item.url}</h3>
          <h3>Category: {item.category}</h3>
          <button
            className="btn-secondary"
            onClick={() => handleRemove(item)}
          >
            Remove
          </button>
          <button
            className="btn-secondary"
            onClick={() => handleEdit(item)}
          >
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
