import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isResultsVisible, setIsResultsVisible] = useState(false);
    const accessToken = localStorage.getItem('accessToken');
    const resultsRef = useRef(null);

    const handleSearch = async () => {
        if (query.length >= 3) {
            try {
                const res = await axios.get(`http://localhost:8080/api/search?keyword=${query}`,{
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    }
                });
                setSearchResults(res.data); // Assuming response is an array of products
                setIsResultsVisible(true);
            } catch (err) {
                console.error("Error fetching search results", err);
            }
        } else {
            setSearchResults([]);
            setIsResultsVisible(false);
        }
    };

    // Handle click outside the search results to close them
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (resultsRef.current && !resultsRef.current.contains(event.target)) {
                setIsResultsVisible(false); // Close results when clicking outside
            }
        };

        // Attach event listener
        document.addEventListener('mousedown', handleClickOutside);

        // Cleanup event listener on component unmount
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="relative w-full flex justify-center items-center py-4">
            <div className="flex items-center space-x-4 w-full sm:w-1/2 lg:w-1/3">
                {/* Search Bar */}
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for products..."
                    className="w-full p-3 border border-gray-300 rounded-md"
                />
                {/* Search Button */}
                <button
                    onClick={handleSearch}
                    className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
                >
                    Search
                </button>
            </div>

            {/* Search results container */}
            {isResultsVisible && searchResults.length > 0 && (
                <div
                    ref={resultsRef}
                    className="absolute top-16 left-1/4 right-1/4 bg-white z-10 shadow-lg rounded-lg max-h-64 overflow-y-auto"
                    style={{ maxHeight: '200px' }}
                >
                    <ul>
                        {searchResults.map((result) => (
                            <li
                                key={result.id}
                                className="px-4 py-2 hover:bg-blue-100 cursor-pointer"
                                onClick={() => alert(`Navigating to product ${result.id}`)} // This is just for demonstration
                            >
                                <h3 className="font-semibold">{result.name}</h3>
                                <p className="text-sm text-gray-600">{result.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default SearchBar;
