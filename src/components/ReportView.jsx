import React from 'react';
import Markdown from 'react-markdown';

export function ReportView({ report, onReset }) {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Review Report</h2>
                <button
                    onClick={onReset}
                    className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                    Upload Another
                </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
                <article className="prose prose-blue max-w-none">
                    <Markdown>{report}</Markdown>
                </article>
            </div>
        </div>
    );
}
