"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import {
  PlusIcon,
  CheckIcon,
  XMarkIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";
import React, { useState, useEffect } from "react";
import Select from "react-select";
import { useApi } from "@/lib/hooks/api-hooks";
import { myRoutes } from "@/utils/routes";
import { deliveryTypes } from "@/utils/u_status";
import toast from "react-hot-toast";
import AlertService from "@/lib/alert.service";
import { useAuth } from "@/context/AuthContext";

export default function OrderPage() {
  const { user } = useAuth();
  const { isOpen, openModal, closeModal } = useModal();
  const [currentOrderItems, setCurrentOrderItems] = useState<OrderItem[]>([]);
  const [currentCustomerName, setCurrentCustomerName] = useState<string>("");
  const { useApiPost, useApiQuery, queryClient, api } = useApi();
  // Assignment state
  const [selectedWarehouse, setSelectedWarehouse] = useState<string | null>(
    null
  );
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  // const [availableVehicles, setAvailableVehicles] = useState(vehicles);
  const [selectedDeliveries, setSelectedDeliveries] = useState<string[]>([]);
  const [assignedDeriveries, setAssignedDeriveries] = useState<number>(0);
  const [isAssigning, setIsAssigning] = useState(false);
  const [selectedDrivers, setSelectedDrivers] = useState<Driver[]>([]);

  const [selectedDriver, setSelectedDriver] = useState<string | null>(null);
  const { data: orders } = useApiQuery<Order[]>(
    ["pending-orders"],
    myRoutes.get.orders.get_my_pending_orders
  );
  const [filteredDeliveries, setFilteredDeliveries] = useState<Order[]>(
    orders ?? []
  );
  // get warehouses
  const { data: warehous } = useApiQuery<Warehouse[]>(
    ["warehouses"],
    myRoutes.get.warehouse.get_my_own_warehouses
  );
  const warehouses = warehous?.filter((warehou) => warehou.id.toString() !== user?.warehouseId)?.map((ware) => {
    return {
      id: ware.id,
      name: ware.name,
      address: ware.address,
    };
  });

  const { data: vehicledrivers } = useApiQuery<Vehicle[]>(
    ["vehicles"],
    myRoutes.get.vehicle.all_vehicle_drivers
  );

  // Filter vehicles and calculate stats based on selected warehouse
  useEffect(() => {
    if (selectedWarehouse && selectedWarehouse !== null) {
      const filtered = orders?.filter(
        (d) => d.destinationWarehouseId === selectedWarehouse
      );
      setFilteredDeliveries(filtered ?? []);
    } else {
      setFilteredDeliveries(orders ?? []);
    }
  }, [selectedWarehouse, orders]); // <-- add orders here

  const columns = [
    // { header: "ID", accessor: "id", sortable: true },
    // { header: "Order ID", accessor: 'qrCode', sortable: true},
    // { header: "Delivery Number", accessor: 'orderNumber', sortable: true},
    { header: "Customer", accessor: "customerName", sortable: true },
    { header: "Recipient", accessor: "recipientName", sortable: true },
    { header: "Origin", accessor: "originWarehouseName", sortable: true },
    {
      header: "Destination",
      accessor: "destinationWarehouseName",
      sortable: true,
    },
    {
      header: "Delivery Type",
      accessor: "deliveryType",
      sortable: true,
      render: (value: string) =>
        deliveryTypes?.filter((type) => type.value === value)[0]?.label,
    },
    {
      header: "Status",
      accessor: "status",
      sortable: true,
      render: (value: string) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            value === "ASSIGNED"
              ? "bg-green-100 text-green-800"
              : "bg-yellow-100 text-yellow-800"
          }`}
        >
          {value}
        </span>
      ),
    },
    {
      header: "Select",
      accessor: "select",
      render: (value: number, row: Delivery) => (
        <input
          type="checkbox"
          checked={selectedDeliveries.includes(row.id.toString())}
          onChange={(e) =>
            handleSelectDelivery(row.id.toString(), e.target.checked)
          }
          className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
        />
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      render: (value: number, row: Order) => (
        <div className="flex space-x-2">
          <button
            className="text-blue-600 hover:text-blue-900 cursor-pointer"
            onClick={() => handleOpenModal(row)}
          >
            Items
          </button>
        </div>
      ),
    },
  ];

  const handleOpenModal = (order: Order) => {
    setCurrentOrderItems(order.orderItems || []);
    setCurrentCustomerName(order.customerName);
    openModal();
  };

  const handleSelectDelivery = (id: string, isSelected: boolean) => {
    setSelectedDeliveries((prev) =>
      isSelected ? [...prev, id] : prev.filter((d) => d !== id)
    );
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedDeliveries(filteredDeliveries.map((d) => d.id.toString()));
    } else {
      setSelectedDeliveries([]);
    }
  };
  const { mutateAsync: saveDeliveriesToDriver } = useApiPost(
    ["deliveries"],
    myRoutes.post.delivery.save_deliveries_to_driver,
    {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["pending-orders"] });
        AlertService.success(
          "The deliveries have been assigned successfully to the driver"
        );
        setSelectedDeliveries([]);
        setSelectedVehicle(null);
        setSelectedDriver(null);
      },
      onError: (error) => {
        toast.error(
          error?.fullMessage || error?.message || "Failed to assign deliveries"
        );
      },
    }
  );

  const handleAssignDeliveries = async () => {
    if (!selectedVehicle || selectedDeliveries.length === 0) return;

    setIsAssigning(true);
    try {
      await saveDeliveriesToDriver({
        driverId: selectedDriver,
        vehicleId: selectedVehicle,
        deliveryIds: selectedDeliveries,
      });
    } catch (error) {
      console.error("Assignment failed", error);
    } finally {
      setIsAssigning(false);
    }
  };

  // handle select drivers

  const handleSelectdrivers = async (vehicleId: string | null) => {
    setSelectedDrivers([]);
    if (vehicleId) {
      // get all drivers from vehicledrivers
      const driver =
        vehicledrivers?.flatMap((v) => (v.id === vehicleId ? v.drivers : [])) ??
        [];
      setSelectedDrivers(driver.filter((d): d is Driver => d !== undefined));
    }
  };

  // get assigned
  useEffect(() => {
    async function gettAss() {
      if (selectedDriver && selectedVehicle) {
        const assigned = await api.get<{ assignedDeliveries: number }>(
          `${myRoutes.get.delivery.get_assigned_to_driver}/${selectedDriver}/${selectedVehicle}`
        );
        setAssignedDeriveries(assigned.assignedDeliveries);
      }
    }
    gettAss();
  }, [selectedDriver, selectedVehicle]);

  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                Waiting For Assignment
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery Stats Dashboard */}
      <div className="mt-4 mx-4 grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                <CheckIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Total Ready
                </dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-gray-900">
                    {orders?.length}
                  </div>
                </dd>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-green-500 rounded-md p-3">
                <CheckIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Pending Assignments
                </dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-gray-900">
                    {selectedDeliveries?.length}
                  </div>
                </dd>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0 bg-yellow-500 rounded-md p-3">
                <CheckIcon className="h-6 w-6 text-white" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Already Assigned
                </dt>
                <dd className="flex items-baseline">
                  <div className="text-2xl font-semibold text-gray-900">
                    {assignedDeriveries}
                  </div>
                </dd>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Assignment Controls */}
      <div className="mt-4 bg-white p-4 shadow rounded-lg mx-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Warehouse Selection */}
          <div>
            <label
              htmlFor="warehouse"
              className="block text-sm font-medium text-gray-700"
            >
              Destination Warehouse
            </label>
            <Select
              name="warehouse"
              id="warehouse"
              value={
                warehouses
                  ?.map((warehouse) => ({
                    value: warehouse.id,
                    label: warehouse.name + "( " + warehouse.address + " )",
                  }))
                  .find(
                    (option) => option.value.toString() === selectedWarehouse
                  ) || null
              }
              onChange={(option) =>
                setSelectedWarehouse(option ? option.value.toString() : null)
              }
              options={warehouses?.map((warehouse) => ({
                value: warehouse.id,
                label: warehouse.name + "( " + warehouse.address + " )",
              }))}
              placeholder="Select warehouse"
              isClearable
              className="mt-1 border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-100 sm:text-sm rounded-md"
            />
          </div>

          {/* Vehicle Selection */}
          <div>
            <label
              htmlFor="vehicle"
              className="block text-sm font-medium text-gray-700"
            >
              Vehicle
            </label>
            <Select
              name="vehicle"
              id="vehicle"
              value={
                vehicledrivers
                  ?.map((vehicle: Vehicle) => ({
                    value: vehicle.id,
                    label: `${vehicle.licensePlate} - (${vehicle.model})`,
                  }))
                  ?.find((option: any) => option.value === selectedVehicle) ||
                null
              }
              onChange={(option) => {
                setSelectedVehicle(option ? option.value : null);
                handleSelectdrivers(option ? option.value : null);
              }}
              options={vehicledrivers?.map((vehicle: Vehicle) => ({
                value: vehicle.id,
                label: `${vehicle.licensePlate} - (${vehicle.model})`,
              }))}
              placeholder="Select vehicle"
              isClearable
              isDisabled={!selectedWarehouse}
              className="mt-1 border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-100 sm:text-sm rounded-md"
            />
          </div>

          <div>
            <label
              htmlFor="driver"
              className="block text-sm font-medium text-gray-700"
            >
              Driver
            </label>
            <Select
              name="driver"
              id="driver"
              value={
                selectedDrivers
                  .map((driver) => ({
                    value: driver.id,
                    label: `${driver.firstName} ${driver.lastName} (${driver.licenseNumber})`,
                  }))
                  .find((option) => option.value === selectedDriver) || null
              }
              onChange={(option) =>
                setSelectedDriver(option ? option.value : null)
              }
              options={selectedDrivers?.map((driver) => ({
                value: driver.id,
                label: `${driver.firstName} ${driver.lastName} (${driver.licenseNumber})`,
              }))}
              placeholder="Select driver"
              isClearable
              isDisabled={!selectedVehicle || !selectedWarehouse}
              className="mt-1 border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-100 sm:text-sm rounded-md"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-end space-x-2">
            <button
              type="button"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              disabled={
                !selectedVehicle ||
                selectedDeliveries.length === 0 ||
                isAssigning ||
                !selectedDriver
              }
              onClick={handleAssignDeliveries}
            >
              {isAssigning ? (
                <>
                  <ArrowPathIcon className="animate-spin -ml-1 mr-2 h-4 w-4" />
                  Assigning...
                </>
              ) : (
                <>
                  <CheckIcon className="-ml-1 mr-2 h-4 w-4" />
                  Assign {selectedDeliveries?.length} Deliveries
                </>
              )}
            </button>
            {selectedDeliveries?.length > 0 && (
              <button
                type="button"
                className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                onClick={() => setSelectedDeliveries([])}
              >
                <XMarkIcon className="-ml-1 mr-2 h-4 w-4" />
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Deliveries Table */}
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={
                  selectedDeliveries?.length > 0 &&
                  selectedDeliveries?.length === filteredDeliveries.length
                }
                onChange={handleSelectAll}
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mr-2"
              />
              <span className="text-sm text-gray-600">
                {selectedDeliveries?.length} of {filteredDeliveries?.length}{" "}
                deliveries selected
              </span>
            </div>
            {selectedWarehouse && (
              <div className="text-sm text-gray-600">
                Showing deliveries To{" "}
                {
                  warehouses?.find((w) => w.id.toString() === selectedWarehouse)
                    ?.name
                }
              </div>
            )}
          </div>

          <DataTable
            data={filteredDeliveries}
            columns={columns}
            pageSize={10}
            searchable
            pagination
          />

          <Modal
            isOpen={isOpen}
            onClose={closeModal}
            title={`Order Items for ${currentCustomerName}`}
            size="xxl"
            showCloseButton={true}
            closeOnOutsideClick={true}
          >
            <></>
          </Modal>
        </div>
      </div>
    </main>
  );
}
