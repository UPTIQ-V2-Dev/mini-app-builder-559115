import { Edit, Plus } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const ItemFormPage = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {isEditing ? 'Edit Item' : 'Add New Item'}
        </h1>
        <p className="text-muted-foreground">
          {isEditing ? 'Update item information' : 'Create a new item entry'}
        </p>
      </div>

      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
            {isEditing ? <Edit className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
          </div>
          <CardTitle>Item Form Coming Soon</CardTitle>
          <CardDescription>
            This page will contain a comprehensive form for {isEditing ? 'editing' : 'creating'} items
            with validation, file uploads, and real-time preview.
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
};