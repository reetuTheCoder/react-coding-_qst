function RecentActivity({ user }) {
  if (!user) return null;

  return (
    <div>
      <h4>Recent Activity</h4>
      <p>No recent activity</p>
    </div>
  );
}

export default RecentActivity;