import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminBooklistPanel = () => {
    const [booklists, setBooklists] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8080/api/booklists/admin/all")
            .then(res => setBooklists(res.data));
    }, []);

    const updateStatus = (id, status) => {
        axios.put(`http://localhost:8080/api/booklists/admin/status/${id}?status=${status}`)
            .then(() => window.location.reload());
    };

    return (
        <div className="p-6 bg-[#D7CCC8] min-h-screen">
            <h2 className="text-2xl font-bold text-[#5D4037] mb-4">All Submitted Booklists</h2>
            {booklists.map(list => (
                <div key={list.id} className="bg-white p-4 mb-3 rounded shadow">
                    <h4 className="font-semibold">{list.name}</h4>
                    <p className="text-sm">From: {list.customerEmail}</p>
                    <p className="text-sm mb-2">Status: <strong>{list.status}</strong></p>
                    <div className="flex gap-3">
                        {["IN_REVIEW", "COMPLETED"].map(status => (
                            <button key={status} className="text-blue-700" onClick={() => updateStatus(list.id, status)}>
                                Mark as {status}
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AdminBooklistPanel;