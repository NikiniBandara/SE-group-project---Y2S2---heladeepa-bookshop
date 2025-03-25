import React, { useEffect, useState } from "react";
import useApi from "../hooks/useApi";

const Test = () => {
    const { apiCall, loading, error } = useApi();
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        const fetchCategories = async () => {
            const data = await apiCall("/api/products/categories", "GET");
            if (data) {
                setCategories(data);
            }
        };

        fetchCategories();
    }, [apiCall]);

    return (
        <div>
            <h2>Test API Call - Categories</h2>
            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
            <ul>
                {categories.map((category, index) => (
                    <li key={index}>{category.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default Test;
