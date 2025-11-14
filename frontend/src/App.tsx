import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { ThemeProvider } from './providers/ThemeProvider';
import { QueryProvider } from './providers/QueryProvider';
import { Toaster } from './components/ui/sonner';

export const App = () => {
    return (
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
            <QueryProvider>
                <RouterProvider router={router} />
                <Toaster />
            </QueryProvider>
        </ThemeProvider>
    );
};
