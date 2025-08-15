import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Form() {
    const [formData, setFormData] = useState({
        id: null,
        title: "",
        url: "",
        category: "",
    });

    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        if (location.state) {
            setFormData(location.state);
        }
    }, [location.state]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const method = formData.id ? "PATCH" : "POST";
        const url = formData.id ? `http://localhost:3000/bookmarks/${formData.id}` : "http://localhost:3000/bookmarks";

        fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData.id ? formData : { ...formData, id: Date.now() }),
        }).then(() => navigate("/"));
    };

    return (
        <div className="form-container">
            <h1> {formData.id?"Edit product":"Add product"}</h1>
            <form className="form" onSubmit={handleSubmit}>
                <div className="input-container">
                    <label>Title</label>
                    <br />
                    <input
                        type="text"
                        name="title"
                        placeholder="Title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="input-container">
                    <label>Url</label>
                    <br />
                    <input type="text" name="url" placeholder="URL" value={formData.url} onChange={handleChange} required />
                </div>
                <div className="input-container">
                    <label>category</label>
                    <br />
                    <input
                        type="text"
                        name="category"
                        placeholder="Category"
                        value={formData.category}
                        onChange={handleChange}
                    />
                </div>

                <button 
                style={{margin:"20px"}}
                type="submit">{formData.id ? "Update" : "Add"}</button>
            </form>
        </div>
    );
}

export default Form;
