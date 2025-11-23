import { useAuth } from '@/contexts/AuthContext';

export function UserPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="bg-card border rounded-lg p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-2">User Dashboard</h2>
        <p className="text-muted-foreground">
          Welcome, {user?.name}! This is your personal dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-2">My Profile</h3>
          <p className="text-muted-foreground">View and edit your profile information</p>
        </div>
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-2">My Activities</h3>
          <p className="text-muted-foreground">Track your recent activities</p>
        </div>
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-2">Settings</h3>
          <p className="text-muted-foreground">Manage your personal preferences</p>
        </div>
        <div className="bg-card border rounded-lg p-6 shadow-sm">
          <h3 className="font-semibold mb-2">Support</h3>
          <p className="text-muted-foreground">Get help and contact support</p>
        </div>
      </div>
    </div>
  );
}