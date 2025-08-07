
// interface NotificationCardProps {
//   notification: Notification;
// }

// export default function NotificationCard({ notification }: NotificationCardProps) {
//   return (
//     <div className={`p-4 rounded-lg border ${notification.read ? 'bg-white' : 'bg-blue-50 border-blue-200'}`}>
//       <div className="flex justify-between items-start">
//         <div className="flex items-start space-x-3">
//           <div className={`mt-1 flex-shrink-0 h-3 w-3 rounded-full ${
//             notification.read ? 'bg-gray-300' : 'bg-blue-500'
//           }`} />
//           <div>
//             <h3 className="font-medium text-gray-900">{notification.title}</h3>
//             <p className="text-gray-600 mt-1">{notification.message}</p>
//           </div>
//         </div>
//         <span className="text-sm text-gray-500">
//           {notification.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
//         </span>
//       </div>
//       <div className="mt-3 flex space-x-4">
//         <button className="text-sm text-blue-600 hover:text-blue-800">
//           {notification.read ? 'Mark as unread' : 'Mark as read'}
//         </button>
//         {notification.type === 'alert' && (
//           <button className="text-sm text-gray-600 hover:text-gray-800">
//             Configure alerts
//           </button>
//         )}
//       </div>
//     </div>
//   );
// }

import React from 'react'

const NotificationCard = () => {
  return (
    <div>
      <h3>Notification Title</h3>
      <p>Notification message goes here.</p>
      <span>Timestamp</span>
    </div>
  )
}

export default NotificationCard
