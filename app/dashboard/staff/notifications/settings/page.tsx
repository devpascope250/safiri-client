import SettingsForm from '@/components/notifications/SettingsForm';

export default function NotificationSettingsPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Notification Settings</h1>
        <p className="text-gray-600 mt-2">
          Configure how and when you receive notifications
        </p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <SettingsForm />
      </div>
    </div>
  );
}