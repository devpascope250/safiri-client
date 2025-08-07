import NotificationCard from '@/components/notifications/NotificationCard';

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  type: 'system' | 'alert' | 'message';
}

export default function NotificationsPage() {
  // In a real app, you'd fetch these from an API
  const notifications: Notification[] = [
    {
      id: '1',
      title: 'System Update',
      message: 'New version available. Please update your app.',
      timestamp: new Date(),
      read: false,
      type: 'system'
    },
    {
      id: '2',
      title: 'New Message',
      message: 'You have received a new message from John Doe.',
      timestamp: new Date(Date.now() - 3600000),
      read: true,
      type: 'message'
    },
    {
      id: '3',
      title: 'Alert Triggered',
      message: 'High traffic detected on your website.',
      timestamp: new Date(Date.now() - 86400000),
      read: true,
      type: 'alert'
    }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
        <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
          {unreadCount} unread
        </span>
      </div>

      {/* <div className="space-y-4">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No notifications to display</p>
          </div>
        ) : (
          notifications.map(notification => (
            <NotificationCard key={notification.id} notification={notification} />
          ))
        )}
      </div> */}
    </div>
  );
}