"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import { ReusableForm } from "@/components/ReusableForm";
import { useApi } from "@/lib/hooks/api-hooks";
import { myRoutes } from "@/utils/routes";
import AlertService from "@/lib/alert.service";
// Types based on your Prisma model
type UserType =
  | "CLIENT"
  | "ADMIN"
  | "WAREHOUSE_STAFF"
  | "DRIVER"
  | "PARTNER_ADMIN";
type Status = "PENDING" | "ACTIVE" | "SUSPENDED" | "REJECTED";
type StaffWarehouseRole = "MANAGER" | "SUPERVISOR" | "OPERATOR" | "SECURITY";

interface User {
  id: string;
  userType: UserType;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  profilePicture?: string;
  isActive: boolean;
  lastLogin?: Date;
  isOnline: boolean;
  deviceId?: string;
  createdAt: Date;
  updatedAt: Date;
  partnerId?: string;
  partner?: Partner,
  warehouseId?: string;
  warehouseRole?: StaffWarehouseRole;
  warehouseAssignedById?: string;
  warehouseAssignedAt?: Date;
}

interface Partner {
  id: string;
  name: string;
  contactEmail?: string;
  contactPhone: string;
  tinNumber?: string;
  logoUrl?: string;
  status: Status;
}

const UserProfilePage: React.FC = () => {
  const [editing, setEditing] = useState(false);
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    language: "en",
  });

  // Form data for profile editing
  const [formData, setFormData] = useState({
    profilePicture: "",
  });

  const { useApiQuery, useApiPost, queryClient } = useApi();
  const { data: user, isLoading: loading } = useApiQuery<User>(['user'],myRoutes.get.user_profile);
  const {mutateAsync: updateProfile } = useApiPost(['change-profile'],myRoutes.post.change_profile, {
    onSuccess(data){
      queryClient.invalidateQueries({queryKey: ['user']});
    },
    onError(err){
      toast.error(err?.fullMessage || err?.message || 'There is An error');
    },
  });

  const {mutateAsync:updateprofile} = useApiPost(['update-profile'],myRoutes.post.update_profile, {
    onSuccess(data){
      queryClient.invalidateQueries({queryKey: ['user']});
      AlertService.success('Profile updated successfully');
      setEditing(false);
    },
    onError(err){
      toast.error(err?.fullMessage || err?.message || 'There is An error');
    }
  }
  );

  const { mutateAsync: changepassword } = useApiPost(['change-password'],myRoutes.post.change_password, {
    onSuccess(data){
      queryClient.invalidateQueries({queryKey: ['user']});
      AlertService.success('Password updated successfully');
      setEditing(false);
    },
    onError(err){
      toast.error(err?.fullMessage || err?.message || 'There is An error');
    }
  }
  );
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "profile" | "settings" | "password"
  >("profile");
  

  const handleProfileUpdate = async (value: any) => {
    try{
      toast.loading('updating profile ...',{id: 'update-profile'});
      await updateprofile(value);
    }catch(err){
      console.log(err);
    }finally{
      toast.dismiss('update-profile');
    }
  };
  const handleSettingsChange = async () => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 300));
      toast.success("Settings updated successfully");
    } catch (error) {
      console.error("Error updating settings:", error);
      toast.error("Failed to update settings");
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      toast.loading('updating profile ...',{id: 'update-profiles'});
      const formData = new FormData();
      formData.append('profilePicture',file);
      await updateProfile(formData);
      const imageUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, profilePicture: imageUrl }));
      toast.success("Profile picture updated",{id: 'update-profile'});
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("Failed to upload profile picture",{id: 'update-profile'});
    }finally{
      toast.dismiss('update-profiles');
    }
  };

  const handlingChangePassword = async (values: any) => {
    try{
      toast.loading('updating password ...',{id: 'update-password'});
      await changepassword(values);
    }catch(err){
      console.log(err);
    }finally{
      toast.dismiss('update-password');
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-600">User not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-8 text-white">
            <div className="flex flex-col md:flex-row items-center">
              <div className="relative mb-4 md:mb-0 md:mr-6">
                <img
                  src={formData.profilePicture || user?.profilePicture || "/placeholder.png"}
                  alt="Profile"
                  className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-md"
                />
                {editing && (
                  <label className="absolute bottom-0 right-0 bg-white rounded-full p-2 shadow-md cursor-pointer">
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleFileUpload}
                    />
                    <svg
                      className="w-5 h-5 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </label>
                )}
              </div>
              <div className="text-center md:text-left">
                <h1 className="text-2xl font-bold">
                  {user.firstName} {user.lastName}
                </h1>
                <p className="text-blue-100">{user.email}</p>
                <div className="flex items-center justify-center md:justify-start mt-2">
                  <span
                    className={`inline-block w-3 h-3 rounded-full mr-2 ${
                      user.isOnline ? "bg-green-400" : "bg-gray-400"
                    }`}
                  ></span>
                  <span className="text-sm text-blue-100">
                    {user.isOnline ? "Online" : "Offline"}
                  </span>
                </div>
              </div>
              <div className="mt-4 md:mt-0 md:ml-auto">
                <div className="bg-blue-700 bg-opacity-50 rounded-lg px-4 py-2">
                  <p className="text-sm font-medium">Account Type</p>
                  <p className="font-semibold capitalize">
                    {user.userType.toLowerCase().replace("_", " ")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab("profile")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "profile"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Profile
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "settings"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Settings
              </button>
              <button
                onClick={() => setActiveTab("password")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "password"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Password
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Profile Tab */}
            {activeTab === "profile" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">
                    Personal Information
                  </h2>
                  {editing ? (
                    <div>
                      <button
                        onClick={() => setEditing(false)}
                        className="mr-2 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      {!editing&&
                      <button
                        onClick={handleProfileUpdate}
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                      >
                        Save Changes
                      </button>}
                    </div>
                  ) : (
                    <button
                      onClick={() => setEditing(true)}
                      className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Edit Profile
                    </button>
                  )}
                </div>

                {editing ? (
                  <ReusableForm<Partial<User>>
                    fields={[
                      {
                        name: "firstName",
                        label: "First Name",
                        type: "text",
                        required: true,
                      },
                      {
                        name: "lastName",
                        label: "Last Name",
                        type: "text",
                        required: true,
                      },
                      // {
                      //   name: "email",
                      //   label: "Email Address",
                      //   type: "email",
                      //   required: true,
                      // },
                      // {
                      //   name: "phone",
                      //   label: "Phone Number",
                      //   type: "text",
                      //   required: true,
                      // },
                    ]}
                    initialValues={{
                      firstName: user.firstName || "",
                      lastName: user.lastName || "",
                      // email: user.email || "",
                      // phone: user.phone || "",
                    }}
                    onSubmit={handleProfileUpdate}
                    size="full"
                    layout="grid-2"
                  />
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                      <div className="sm:col-span-3">
                        <p className="text-sm font-medium text-gray-500">
                          First name
                        </p>
                        <p className="mt-1 text-sm text-gray-900">
                          {user.firstName}
                        </p>
                      </div>

                      <div className="sm:col-span-3">
                        <p className="text-sm font-medium text-gray-500">
                          Last name
                        </p>
                        <p className="mt-1 text-sm text-gray-900">
                          {user.lastName}
                        </p>
                      </div>

                      <div className="sm:col-span-4">
                        <p className="text-sm font-medium text-gray-500">
                          Email address
                        </p>
                        <p className="mt-1 text-sm text-gray-900">
                          {user.email}
                        </p>
                      </div>

                      <div className="sm:col-span-4">
                        <p className="text-sm font-medium text-gray-500">
                          Phone number
                        </p>
                        <p className="mt-1 text-sm text-gray-900">
                          {user.phone}
                        </p>
                      </div>

                      <div className="sm:col-span-4">
                        <p className="text-sm font-medium text-gray-500">
                          Account created
                        </p>
                        <p className="mt-1 text-sm text-gray-900">
                          {new Date(user.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="sm:col-span-4">
                        <p className="text-sm font-medium text-gray-500">
                          Last login
                        </p>
                        <p className="mt-1 text-sm text-gray-900">
                          {user.lastLogin
                            ? new Date(user.lastLogin).toLocaleString()
                            : "Never"}
                        </p>
                      </div>
                    </div>

                    {(user?.partner) && (
                      <div className="border-t border-gray-200 pt-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">
                          Partner Information
                        </h3>
                        <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                          <div className="sm:col-span-3">
                            <p className="text-sm font-medium text-gray-500">
                              Partner name
                            </p>
                            <p className="mt-1 text-sm text-gray-900">
                              {user?.partner?.name}
                            </p>
                          </div>

                          <div className="sm:col-span-3">
                            <p className="text-sm font-medium text-gray-500">
                              Partner status
                            </p>
                            <p className="mt-1 text-sm text-gray-900 capitalize">
                              {user?.partner?.status.toLowerCase()}
                            </p>
                          </div>

                          <div className="sm:col-span-4">
                            <p className="text-sm font-medium text-gray-500">
                              Contact phone
                            </p>
                            <p className="mt-1 text-sm text-gray-900">
                              {user?.partner?.contactPhone}
                            </p>
                          </div>

                          {user?.partner?.contactEmail && (
                            <div className="sm:col-span-4">
                              <p className="text-sm font-medium text-gray-500">
                                Contact email
                              </p>
                              <p className="mt-1 text-sm text-gray-900">
                                {user?.partner.contactEmail}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  Account Settings
                </h2>

                <div className="space-y-8">
                  <div className="bg-white shadow sm:rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                      <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Notifications
                      </h3>
                      <div className="mt-2 max-w-xl text-sm text-gray-500">
                        <p>
                          Manage how you receive notifications from our
                          platform.
                        </p>
                      </div>
                      <div className="mt-5">
                        <div className="flex items-start">
                          <div className="flex items-center h-5">
                            <input
                              id="notifications"
                              name="notifications"
                              type="checkbox"
                              checked={settings.notifications}
                              onChange={(e) =>
                                setSettings({
                                  ...settings,
                                  notifications: e.target.checked,
                                })
                              }
                              className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                            />
                          </div>
                          <div className="ml-3 text-sm">
                            <label
                              htmlFor="notifications"
                              className="font-medium text-gray-700"
                            >
                              Email notifications
                            </label>
                            <p className="text-gray-500">
                              Receive email notifications about your account
                              activity.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white shadow sm:rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                      <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Appearance
                      </h3>
                      <div className="mt-2 max-w-xl text-sm text-gray-500">
                        <p>Customize how the app looks on your device.</p>
                      </div>
                      <div className="mt-5">
                        <div className="flex items-start">
                          <div className="flex items-center h-5">
                            <input
                              id="darkMode"
                              name="darkMode"
                              type="checkbox"
                              checked={settings.darkMode}
                              onChange={(e) =>
                                setSettings({
                                  ...settings,
                                  darkMode: e.target.checked,
                                })
                              }
                              className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                            />
                          </div>
                          <div className="ml-3 text-sm">
                            <label
                              htmlFor="darkMode"
                              className="font-medium text-gray-700"
                            >
                              Dark mode
                            </label>
                            <p className="text-gray-500">
                              Switch between light and dark theme.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white shadow sm:rounded-lg">
                    <div className="px-4 py-5 sm:p-6">
                      <h3 className="text-lg leading-6 font-medium text-gray-900">
                        Language
                      </h3>
                      <div className="mt-2 max-w-xl text-sm text-gray-500">
                        <p>Choose your preferred language.</p>
                      </div>
                      <div className="mt-5">
                        <select
                          id="language"
                          name="language"
                          value={settings.language}
                          onChange={(e) =>
                            setSettings({
                              ...settings,
                              language: e.target.value,
                            })
                          }
                          className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                        >
                          <option value="en">English</option>
                          <option value="fr">French</option>
                          <option value="rw">Kinyarwanda</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleSettingsChange}
                      className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Save Settings
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Password Tab */}
            {activeTab === "password" && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  Change Password
                </h2>
                <ReusableForm
                  initialValues={{
                    currentPassword: "",
                    password: "",
                    confirmPassword: "",
                  }}
                  fields={[
                    {
                      label: "Current Password",
                      name: "currentPassword",
                      type: "password",
                      required: true,
                    },
                    {
                      label: "New Password",
                      name: "password",
                      type: "password",
                      required: true,
                      colSpan: 2,
                    },
                    {
                      label: "Confirm New Password",
                      name: "confirmPassword",
                      type: "password",
                      required: true,
                    },
                  ]}
                  onSubmit={handlingChangePassword}
                  submitButtonText="Change Password"
                  size="full"
                  layout="vertical"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
