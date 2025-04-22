import React from 'react';

const FilterBar = ({ filters, setFilters }) => {
    const handleChange = (e) => {
        setFilters((prev) => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleClear = () => {
        setFilters({ name: '', categoryId: '', maxStock: '' });
    };

    return (
        <div className="flex flex-wrap gap-4 items-center mb-4 bg-white p-4 rounded shadow">
            <input
                type="text"
                name="name"
                placeholder="Filter by name"
                value={filters.name}
                onChange={handleChange}
                className="border p-2 rounded w-48"
            />
            <input
                type="text"
                name="categoryId"
                placeholder="Filter by category ID"
                value={filters.categoryId}
                onChange={handleChange}
                className="border p-2 rounded w-48"
            />
            <input
                type="number"
                name="maxStock"
                placeholder="Max Stock"
                value={filters.maxStock}
                onChange={handleChange}
                className="border p-2 rounded w-36"
            />
            <button
                onClick={handleClear}
                className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded"
            >
                Clear Filters
            </button>
        </div>
    );
};

export default FilterBar;
