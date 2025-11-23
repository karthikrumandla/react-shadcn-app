import { useAuth } from '@/contexts/AuthContext';

export function AdminPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="bg-card border rounded-lg p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-2">Admin Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome, {user?.name}! You have administrator privileges.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-2">User Management</h3>
          <p className="text-muted-foreground">Manage all users in the system</p>
        </div>
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-2">System Settings</h3>
          <p className="text-muted-foreground">Configure application settings</p>
        </div>
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-2">Analytics</h3>
          <p className="text-muted-foreground">View detailed system analytics</p>
        </div>
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-2">Admin Tools</h3>
          <p className="text-muted-foreground">Access administrative functions</p>
        </div>
      </div>
    </div>
  );
}