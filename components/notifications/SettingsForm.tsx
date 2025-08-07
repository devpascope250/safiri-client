'use client';

import { useState } from 'react';

export default function SettingsForm() {
  const [settings, setSettings] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    marketingEmails: false,
    digestFrequency: 'weekly' as 'daily' | 'weekly' | 'monthly',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  return (
    <form className="space-y-6">
      <div>
        <h2 className="text-lg font-medium text-gray-900 mb-4">Notification Channels</h2>
        <div className="space-y-4">
          <div className="flex items-center">
            <input
              id="emailNotifications"
              name="emailNotifications"
              type="checkbox"
              checked={settings.emailNotifications}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="emailNotifications" className="ml-3 block text-sm font-medium text-gray-700">
              Email Notifications
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              id="pushNotifications"
              name="pushNotifications"
              type="checkbox"
              checked={settings.pushNotifications}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="pushNotifications" className="ml-3 block text-sm font-medium text-gray-700">
              Push Notifications
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              id="smsNotifications"
              name="smsNotifications"
              type="checkbox"
              checked={settings.smsNotifications}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="smsNotifications" className="ml-3 block text-sm font-medium text-gray-700">
              SMS Notifications
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              id="marketingEmails"
              name="marketingEmails"
              type="checkbox"
              checked={settings.marketingEmails}
              onChange={handleChange}
              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="marketingEmails" className="ml-3 block text-sm font-medium text-gray-700">
              Marketing Emails
            </label>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="digestFrequency" className="block text-sm font-medium text-gray-700 mb-1">
          Digest Frequency
        </label>
        <select
          id="digestFrequency"
          name="digestFrequency"
          value={settings.digestFrequency}
          onChange={handleChange}
          className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div className="pt-4 border-t border-gray-200">
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Save Settings
        </button>
      </div>
    </form>
  );
}