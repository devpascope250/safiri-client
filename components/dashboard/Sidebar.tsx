"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChartBarIcon,
  TruckIcon,
  UsersIcon,
  CogIcon,
  MapIcon,
  XMarkIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  BanknotesIcon,
  BuildingStorefrontIcon,
  BellAlertIcon,
  InboxStackIcon,
  BuildingOfficeIcon,
  ArchiveBoxIcon,
  DocumentCurrencyDollarIcon
} from "@heroicons/react/24/outline";
import { useAuth, User } from "@/context/AuthContext";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  subItems?: Omit<NavItem, "subItems">[]; // Subitems don't need their own subitems
}

export default function Sidebar({ sidebarOpen, setSidebarOpen }: SidebarProps) {
  const pathname = usePathname();
  const [expandedMenus, setExpandedMenus] = useState<Record<string, boolean>>(
    {}
  );

  const { user } = useAuth();

  const navigationItems =
    user?.userType === ("CARRIER" as userType)
      ? carriers
      : user?.userType === ("CLIENT" as userType)
      ? client
      : user?.userType === ("PARTNER_ADMIN" as userType)
      ? partner_admin
      : user?.userType === ("PARTNER_STAFF" as userType)
      ? partner_staff
      : user?.userType === ("ADMIN" as userType)
      ? adminMenus
      : [];

  const toggleMenu = (name: string) => {
    setExpandedMenus((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const isActive = (href: string) => {
    return (
      pathname != null && (pathname === href || pathname.startsWith(`${href}/`))
    );
  };

  const hasActiveSubItem = (subItems?: NavItem["subItems"]) => {
    return subItems?.some((item) => isActive(item.href)) || false;
  };

  function UserProfile() {
  return (
    <div className="flex items-center w-full">
      <Link href={`/dashboard/profile`} className="flex">
      <div>
        <img
          className="inline-block h-9 w-9 rounded-full"
          src={user?.profilePicture || '/placeholder.png'}
          alt={user?.firstName}
        />
      </div>
      <div className="ml-3">
        <p className="text-sm font-medium text-gray-700">{user?.firstName}</p>
        <p className="text-xs font-medium text-gray-500">{user?.userType.replace("_", " ")}</p>
      </div>
      </Link>
    </div>
  );
}

  return (
    <>
      {/* Mobile sidebar */}
      <div className={`md:hidden ${sidebarOpen ? "block" : "hidden"}`}>
        <div className="fixed inset-0 flex z-40">
          <div
            className="fixed inset-0 bg-gray-600 bg-opacity-75"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                type="button"
                className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setSidebarOpen(false)}
              >
                <span className="sr-only">Close sidebar</span>
                <XMarkIcon className="h-6 w-6 text-white" />
              </button>
            </div>
            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
              <div className="flex-shrink-0 flex items-center px-4">
                <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center">
                  <TruckIcon className="h-5 w-5 text-white" />
                </div>
                <h1 className="ml-3 text-xl font-bold text-gray-900">
                  {(process.env.NEXT_PUBLIC_MY_APP_NAME ?? 'safili').charAt(0).toUpperCase() + process.env.NEXT_PUBLIC_MY_APP_NAME?.slice(1).toLowerCase()}
                </h1>
              </div>
              <nav className="mt-8 px-4 space-y-1">
                {navigationItems.map((item) => (
                  <div key={item.name}>
                    {item.subItems ? (
                      <>
                        <button
                          onClick={() => toggleMenu(item.name)}
                          className={`w-full flex justify-between items-center px-2 py-3 text-base font-medium rounded-lg transition-colors duration-200 ${
                            isActive(item.href) ||
                            hasActiveSubItem(item.subItems)
                              ? "text-indigo-700 bg-indigo-50"
                              : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                          }`}
                        >
                          <div className="flex items-center">
                            <item.icon
                              className={`mr-4 flex-shrink-0 h-6 w-6 ${
                                isActive(item.href) ||
                                hasActiveSubItem(item.subItems)
                                  ? "text-indigo-600"
                                  : "text-gray-400"
                              }`}
                            />
                            {item.name}
                          </div>
                          {expandedMenus[item.name] ? (
                            <ChevronUpIcon className="h-5 w-5 text-gray-500" />
                          ) : (
                            <ChevronDownIcon className="h-5 w-5 text-gray-500" />
                          )}
                        </button>
                        {expandedMenus[item.name] && (
                          <div className="ml-8 mt-1 space-y-1">
                            {item.subItems.map((subItem) => (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className={`block px-2 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                                  isActive(subItem.href)
                                    ? "text-indigo-700 bg-indigo-50"
                                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                                }`}
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={`group flex items-center px-2 py-3 text-base font-medium rounded-lg transition-colors duration-200 ${
                          isActive(item.href)
                            ? "text-indigo-700 bg-indigo-50"
                            : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                        }`}
                      >
                        <item.icon
                          className={`mr-4 flex-shrink-0 h-6 w-6 ${
                            isActive(item.href)
                              ? "text-indigo-600"
                              : "text-gray-400"
                          }`}
                        />
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </nav>
            </div>
            <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
              <UserProfile />
            </div>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden md:flex md:flex-shrink-0">
        <div className="flex flex-col w-64 border-r border-gray-200 bg-white">
          <div className="h-0 flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-4">
              <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center">
                <TruckIcon className="h-5 w-5 text-white" />
              </div>
              <h1 className="ml-3 text-xl font-bold text-gray-900">
                {(process.env.NEXT_PUBLIC_MY_APP_NAME ?? 'safili').charAt(0).toUpperCase() + process.env.NEXT_PUBLIC_MY_APP_NAME?.slice(1).toLowerCase()}
              </h1>
            </div>
            <nav className="mt-8 flex-1 space-y-1 px-4">
              {navigationItems.map((item) => (
                <div key={item.name}>
                  {item.subItems ? (
                    <>
                      <button
                        onClick={() => toggleMenu(item.name)}
                        className={`w-full flex justify-between items-center px-2 py-3 text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer ${
                          isActive(item.href) || hasActiveSubItem(item.subItems)
                            ? "text-indigo-700 bg-indigo-50"
                            : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                        }`}
                      >
                        <div className="flex items-center">
                          <item.icon
                            className={`mr-3 flex-shrink-0 h-6 w-6 ${
                              isActive(item.href) ||
                              hasActiveSubItem(item.subItems)
                                ? "text-indigo-600"
                                : "text-gray-400"
                            }`}
                          />
                          {item.name}
                        </div>
                        {expandedMenus[item.name] ? (
                          <ChevronUpIcon className="h-5 w-5 text-gray-500" />
                        ) : (
                          <ChevronDownIcon className="h-5 w-5 text-gray-500" />
                        )}
                      </button>
                      {expandedMenus[item.name] && (
                        <div className="ml-8 mt-1 space-y-1">
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.name}
                              href={subItem.href}
                              className={`block px-2 py-2 text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer ${
                                isActive(subItem.href)
                                  ? "text-indigo-700 bg-indigo-50"
                                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                              }`}
                            >
                              {subItem.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`group flex items-center px-2 py-3 text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer ${
                        isActive(item.href)
                          ? "text-indigo-700 bg-indigo-50"
                          : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                      }`}
                    >
                      <item.icon
                        className={`mr-3 flex-shrink-0 h-6 w-6 ${
                          isActive(item.href)
                            ? "text-indigo-600"
                            : "text-gray-400"
                        }`}
                      />
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>
          <div className="flex-shrink-0 flex border-t border-gray-200 p-4">
            <UserProfile/>
          </div>
        </div>
      </div>
    </>
  );
}

const carriers: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: ChartBarIcon,
  },
  {
    name: "Orders",
    href: "/dashboard/order-management",
    icon: InboxStackIcon,
    subItems: [
      {
        name: "All Orders",
        href: "/dashboard/carrier/orders/all",
        icon: TruckIcon,
      },
      {
        name: "Create New",
        href: "/dashboard/carrier/orders/new",
        icon: TruckIcon,
      },
      {
        name: "In Progress",
        href: "/dashboard/carrier/orders/in-progress",
        icon: TruckIcon,
      },
      {
        name: "Cancelled Order",
        href: "/dashboard/carrier/orders/cancelled",
        icon: TruckIcon,
      },
    ],
  },
  {
    name: "Deliveries",
    href: "/dashboard/carrier/deliveries-management",
    icon: TruckIcon,
    subItems: [
      {
        name: "All Deliveries",
        href: "/dashboard/carrier/deliveries/all",
        icon: TruckIcon,
      },
      {
        name: "Pending Assignments",
        href: "/dashboard/carrier/deliveries/pending",
        icon: TruckIcon,
      },
      {
        name: "In Transit",
        href: "/dashboard/carrier/deliveries/in-transit",
        icon: TruckIcon,
      },
      {
        name: "Delivery Tracking",
        href: "/dashboard/deliveries/tracking",
        icon: TruckIcon,
      },
      {
        name: "Proof of Delivery",
        href: "/dashboard/carrier/deliveries/proof",
        icon: TruckIcon,
      },
    ],
  },
  {
    name: "Financial\u00A0Management",
    href: "/dashboard/carrier/financial-management",
    icon: BanknotesIcon,
    subItems: [
      {
        name: "Invoices",
        href: "/dashboard/carrier/financial/invoices",
        icon: BanknotesIcon,
      },
      {
        name: "Payments",
        href: "/dashboard/carrier/financial/incoming",
        icon: BanknotesIcon,
      },
      {
        name: "Payouts",
        href: "/dashboard/carrier/financial/outgoing",
        icon: BanknotesIcon,
      },
      {
        name: "Financial Reports",
        href: "/dashboard/carrier/financial/reports",
        icon: BanknotesIcon,
      },
      {
        name: "Payment Methods",
        href: "/dashboard/carrier/financial/payment-method",
        icon: BanknotesIcon,
      },
      {
        name: "Transaction History",
        href: "/dashboard/carrier/financial/transaction-history",
        icon: BanknotesIcon,
      },
    ],
  },

  {
    name: "Notifications&Alerts",
    href: "/dashboard/carrier/notifications-alerts",
    icon: BellAlertIcon,
    subItems: [
      {
        name: "All Notifications",
        href: "/dashboard/carrier/notifications/all",
        icon: BellAlertIcon,
      },
      {
        name: "Unread Notifications",
        href: "/dashboard/carrier/notifications/unread",
        icon: BellAlertIcon,
      },
      {
        name: "Notification Settings",
        href: "/dashboard/carrier/notifications/settings",
        icon: BellAlertIcon,
      },
      {
        name: "Alert Configuration",
        href: "/dashboard/carrier/notifications/configuration",
        icon: BellAlertIcon,
      },
    ],
  },
];

const client: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard/client/",
    icon: ChartBarIcon,
  },
  {
    name: "Orders",
    href: "/dashboard/client/order-management",
    icon: InboxStackIcon,
    subItems: [
      {
        name: "All Orders",
        href: "/dashboard/client/orders/all",
        icon: TruckIcon,
      },
      {
        name: "Create New",
        href: "/dashboard/client/orders/new",
        icon: TruckIcon,
      },
    ],
  },
  {
    name: "Financial\u00A0Management",
    href: "/dashboard/client/financial-management",
    icon: BanknotesIcon,
    subItems: [
      {
        name: "Invoices",
        href: "/dashboard/client/financial/invoices",
        icon: BanknotesIcon,
      },
      {
        name: "Transaction History",
        href: "/dashboard/client/financial/transaction-history",
        icon: BanknotesIcon,
      },
    ],
  },
  {
    name: "Tracking & Monitoring",
    href: "/dashboard/client/tracking-monitoring",
    icon: MapIcon,
    subItems: [
      {
        name: "Live Tracking",
        href: "/dashboard/client/tracking/tracking",
        icon: MapIcon,
      },
      {
        name: "Tracking History",
        href: "/dashboard/client/tracking/history",
        icon: MapIcon,
      },
      {
        name: "QR Code Scans",
        href: "/dashboard/client/tracking/qrcode",
        icon: MapIcon,
      },
      {
        name: "Location History",
        href: "/dashboard/client/tracking/location-history",
        icon: MapIcon,
      },
      {
        name: "Status Updates",
        href: "/dashboard/client/tracking/status-updates",
        icon: MapIcon,
      },
    ],
  },
  {
    name: "Notifications&Alerts",
    href: "/dashboard/client/notifications-alerts",
    icon: BellAlertIcon,
    subItems: [
      {
        name: "All Notifications",
        href: "/dashboard/client/notifications/all",
        icon: BellAlertIcon,
      },
      {
        name: "Unread Notifications",
        href: "/dashboard/client/notifications/unread",
        icon: BellAlertIcon,
      },
      {
        name: "Notification Settings",
        href: "/dashboard/client/notifications/settings",
        icon: BellAlertIcon,
      },
      {
        name: "Alert Configuration",
        href: "/dashboard/client/notifications/configuration",
        icon: BellAlertIcon,
      },
    ],
  },
];

const partner_admin: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard/partner/",
    icon: ChartBarIcon,
  },
   {
    name: "Package Pricing",
    href: "/dashboard/partner/package-pricing/pricing",
    icon: DocumentCurrencyDollarIcon,
  },
  {
    name: "Orders",
    href: "/dashboard/partner/order-management",
    icon: InboxStackIcon,
    subItems: [
      {
        name: "All Orders",
        href: "/dashboard/partner/orders/all",
        icon: TruckIcon,
      },
      {
        name: "Create New",
        href: "/dashboard/partner/orders/new",
        icon: TruckIcon,
      },
      {
        name: "In Progress",
        href: "/dashboard/partner/orders/in-progress",
        icon: TruckIcon,
      },
      {
        name: "Cancelled Order",
        href: "/dashboard/partner/orders/cancelled",
        icon: TruckIcon,
      },
    ],
  },
  {
    name: "Deliveries",
    href: "/dashboard/partner/deliveries-management",
    icon: TruckIcon,
    subItems: [
      {
        name: "All Deliveries",
        href: "/dashboard/partner/deliveries/all",
        icon: TruckIcon,
      },
      {
        name: "Pending Assignments",
        href: "/dashboard/partner/deliveries/pending",
        icon: TruckIcon,
      },
      {
        name: "In Transit",
        href: "/dashboard/partner/deliveries/in-transit",
        icon: TruckIcon,
      },
      {
        name: "Delivery Tracking",
        href: "/dashboard/partner/deliveries/tracking",
        icon: TruckIcon,
      },
      // {
      //   name: "Proof of Delivery",
      //   href: "/dashboard/partner/deliveries/proof",
      //   icon: TruckIcon,
      // },
    ],
  },
  {
    name: "Vehicles",
    href: "/dashboard/partner/vehicles-management",
    icon: TruckIcon,
    subItems: [
      {
        name: "All Vehicles",
        href: "/dashboard/partner/vehicles",
        icon: TruckIcon,
      },
    ],
  },
  {
    name: "Staffs",
    href: "/dashboard/partner/partners-management",
    icon: BuildingOfficeIcon,
    subItems: [
      {
        name: "Staff Members",
        href: "/dashboard/partner/staff-members/all",
        icon: UsersIcon,
      },
      {
        name: "Drives",
        href: "/dashboard/partner/staff-members/drivers",
        icon: UsersIcon,
      },
      {
        name: "Staff Performance",
        href: "/dashboard/partner/staff-members/performance",
        icon: UsersIcon,
      },
    ],
  },

  {
    name: "Warehouse\u00A0Operations",
    href: "/dashboard/partner/warehouse-management",
    icon: BuildingStorefrontIcon,
    subItems: [
      {
        name: "All Warehouses",
        href: "/dashboard/partner/warehouses/all",
        icon: TruckIcon,
      },
      {
        name: "Incoming Deliveries",
        href: "/dashboard/partner/warehouses/incoming",
        icon: TruckIcon,
      },
      {
        name: "Outgoing Deliveries",
        href: "/dashboard/partner/warehouses/outgoing",
        icon: TruckIcon,
      },
      {
        name: "Geofence Settings",
        href: "/dashboard/partner/warehouses/geofence",
        icon: TruckIcon,
      },
      // { name: 'Warehouse Staff', href: '/dashboard/warehouses/staff', icon: TruckIcon },
    ],
  },
  // {
  //   name: "Financial\u00A0Management",
  //   href: "/dashboard/partner/financial-management",
  //   icon: BanknotesIcon,
  //   subItems: [
  //     {
  //       name: "Invoices",
  //       href: "/dashboard/partner/financial/invoices",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Payments",
  //       href: "/dashboard/partner/financial/incoming",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Payouts",
  //       href: "/dashboard/partner/financial/outgoing",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Financial Reports",
  //       href: "/dashboard/partner/financial/reports",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Payment Methods",
  //       href: "/dashboard/partner/financial/payment-method",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Transaction History",
  //       href: "/dashboard/partner/financial/transaction-history",
  //       icon: BanknotesIcon,
  //     },
  //   ],
  // },
  {
    name: "Tracking & Monitoring",
    href: "/dashboard/partner/tracking-monitoring",
    icon: MapIcon,
    subItems: [
      {
        name: "Live Tracking",
        href: "/dashboard/partner/tracking/tracking",
        icon: MapIcon,
      },
      {
        name: "Tracking History",
        href: "/dashboard/partner/tracking/history",
        icon: MapIcon,
      },
      {
        name: "QR Code Scans",
        href: "/dashboard/partner/tracking/qrcode",
        icon: MapIcon,
      },
      {
        name: "Location History",
        href: "/dashboard/partner/tracking/location-history",
        icon: MapIcon,
      },
      {
        name: "Status Updates",
        href: "/dashboard/partner/tracking/status-updates",
        icon: MapIcon,
      },
    ],
  },
  // {
  //   name: "Notifications&Alerts",
  //   href: "/dashboard/partner/notifications-alerts",
  //   icon: BellAlertIcon,
  //   subItems: [
  //     {
  //       name: "All Notifications",
  //       href: "/dashboard/partner/notifications/all",
  //       icon: BellAlertIcon,
  //     },
  //     {
  //       name: "Unread Notifications",
  //       href: "/dashboard/partner/notifications/unread",
  //       icon: BellAlertIcon,
  //     },
  //     {
  //       name: "Notification Settings",
  //       href: "/dashboard/partner/notifications/settings",
  //       icon: BellAlertIcon,
  //     },
  //     {
  //       name: "Alert Configuration",
  //       href: "/dashboard/partner/notifications/configuration",
  //       icon: BellAlertIcon,
  //     },
  //   ],
  // },
];

const partner_staff: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard/staff/",
    icon: ChartBarIcon,
  },
  {
    name: "Orders",
    href: "/dashboard/staff/order-management",
    icon: InboxStackIcon,
    subItems: [
      {
        name: "Out Going Orders",
        href: "/dashboard/staff/orders/out-going",
        icon: TruckIcon,
      },
      {
        name: "Incoming Orders",
        href: "/dashboard/staff/orders/in-comming",
        icon: TruckIcon,
      },
      {
        name: "Create New",
        href: "/dashboard/staff/orders/new",
        icon: TruckIcon,
      },
      {
        name: "In Progress",
        href: "/dashboard/staff/orders/in-progress",
        icon: TruckIcon,
      },
      {
        name: "Cancelled Order",
        href: "/dashboard/staff/orders/cancelled",
        icon: TruckIcon,
      },
    ],
  },
  {
    name: "Deliveries",
    href: "/dashboard/staff/deliveries-management",
    icon: TruckIcon,
    subItems: [
      {
        name: "All Deliveries",
        href: "/dashboard/staff/deliveries/all",
        icon: TruckIcon,
      },
      {
        name: "Pending Assignments",
        href: "/dashboard/staff/deliveries/pending",
        icon: TruckIcon,
      },
      {
        name: "In Transit",
        href: "/dashboard/staff/deliveries/in-transit",
        icon: TruckIcon,
      },
      {
        name: "Delivery Tracking",
        href: "/dashboard/staff/deliveries/tracking",
        icon: TruckIcon,
      },
      {
        name: "Proof of Delivery",
        href: "/dashboard/staff/deliveries/proof",
        icon: TruckIcon,
      },
    ],
  },
  {
    name: "Notifications&Alerts",
    href: "/dashboard/staff/notifications-alerts",
    icon: BellAlertIcon,
    subItems: [
      {
        name: "All Notifications",
        href: "/dashboard/staff/notifications/all",
        icon: BellAlertIcon,
      },
      {
        name: "Notification Settings",
        href: "/dashboard/staff/notifications/settings",
        icon: BellAlertIcon,
      },
    ],
  },
];

const adminMenus: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard/admin/",
    icon: ChartBarIcon,
  },   {
    name: "Package Type",
    href: "/dashboard/admin/package-type",
    icon: ArchiveBoxIcon,
  },
  {
    name: "Orders",
    href: "/dashboard/admin/order-management",
    icon: InboxStackIcon,
    subItems: [
      {
        name: "All Orders",
        href: "/dashboard/admin/orders/all",
        icon: TruckIcon,
      },
      // {
      //   name: "Create New",
      //   href: "/dashboard/admin/orders/new",
      //   icon: TruckIcon,
      // },
      {
        name: "In Progress",
        href: "/dashboard/admin/orders/in-progress",
        icon: TruckIcon,
      },
      {
        name: "Cancelled Order",
        href: "/dashboard/admin/orders/cancelled",
        icon: TruckIcon,
      },
    ],
  },
  {
    name: "Deliveries",
    href: "/dashboard/admin/deliveries-management",
    icon: TruckIcon,
    subItems: [
      {
        name: "All Deliveries",
        href: "/dashboard/admin/deliveries/all",
        icon: TruckIcon,
      },
      {
        name: "Pending Assignments",
        href: "/dashboard/admin/deliveries/pending",
        icon: TruckIcon,
      },
      {
        name: "In Transit",
        href: "/dashboard/admin/deliveries/in-transit",
        icon: TruckIcon,
      },
      {
        name: "Delivery Tracking",
        href: "/dashboard/admin/deliveries/tracking",
        icon: TruckIcon,
      },
      {
        name: "Proof of Delivery",
        href: "/dashboard/admin/deliveries/proof",
        icon: TruckIcon,
      },
    ],
  },
  {
    name: "Partners",
    href: "/dashboard/admin/partners-management",
    icon: BuildingOfficeIcon,
    subItems: [
      {
        name: "All Partners",
        href: "/dashboard/admin/Partners/all",
        icon: UsersIcon,
      },
      {
        name: "Partner Admins",
        href: "/dashboard/admin/Partners/admin",
        icon: UsersIcon,
      },
      {
        name: "Partner Staff",
        href: "/dashboard/admin/Partners/staff",
        icon: UsersIcon,
      },
      {
        name: "Partner Performance",
        href: "/dashboard/admin/Partners/performance",
        icon: UsersIcon,
      },
      {
        name: "Partner Invoices",
        href: "/dashboard/admin/Partners/Invoices",
        icon: UsersIcon,
      },
      {
        name: "Partner Payments",
        href: "/dashboard/admin/Partners/payments",
        icon: UsersIcon,
      },
    ],
  },
  // {
  //   name: "Carriers",
  //   href: "/dashboard/admin/carrier-management",
  //   icon: TruckIcon,
  //   subItems: [
  //     {
  //       name: "All Carrier",
  //       href: "/dashboard/admin/carriers/all",
  //       icon: UsersIcon,
  //     },
  //     {
  //       name: "Carrier Assignments",
  //       href: "/dashboard/admin/carriers/assignments",
  //       icon: UsersIcon,
  //     },
  //     {
  //       name: "Partner Performance",
  //       href: "/dashboard/admin/carriers/performance",
  //       icon: UsersIcon,
  //     },
  //     {
  //       name: "Vehicle Information",
  //       href: "/dashboard/admin/carriers/vehicle-info",
  //       icon: UsersIcon,
  //     },
  //     {
  //       name: "Partner Payments",
  //       href: "/dashboard/admin/carriers/payments",
  //       icon: UsersIcon,
  //     },
  //   ],
  // },
  // {
  //   name: "Clients",
  //   href: "/dashboard/admin/clients-management",
  //   icon: UsersIcon,
  //   subItems: [
  //     {
  //       name: "All Clients",
  //       href: "/dashboard/admin/clients/all",
  //       icon: UsersIcon,
  //     },
  //     {
  //       name: "Client Orders",
  //       href: "/dashboard/admin/clients/orders",
  //       icon: UsersIcon,
  //     },
  //     {
  //       name: "Client Payments",
  //       href: "/dashboard/admin/clients/payments",
  //       icon: UsersIcon,
  //     },
  //     {
  //       name: "Client Documents",
  //       href: "/dashboard/admin/clients/documents",
  //       icon: UsersIcon,
  //     },
  //   ],
  // },
  // {
  //   name: "Warehouse\u00A0Operations",
  //   href: "/dashboard/admin/warehouse-management",
  //   icon: BuildingStorefrontIcon,
  //   subItems: [
  //     {
  //       name: "All Warehouses",
  //       href: "/dashboard/admin/warehouses/all",
  //       icon: TruckIcon,
  //     },
  //     {
  //       name: "Incoming Orders",
  //       href: "/dashboard/admin/warehouses/incoming",
  //       icon: TruckIcon,
  //     },
  //     {
  //       name: "Outgoing Shipments",
  //       href: "/dashboard/admin/warehouses/outgoing",
  //       icon: TruckIcon,
  //     },
  //     {
  //       name: "Geofence Settings",
  //       href: "/dashboard/admin/warehouses/geofence",
  //       icon: TruckIcon,
  //     },
  //     // { name: 'Warehouse Staff', href: '/dashboard/warehouses/staff', icon: TruckIcon },
  //   ],
  // },
  // {
  //   name: "Financial\u00A0Management",
  //   href: "/dashboard/admin/financial-management",
  //   icon: BanknotesIcon,
  //   subItems: [
  //     {
  //       name: "Invoices",
  //       href: "/dashboard/admin/financial/invoices",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Payments",
  //       href: "/dashboard/admin/financial/incoming",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Payouts",
  //       href: "/dashboard/admin/financial/outgoing",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Financial Reports",
  //       href: "/dashboard/admin/financial/reports",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Payment Methods",
  //       href: "/dashboard/admin/financial/payment-method",
  //       icon: BanknotesIcon,
  //     },
  //     {
  //       name: "Transaction History",
  //       href: "/dashboard/admin/financial/transaction-history",
  //       icon: BanknotesIcon,
  //     },
  //   ],
  // },
  // {
  //   name: "Tracking & Monitoring",
  //   href: "/dashboard/admin/tracking-monitoring",
  //   icon: MapIcon,
  //   subItems: [
  //     {
  //       name: "Live Tracking",
  //       href: "/dashboard/admin/tracking/tracking",
  //       icon: MapIcon,
  //     },
  //     {
  //       name: "Tracking History",
  //       href: "/dashboard/admin/tracking/history",
  //       icon: MapIcon,
  //     },
  //     {
  //       name: "QR Code Scans",
  //       href: "/dashboard/admin/tracking/qrcode",
  //       icon: MapIcon,
  //     },
  //     {
  //       name: "Location History",
  //       href: "/dashboard/admin/tracking/location-history",
  //       icon: MapIcon,
  //     },
  //     {
  //       name: "Status Updates",
  //       href: "/dashboard/admin/tracking/status-updates",
  //       icon: MapIcon,
  //     },
  //   ],
  // },
  // {
  //   name: "Notifications&Alerts",
  //   href: "/dashboard/admin/notifications-alerts",
  //   icon: BellAlertIcon,
  //   subItems: [
  //     {
  //       name: "All Notifications",
  //       href: "/dashboard/admin/notifications/all",
  //       icon: BellAlertIcon,
  //     },
  //     {
  //       name: "Unread Notifications",
  //       href: "/dashboard/admin/notifications/unread",
  //       icon: BellAlertIcon,
  //     },
  //     {
  //       name: "Notification Settings",
  //       href: "/dashboard/admin/notifications/settings",
  //       icon: BellAlertIcon,
  //     },
  //     {
  //       name: "Alert Configuration",
  //       href: "/dashboard/admin/notifications/configuration",
  //       icon: BellAlertIcon,
  //     },
  //   ],
  // },
  // {
  //   name: "System\u00A0Administration",
  //   href: "/dashboard/admin/system-administration",
  //   icon: CogIcon,
  //   subItems: [
  //     {
  //       name: "User Management",
  //       href: "/dashboard/admin/system/user-management",
  //       icon: CogIcon,
  //     },
  //     {
  //       name: "Role Management",
  //       href: "/dashboard/admin/system/role-management",
  //       icon: CogIcon,
  //     },
  //     {
  //       name: "Audit Logs",
  //       href: "/dashboard/admin/system/audit-logs",
  //       icon: CogIcon,
  //     },
  //     {
  //       name: "System Settings",
  //       href: "/dashboard/admin/system/settings",
  //       icon: CogIcon,
  //     },
  //     {
  //       name: "Database Backup",
  //       href: "/dashboard/admin/system/database-backup",
  //       icon: CogIcon,
  //     },
  //   ],
  // },
];

