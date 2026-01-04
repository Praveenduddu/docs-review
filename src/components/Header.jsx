import React from 'react';
import { FileText, LogOut } from 'lucide-react';
import { LoginButton } from './LoginButton';

export function Header({ user, onLoginSuccess, onLoginError, onLogout }) {
    return (
        <header className="flex items-center justify-between py-6 border-b border-gray-200 mb-8">
            <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-600 rounded-lg">
                    <FileText className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">DocReview AI</h1>
            </div>

            <div>
                {user ? (
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                            {user.picture && (
                                <img
                                    src={user.picture}
                                    alt={user.name}
                                    className="w-8 h-8 rounded-full border border-gray-200"
                                />
                            )}
                            <span className="text-sm font-medium text-gray-700 hidden sm:block">
                                {user.name}
                            </span>
                        </div>
                        <button
                            onClick={onLogout}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                            title="Sign out"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                ) : (
                    <LoginButton onSuccess={onLoginSuccess} onError={onLoginError} />
                )}
            </div>
        </header>
    );
}
