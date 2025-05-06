import React, { useEffect, useState } from "react";
import axios from "axios";

const CustomerBooklistPanel = () => {
    const [booklists, setBooklists] = useState([]);
    const [name, setName] = useState("");
    const [books, setBooks] = useState("");
    const [editingId, setEditingId] = useState(null);
    const email = localStorage.getItem("userEmail");

    useEffect(() => {
        axios.get(`http://localhost:8080/api/booklists/my/${email}`)
            .then(res => setBooklists(res.data));
    }, [email]);

    const resetForm = () => {
        setName("");
        setBooks("");
        setEditingId(null);
    };

    const handleSubmit = (e) => {
            e.preventDefault();
            if (!email) return alert("User email not found.");
            const payload = { name, books: books.split(",").map(b => b.trim()), customerEmail: email };

            const url = editingId
                ? `http://localhost:8080/api/booklists/update/${editingId}`
                : "http://localhost:8080/api/booklists/add";

            const method = editingId ? axios.put : axios.post;

            method(url, payload)
                .then(() => {
                    resetForm();
                    window.location.reload();
                })
                .catch(err => console.error("Submission failed:", err));
        };

    const handleDelete = (id) => {
        axios.delete(`http://localhost:8080/api/booklists/delete/${id}`)
            .then(() => window.location.reload())
            .catch(err => console.error("Delete failed:", err));
    };

    const handleSubmitBooklist = (id) => {
        axios.post(`http://localhost:8080/api/booklists/submit/${id}`)
            .then(() => alert("Booklist submitted!"))
            .catch(err => console.error("Submit failed:", err));
    };

    return (
        <div className="p-6 bg-[#D7CCC8] min-h-screen">
            <h2 className="text-2xl font-bold text-[#5D4037] mb-4">My Booklists</h2>
            <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow">
                <input
                    className="block w-full mb-2 border px-2 py-1"
                    placeholder="Booklist Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
                <textarea
                    className="block w-full mb-2 border px-2 py-1"
                    placeholder="Enter book names comma-separated"
                    value={books}
                    onChange={e => setBooks(e.target.value)}
                />
                <button className="bg-[#8D6E63] text-white px-4 py-1 rounded hover:bg-[#5D4037]" type="submit">
                    {editingId ? "Update Booklist" : "Add Booklist"}
                </button>
            </form>

            <div className="mt-6">
                {booklists.map(list => (
                    <div key={list.id} className="bg-white p-4 mb-3 rounded shadow">
                        <h4 className="font-semibold">{list.name}</h4>
                        <ul className="text-sm">
                            {list.books.map((b, idx) => <li key={idx}>• {b}</li>)}
                        </ul>
                        <p className="text-sm mt-2">Status: <strong>{list.status}</strong></p>
                        <div className="mt-2 flex gap-2">
                            {list.status === "PENDING" && (
                                <>
                                    <button onClick={() => {
                                        setEditingId(list.id);
                                        setName(list.name);
                                        setBooks(list.books.join(","));
                                    }} className="text-blue-500">Edit</button>
                                    <button onClick={() => handleDelete(list.id)} className="text-red-500">Delete</button>
                                    <button onClick={() => handleSubmitBooklist(list.id)} className="text-green-600">Submit</button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CustomerBooklistPanel;