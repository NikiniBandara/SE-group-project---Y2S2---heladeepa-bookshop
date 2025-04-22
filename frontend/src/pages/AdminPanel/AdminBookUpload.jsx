import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText } from 'lucide-react';
import axios from 'axios';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { motion } from 'framer-motion';

const AdminBookUpload = () => {
    const [file, setFile] = useState(null);
    const [previewData, setPreviewData] = useState([]);
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [message, setMessage] = useState('');
    const [isValidFile, setIsValidFile] = useState(true); // New state to track file validity

    const onDrop = useCallback((acceptedFiles) => {
        const uploadedFile = acceptedFiles[0];
        setFile(uploadedFile);
        setMessage('');
        setIsValidFile(true); // Reset validity on new file
        parseFile(uploadedFile);
    }, []);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: ['.csv', '.xlsx', '.xls'],
        multiple: false,
    });

    const parseFile = (file) => {
        const reader = new FileReader();
        const ext = file.name.split('.').pop().toLowerCase();

        reader.onload = (e) => {
            if (ext === 'csv') {
                const result = Papa.parse(e.target.result, { header: true });
                const data = result.data;

                // File validation: Check for empty rows or missing required fields
                if (data.length === 0 || !data[0].name || !data[0].description || !data[0].imageUrl || !data[0].price || !data[0].stock || !data[0].author || !data[0].publisher || !data[0].category) {
                    setIsValidFile(false);
                    setMessage('Invalid file format. Ensure all mandatory fields (name, description, imageUrl, price, stock, author, publisher, category) are present.');
                    return;
                }

                setPreviewData(data.slice(0, 5)); // preview top 5
            } else if (ext === 'xlsx' || ext === 'xls') {
                const workbook = XLSX.read(e.target.result, { type: 'binary' });
                const sheet = workbook.Sheets[workbook.SheetNames[0]];
                const data = XLSX.utils.sheet_to_json(sheet);

                // File validation: Check for empty rows or missing required fields
                if (data.length === 0 || !data[0].title || !data[0].author) {
                    setIsValidFile(false);
                    setMessage('Invalid file format. Ensure all mandatory fields are present.');
                    return;
                }

                setPreviewData(data.slice(0, 5)); // preview top 5
            }
        };

        if (ext === 'csv') {
            reader.readAsText(file);
        } else {
            reader.readAsBinaryString(file);
        }
    };

    const handleUpload = async () => {
        if (!file) {
            setMessage('Please select a file first.');
            return;
        }

        if (!isValidFile) {
            setMessage('Please fix the file errors before uploading.');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);

        try {
            setUploading(true);
            const response = await axios.post('http://localhost:8080/api/upload/books', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
                },
                onUploadProgress: (event) => {
                    const percent = Math.round((event.loaded * 100) / event.total);
                    setProgress(percent);
                },
            });

            setMessage('Upload successful!');
            setFile(null);
            setPreviewData([]);
        } catch (error) {
            console.error(error);
            if (error.response && error.response.data) {
                // Handling specific backend validation errors
                setMessage(error.response.data.message || 'Upload failed due to an unknown error.');
            } else {
                setMessage('Upload failed. Please check the file format and try again.');
            }
        } finally {
            setUploading(false);
            setProgress(0);
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-xl">
            <h2 className="text-2xl font-semibold mb-6 text-center">📚 Bulk Booklist Upload</h2>

            <div
                {...getRootProps()}
                className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl px-6 py-12 cursor-pointer transition ${
                    isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-50'
                }`}
            >
                <input {...getInputProps()} />
                <UploadCloud className="w-12 h-12 text-gray-500" />
                <p className="text-gray-600 mt-4">
                    {isDragActive ? 'Drop the file here ...' : 'Drag & drop your CSV/Excel file here, or click to browse'}
                </p>
                {file && <p className="mt-2 text-sm text-gray-700">📄 {file.name}</p>}
            </div>

            {previewData.length > 0 && (
                <div className="mt-6 bg-gray-100 p-4 rounded-lg overflow-x-auto">
                    <h3 className="text-md font-medium mb-2">Preview (first 5 rows):</h3>
                    <table className="table-auto w-full text-sm text-left border-collapse">
                        <thead>
                        <tr className="bg-gray-200">
                            {Object.keys(previewData[0]).map((key) => (
                                <th key={key} className="px-2 py-1 border">{key}</th>
                            ))}
                        </tr>
                        </thead>
                        <tbody>
                        {previewData.map((row, idx) => (
                            <tr key={idx}>
                                {Object.values(row).map((val, i) => (
                                    <td key={i} className="px-2 py-1 border">{val}</td>
                                ))}
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

            <button
                className="mt-6 w-full py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all disabled:bg-gray-400"
                onClick={handleUpload}
                disabled={uploading || !file || !isValidFile}
            >
                {uploading ? 'Uploading...' : 'Upload Booklist'}
            </button>

            {uploading && (
                <motion.div
                    className="mt-4 h-3 rounded bg-gray-200 overflow-hidden"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="h-full bg-blue-500 transition-all duration-300"></div>
                </motion.div>
            )}

            {message && (
                <p className="mt-4 text-center text-sm text-gray-700">{message}</p>
            )}
        </div>
    );
};

export default AdminBookUpload;
