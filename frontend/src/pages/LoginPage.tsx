import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAuthenticated } from '@/lib/api';
import { LoginForm } from '@/components/auth/LoginForm';

export const LoginPage = () => {
    const navigate = useNavigate();

    useEffect(() => {
        // Redirect to home if already authenticated
        if (isAuthenticated()) {
            navigate('/');
        }
    }, [navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="w-full max-w-md p-6">
                <LoginForm />
            </div>
        </div>
    );
};