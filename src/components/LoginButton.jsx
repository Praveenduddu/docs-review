import React from 'react';
import { GoogleLogin } from '@react-oauth/google';

export function LoginButton({ onSuccess, onError }) {
    return (
        <div className="flex flex-col items-center gap-2">
            <GoogleLogin
                onSuccess={onSuccess}
                onError={onError}
                useOneTap
                theme="filled_blue"
                shape="pill"
            />
        </div>
    );
}
