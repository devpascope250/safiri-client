"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";
import { ReusableForm } from "@/components/ReusableForm";
import { useApi } from "@/lib/hooks/api-hooks";
import { myRoutes } from "@/utils/routes";
import AlertService from "@/lib/alert.service";
import { paymentMethods } from "@/utils/u_status";
import DataTable from "@/components/Datatables/DataTable";
import { formatDate } from "@/utils/resources";

const systemPaymentSettings: SystemPaymentSettings[] = [
  {
    id: 1,
    settingKey: "GLOBAL_SERVICE_CHARGE",
    settingValue: "1.5",
    description: "Global service charge percentage applied to all transactions",
    isActive: true,
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2023-06-20"),
  },
  {
    id: 2,
    settingKey: "MINIMUM_TRANSACTION_AMOUNT",
    settingValue: "1000",
    description: "Minimum amount allowed for any transaction",
    isActive: true,
    createdAt: new Date("2023-02-10"),
    updatedAt: new Date("2023-07-15"),
  },
  {
    id: 3,
    settingKey: "MAXIMUM_TRANSACTION_AMOUNT",
    settingValue: "1000000",
    description: "Maximum amount allowed for any transaction",
    isActive: true,
    createdAt: new Date("2023-03-05"),
    updatedAt: new Date("2023-08-12"),
  },
  {
    id: 4,
    settingKey: "AUTO_REFUND_ENABLED",
    settingValue: "true",
    description: "Enable automatic refunds for failed transactions",
    isActive: true,
    createdAt: new Date("2023-04-20"),
    updatedAt: new Date("2023-09-25"),
  },
];

interface TransactionLog {
  data: Transaction[];
}

const PaymentSettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    "providers" | "settings" | "transactions"
  >("providers");
  const [selectedProvider, setSelectedProvider] =
    useState<PaymentProvider | null>(null);
  const [showProviderForm, setShowProviderForm] = useState(false);
  const [showSettingsForm, setShowSettingsForm] = useState(false);
  const [editingSetting, setEditingSetting] =
    useState<SystemPaymentSettings | null>(null);

  const { useApiQuery, useApiPost, useApiPut, queryClient } = useApi();

  // Fetch payment providers
  const { data: paymentProviders, isLoading: loadingProviders } = useApiQuery<
    PaymentProvider[]
  >(["payment-providers"], myRoutes.get.admin_payments.get_all_providers);

  // get admin transaction logs
  const { data: adminTransactionLogs, isLoading: loadingAdminLogs } =
    useApiQuery<TransactionLog>(
      ["admin-transaction-logs"],
      myRoutes.get.admin_payments.get_admin_transactions_logs
    );

  // Fetch system settings
  // const { data: systemPaymentSettings, isLoading: loadingSettings } = useApiQuery<SystemPaymentSettings[]>(
  //   ['system-payment-settings'],
  //   myRoutes.get.admin_payments.get_system_settings
  // );

  const { mutateAsync: updateProvider } = useApiPut(
    ["update-payment-provider"],
    myRoutes.put.admin_payments.update_provider + "/" + selectedProvider?.id,
    {
      onSuccess(data) {
        queryClient.invalidateQueries({ queryKey: ["payment-providers"] });
        AlertService.success("Payment provider updated successfully");
        setShowProviderForm(false);
        setSelectedProvider(null);
      },
      onError(err) {
        toast.error(
          err?.fullMessage ||
            err?.message ||
            "There was an error updating payment provider"
        );
      },
    }
  );

  const { mutateAsync: createPaymentProvider } = useApiPost(
    ["create-payment-provider"],
    myRoutes.post.admin_payments.create_provider,
    {
      onSuccess(data) {
        queryClient.invalidateQueries({ queryKey: ["payment-providers"] });
        AlertService.success("Payment provider created successfully");
        setShowProviderForm(false);
      },
      onError(err) {
        toast.error(
          err?.fullMessage ||
            err?.message ||
            "There was an error creating payment provider"
        );
      },
    }
  );

  const { mutateAsync: updateSystemSetting } = useApiPut(
    ["update-system-setting"],
    myRoutes.put.admin_payments.update_system_setting,
    {
      onSuccess(data) {
        queryClient.invalidateQueries({
          queryKey: ["system-payment-settings"],
        });
        AlertService.success("System setting updated successfully");
        setShowSettingsForm(false);
        setEditingSetting(null);
      },
      onError(err) {
        toast.error(
          err?.fullMessage ||
            err?.message ||
            "There was an error updating system setting"
        );
      },
    }
  );

  const handleUpdateProvider = async (values: any) => {
    try {
      toast.loading(
        selectedProvider
          ? "Updating payment provider..."
          : "Creating payment provider...",
        { id: "payment-provider" }
      );
      if (!selectedProvider) {
        await createPaymentProvider(values);
        return;
      }
      await updateProvider({
        id: selectedProvider?.id,
        ...values,
      });
    } catch (err) {
      console.log(err);
    } finally {
      toast.dismiss("payment-provider");
    }
  };

  const handleUpdateSystemSetting = async (values: any) => {
    try {
      toast.loading("Updating system setting...", {
        id: "update-system-setting",
      });
      await updateSystemSetting({
        id: editingSetting?.id,
        ...values,
      });
    } catch (err) {
      console.log(err);
    } finally {
      toast.dismiss("update-system-setting");
    }
  };



  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "bg-green-100 text-green-800";
      case "MAINTENANCE":
        return "bg-yellow-100 text-yellow-800";
      case "DISABLED":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-8 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">
                  Payment System Administration
                </h1>
                <p className="text-blue-100 mt-2">
                  Manage payment providers and system settings
                </p>
              </div>
              <div className="mt-4 md:mt-0 flex space-x-2">
                <div className="bg-blue-700 bg-opacity-50 rounded-lg px-4 py-2">
                  <p className="text-sm font-medium">Active Providers</p>
                  <p className="font-semibold text-xl">
                    {
                      paymentProviders?.filter(
                        (p) => p.systemStatus === "ACTIVE"
                      ).length
                    }
                  </p>
                </div>
                <div className="bg-blue-700 bg-opacity-50 rounded-lg px-4 py-2">
                  <p className="text-sm font-medium">In Maintenance</p>
                  <p className="font-semibold text-xl">
                    {
                      paymentProviders?.filter(
                        (p) => p.systemStatus === "MAINTENANCE"
                      ).length
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab("providers")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "providers"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Payment Providers
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "settings"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                System Settings
              </button>
              <button
                onClick={() => setActiveTab("transactions")}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === "transactions"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                Transaction Logs
              </button>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Payment Providers Tab */}
            {activeTab === "providers" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">
                    Payment Providers
                  </h2>
                  <button
                    onClick={() => {
                      setSelectedProvider(null);
                      setShowProviderForm(true);
                    }}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Add New Provider
                  </button>
                </div>

                {showProviderForm ? (
                  <div className="bg-gray-50 p-6 rounded-lg mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        {selectedProvider
                          ? "Edit Payment Provider"
                          : "Add New Payment Provider"}
                      </h3>
                      <button
                        onClick={() => {
                          setShowProviderForm(false);
                          setSelectedProvider(null);
                        }}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        Cancel
                      </button>
                    </div>

                    <ReusableForm
                      initialValues={
                        selectedProvider || {
                          name: "",
                          logo: "",
                          serviceCharge: 0,
                          providerCharge: 0,
                          paymentApi: "",
                          isActive: true,
                          systemStatus: "ACTIVE",
                          paymentMethod: "CASH",
                        }
                      }
                      fields={[
                        {
                          name: "name",
                          label: "Provider Name",
                          type: "text",
                          required: true,
                          placeholder: "Enter provider name",
                        },
                        {
                          name: "logo",
                          label: "Logo URL",
                          type: "text",
                          required: false,
                          placeholder: "Enter logo URL",
                        },
                        {
                          name: "serviceCharge",
                          label: "Service Charge (%)",
                          type: "number",
                          required: true,
                          step: 0.1,
                          min: 0,
                          max: 100,
                          placeholder: "Enter service charge percentage",
                        },
                        {
                          name: "providerCharge",
                          label: "Provider Charge (%)",
                          type: "number",
                          required: true,
                          step: 0.1,
                          min: 0,
                          max: 100,
                          placeholder: "Enter provider charge percentage",
                        },
                        {
                          name: "paymentMethod",
                          label: "Select Payment Method",
                          type: "select",
                          placeholder: "Select Payment Method",
                          required: true,
                          options: paymentMethods,
                          colSpan: 2,
                        },
                        {
                          name: "paymentApi",
                          label: "Payment API URL",
                          type: "text",
                          required: false,
                          placeholder: "Enter payment API endpoint",
                        },

                        {
                          name: "systemStatus",
                          label: "System Status",
                          type: "select",
                          required: true,
                          options: [
                            { value: "ACTIVE", label: "Active" },
                            { value: "MAINTENANCE", label: "Maintenance" },
                            { value: "DISABLED", label: "Disabled" },
                          ],
                        },
                        {
                          name: "isActive",
                          label: "Active",
                          type: "checkbox",
                          required: false,
                        },
                      ]}
                      onSubmit={handleUpdateProvider}
                      submitButtonText={
                        selectedProvider ? "Update Provider" : "Add Provider"
                      }
                      size="full"
                    />
                  </div>
                ) : null}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {paymentProviders && paymentProviders.length > 0 ? (
                    paymentProviders.map((provider) => (
                      <div
                        key={provider.id}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center">
                            {provider.logo && (
                              <img
                                src={provider.logo}
                                alt={provider.name}
                                className="h-10 w-10 mr-3"
                              />
                            )}
                            <h4 className="font-medium">{provider.name}</h4>
                          </div>
                          <span
                            className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeClass(
                              provider.systemStatus
                            )}`}
                          >
                            {provider.systemStatus.toLowerCase()}
                          </span>
                        </div>

                        <div className="text-sm text-gray-600 space-y-1 mb-3">
                          <p>Service Charge: {provider.serviceCharge}%</p>
                          <p>Provider Charge: {provider.providerCharge}%</p>
                          <p>
                            API:{" "}
                            {provider.paymentApi
                              ? "Configured"
                              : "Not configured"}
                          </p>
                          <p>Active: {provider.isActive ? "Yes" : "No"}</p>
                        </div>

                        <div className="flex justify-between items-center">
                          <p className="text-xs text-gray-500">
                            Updated: {formatDate(provider.updatedAt)}
                          </p>
                          <button
                            onClick={() => {
                              setSelectedProvider(provider);
                              setShowProviderForm(true);
                            }}
                            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full text-center py-8">
                      <div className="text-gray-400 mb-4">
                        <svg
                          className="mx-auto h-12 w-12"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        No payment providers
                      </h3>
                      <p className="text-gray-500">
                        Get started by adding your first payment provider.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* System Settings Tab */}
            {activeTab === "settings" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-gray-800">
                    System Payment Settings
                  </h2>
                  <button
                    onClick={() => {
                      setEditingSetting(null);
                      setShowSettingsForm(true);
                    }}
                    className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                  >
                    Add New Setting
                  </button>
                </div>

                {showSettingsForm ? (
                  <div className="bg-gray-50 p-6 rounded-lg mb-6">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        {editingSetting
                          ? "Edit System Setting"
                          : "Add New System Setting"}
                      </h3>
                      <button
                        onClick={() => {
                          setShowSettingsForm(false);
                          setEditingSetting(null);
                        }}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        Cancel
                      </button>
                    </div>

                    <ReusableForm
                      initialValues={
                        editingSetting || {
                          settingKey: "",
                          settingValue: "",
                          description: "",
                          isActive: true,
                        }
                      }
                      fields={[
                        {
                          name: "settingKey",
                          label: "Setting Key",
                          type: "text",
                          required: true,
                          placeholder:
                            "Enter setting key (e.g., GLOBAL_SERVICE_CHARGE)",
                        },
                        {
                          name: "settingValue",
                          label: "Setting Value",
                          type: "text",
                          required: true,
                          placeholder: "Enter setting value",
                        },
                        {
                          name: "description",
                          label: "Description",
                          type: "textarea",
                          required: false,
                          placeholder: "Enter setting description",
                        },
                        {
                          name: "isActive",
                          label: "Active",
                          type: "checkbox",
                          required: false,
                        },
                      ]}
                      onSubmit={handleUpdateSystemSetting}
                      submitButtonText={
                        editingSetting ? "Update Setting" : "Add Setting"
                      }
                      size="full"
                    />
                  </div>
                ) : null}

                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  {systemPaymentSettings && systemPaymentSettings.length > 0 ? (
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Setting Key
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Value
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Description
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Status
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {systemPaymentSettings.map((setting) => (
                          <tr key={setting.id}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {setting.settingKey}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {setting.settingValue}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              {setting.description || "N/A"}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                  setting.isActive
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                                }`}
                              >
                                {setting.isActive ? "Active" : "Inactive"}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <button
                                onClick={() => {
                                  setEditingSetting(setting);
                                  setShowSettingsForm(true);
                                }}
                                className="text-blue-600 hover:text-blue-900 mr-3"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => {
                                  // Handle delete functionality
                                }}
                                className="text-red-600 hover:text-red-900"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="text-center py-8">
                      <div className="text-gray-400 mb-4">
                        <svg
                          className="mx-auto h-12 w-12"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-lg font-medium text-gray-900 mb-1">
                        No system settings
                      </h3>
                      <p className="text-gray-500">
                        Get started by adding your first system setting.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Transactions Tab */}
            {activeTab === "transactions" && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  Transaction Logs
                </h2>

                {/* <div className="mb-6 flex items-center space-x-4">
                  <div className="flex-1">
                    <select className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="">All Statuses</option>
                    <option value="SUCCESS">Success</option>
                    <option value="PENDING">Pending</option>
                    <option value="FAILED">Failed</option>
                  </select>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                    Filter
                  </button>
                  </div>
                  
                </div> */}

                <DataTable
                exportable={false}
                  compact={true}
                  columns={[
                    {
                      header: "Date",
                      accessor: "createdAt",
                      render: (date) => <span>{formatDate(date)}</span>,
                      sortable: true,
                    },
                    // {
                    //   header: "Transaction ID",
                    //   accessor: "transactionId",
                    // },
                    { header: "User", accessor: "userId" },
                    { header: "Type", accessor: "transactionType" },
                    { header: "Amount", accessor: "amount" },
                    {
                      header: "Status",
                      accessor: "paymentStatus",
                      render: (status) => (
                        <span
                          className={
                            status === "SUCCESS"
                              ? "text-green-600"
                              : status === "PENDING"
                              ? "text-yellow-600"
                              : "text-red-600"
                          }
                        >
                          {status === "SUCCESS"
                            ? "Success"
                            : status === "PENDING"
                            ? "Pending"
                            : "Failed"}
                        </span>
                      ),
                    },
                  ]}
                  data={adminTransactionLogs?.data || []}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSettingsPage;
