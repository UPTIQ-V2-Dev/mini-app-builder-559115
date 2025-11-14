import { User } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const ProfilePage = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
            <User className="h-6 w-6" />
          </div>
          <CardTitle>Profile Settings Coming Soon</CardTitle>
          <CardDescription>
            This page will allow you to update your profile information, change your password,
            and manage account preferences.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};