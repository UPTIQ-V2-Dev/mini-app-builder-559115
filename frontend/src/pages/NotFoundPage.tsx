import { AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const NotFoundPage = () => {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
            <AlertCircle className="h-6 w-6 text-destructive" />
          </div>
          <CardTitle className="text-2xl">404 - Page Not Found</CardTitle>
          <CardDescription>
            The page you're looking for doesn't exist or has been moved.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <Button asChild>
            <Link to="/">Go Home</Link>
          </Button>
          <div className="text-sm text-muted-foreground">
            <p>Looking for something specific?</p>
            <div className="mt-2 space-x-2">
              <Button variant="link" size="sm" asChild>
                <Link to="/items">Browse Items</Link>
              </Button>
              <Button variant="link" size="sm" asChild>
                <Link to="/profile">Your Profile</Link>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};