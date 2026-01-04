import React, { useCallback, useState } from 'react';
import { Upload, File, X, Loader2 } from 'lucide-react';
import { processFile } from '../lib/file-processing';
import { cn } from '../lib/utils';

export function FileUpload({ onFileProcessed, isProcessing }) {
    const [dragActive, setDragActive] = useState(false);
    const [error, setError] = useState(null);

    const handleDrag = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    }, []);

    const validateAndProcess = async (file) => {
        setError(null);
        const validTypes = [
            'application/pdf',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
            'application/vnd.openxmlformats-officedocument.presentationml.presentation'
        ];

        if (!validTypes.includes(file.type)) {
            setError("Unsupported file type. Please upload PDF, DOCX, or PPTX.");
            return;
        }

        try {
            const processed = await processFile(file);
            onFileProcessed(processed);
        } catch (err) {
            console.error(err);
            setError("Failed to process file. Please try again.");
        }
    };

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndProcess(e.dataTransfer.files[0]);
        }
    }, []);

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            validateAndProcess(e.target.files[0]);
        }
    };

    return (
        <div className="w-full max-w-xl mx-auto">
            <div
                className={cn(
                    "relative border-2 border-dashed rounded-xl p-10 transition-all text-center",
                    dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400 bg-gray-50",
                    isProcessing && "opacity-50 pointer-events-none"
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleChange}
                    accept=".pdf,.docx,.pptx"
                    disabled={isProcessing}
                />

                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 bg-white rounded-full shadow-sm">
                        {isProcessing ? (
                            <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
                        ) : (
                            <Upload className="w-8 h-8 text-blue-600" />
                        )}
                    </div>
                    <div>
                        <p className="text-lg font-semibold text-gray-900">
                            {isProcessing ? "Processing file..." : "Click or drag file to upload"}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                            Supports PDF, DOCX, PPTX
                        </p>
                    </div>
                </div>
            </div>

            {error && (
                <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2">
                    <X className="w-5 h-5" />
                    {error}
                </div>
            )}
        </div>
    );
}
