"use client";
import DataTable from "@/components/Datatables/DataTable";
import useModal from "@/hooks/useModal";
import Modal from "@/components/Modal";
import { PlusIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react"; // Import useState
import { ReusableForm } from "@/components/ReusableForm";
import { useApi } from "@/lib/hooks/api-hooks";
import toast from "react-hot-toast";
import { DropdownActions } from "@/components/DropdownActions";
import { myRoutes } from "@/utils/routes";
import AlertService from "@/lib/alert.service";
import { PricingMethodss } from "@/utils/u_status";
import { Alert, AlertColor, AlertVariant } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { AlertCircleIcon } from "lucide-react";
import { useRouter } from "next/navigation";

// id: string;
//   name: string;
//   description: string;
//   PricingPackageId: number;
//   originWarehouseId: number;
//   destinationWarehouseId: number;
//   originWarehouseName?: string;
//   destinationWarehouseName?: string;
//   PricingPackageMethod: string;
//   basePrice: number;
//   pricePerKg: number;
//   pricePerVolume: number;
//   pricePerItem: number;
//   minPrice: number;
export default function PricingPackagePage() {
  const { useApiPost, useApiQuery, useApiPut, queryClient, useApiDelete } =
    useApi();
    const router = useRouter();
  // State to hold the currently selected partner
  const { isOpen, openModal, closeModal } = useModal();
  const [currentPackagePrice, setCurrentPackagePrice] =
    useState<PricingPackage | null>(null);
  const [currentPricingType, setCurrentPricingType] =
    useState<pricingMethods | null>(null);
  // State to hold the name of the customer for the modal title
  const columns = [
    // { header: "ID", accessor: "id", sortable: true },
    { header: "Name", accessor: "name", sortable: true },
    { header: "Description", accessor: "description", sortable: true },
    {
      header: "Pricing Method",
      accessor: "pricingMethod",
      sortable: true,
      render(value: pricingMethods) {
        return (
          <span
            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full`}
          >
            {PricingMethodss?.filter((item) => item.value === value)[0]?.label}
          </span>
        );
      },
    },
    { header: "Base Price", accessor: "basePrice", sortable: true },
    { header: "Price Per Kg", accessor: "pricePerKg", sortable: true },
    { header: "Price Per Volume", accessor: "pricePerVolume", sortable: true },
    { header: "Price Per Item", accessor: "pricePerItem", sortable: true },
    { header: "Min Price", accessor: "minPrice", sortable: true },
    {
      header: "Origin Warehouse",
      accessor: "originWarehouseName",
      sortable: true,
    },
    {
      header: "Destination Warehouse",
      accessor: "destinationWarehouseName",
      sortable: true,
    },
    {
      header: "Active",
      accessor: "isActive",
      sortable: true,
      render: (value: boolean) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            value === true
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {value === true ? "active" : "inactive"}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      render: (
        value: number,
        row: PricingPackage // Ensure row type is Order
      ) => (
        <div className="flex space-x-2">
          <DropdownActions
            onEdit={() => {
              setCurrentPackagePrice(row);
              setCurrentPricingType(row?.pricingMethod as pricingMethods);
              openModal();
            }}
          />
        </div>
      ),
    },
  ];

  // get all PricingPackage

  const { data: PricingPackages } = useApiQuery<PricingPackage[]>(
    ["package-types"],
    myRoutes.get.pricingPackage.get_all_pricing_package
  );

  const { mutateAsync: savePricingPackage } = useApiPost(
    ["package-types"],
    myRoutes.post.pricingPackage.create_pricing_package,
    {
      onSuccess(data) {
        queryClient.invalidateQueries({ queryKey: ["package-types"] });
        closeModal();
      },
      onError(err) {
        AlertService.error(
          err?.fullMessage ||
            err?.fullMessage ||
            "there is something went wrong"
        );
      },
    }
  );
  // UPDATE PACKAGE TYPE
  const { mutateAsync: updatePricingPackage } = useApiPut(
    ["package-types"],
    `${myRoutes.put.pricingPackage.update_pricing_package}/${currentPackagePrice?.id}`,
    {
      onSuccess(data) {
        queryClient.invalidateQueries({ queryKey: ["package-types"] });
        closeModal();
      },
      onError(err) {
        AlertService.error(
          err?.fullMessage ||
            err?.fullMessage ||
            "there is something went wrong"
        );
      },
    }
  );
  const handleSubmit = async (value: Omit<PricingPackage, "id">) => {
    console.log(value);

    if (value?.destinationWarehouseId === value?.originWarehouseId) {
      return AlertService.error(
        "Origin and Destination Warehouse cannot be the same"
      );
    }
    try {
      toast.loading("Saving package Pricing ...", { id: "pkType" });
      if (currentPackagePrice) {
        await updatePricingPackage(value);
        toast.success("Package Pricing updated successfully.", {
          id: "pkType",
        });
      } else {
        await savePricingPackage(value);
        toast.success("Package pricing created successfully.", {
          id: "pkType",
        });
      }
    } catch (err) {
      console.log(err);
    } finally {
      toast.dismiss("pkType");
    }
  };
  const { data: PackageTypeList } = useApiQuery<PackageType[]>(
    ["package-type"],
    myRoutes.get.pachageType.all_active_package_types
  );
  // get active warehouse
  const { data: WarehouseList } = useApiQuery<Warehouse[]>(
    ["warehouses"],
    myRoutes.get.warehouse.get_my_own_active_warehouses
  );
  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                Pricing Package
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              {(WarehouseList as Warehouse[])?.length > 0 ? (
                <button
                type="button"
                className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                onClick={() => {
                  // Open the modal for adding a new partner
                  openModal();
                  setCurrentPackagePrice(null);
                  setCurrentPricingType(null);
                }}
              >
                <PlusIcon className="w-5" /> New&nbsp;Package&nbsp;Pricing
              </button>
              ): ''}
              
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        {
          (WarehouseList as Warehouse[])?.length > 0 ? (
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          <DataTable
            data={PricingPackages ?? []}
            columns={columns}
            pageSize={10}
            searchable
            pagination
            exportable={false}
          />

          {/* modal for adding a new partner */}
          {isOpen && (
            <Modal
              isOpen={isOpen}
              onClose={closeModal}
              title={
                currentPackagePrice
                  ? "Update Package type"
                  : "Add New Package type"
              }
              size="xxl"
              showCloseButton={true}
              closeOnOutsideClick={true}
            >
              <ReusableForm<Omit<PricingPackage, "id">>
                size="xxl"
                fields={[
                  {
                    name: "name",
                    type: "text",
                    label: "Pricing Name",
                    required: true,
                    explanation:
                      "Name of pricing Eg: Pricing between warehouse 1 to warehouse 2",
                  },
                  {
                    name: "description",
                    type: "text",
                    label: "Description",
                    explanation: "Description of pricing is not mandatory",
                  },
                  {
                    name: "packageTypeId",
                    type: "select",
                    label: "Package Type",
                    options: PackageTypeList?.map((item) => ({
                      label: item.name,
                      value: item.id,
                    })),
                    required: true,
                    explanation:
                      "Select the type of package for pricing that will help to calculate the price",
                  },
                  {
                    name: "originWarehouseId",
                    type: "select",
                    label: "Origin Warehouse",
                    options: WarehouseList?.map((item) => ({
                      label: item.name,
                      value: String(item.id),
                    })),
                    required: true,
                    explanation:
                      "Select the warehouse origin for pricing, it means that the pricing will be applied to this warehouse",
                  },
                  {
                    name: "destinationWarehouseId",
                    type: "select",
                    label: "Destination Warehouse",
                    options: WarehouseList?.map((item) => ({
                      label: item.name,
                      value: String(item.id),
                    })),
                    required: true,
                    explanation:
                      "Select the warehouse destination for pricing, it means that the pricing will be applied to this warehouse",
                  },
                  {
                    name: "pricingMethod",
                    type: "select",
                    label: "Pricing Package Method",
                    options: PricingMethodss?.map((item) => ({
                      label: item.label,
                      value: item.value,
                    })),
                    required: true,
                    explanation:
                      "Select the pricing method for pricing, this method will help to calculate the price",
                    onChange(value) {
                      setCurrentPricingType(value);
                    },
                  },
                  {
                    name: "basePrice",
                    type: "number",
                    label: "Base Price",
                    required: true,
                    explanation:
                      "Base price for pricing, this price will be set to every page when it have no other price like volume or kg",
                      min: 1
                  },

                  // Conditionally render fields
                  ...(currentPricingType === "WEIGHT_BASED"
                    ? [
                        {
                          name: "pricePerKg",
                          type: "number" as const,
                          label: "Price Per Kg",
                          explanation:
                            "Price per kg for pricing, this means that will be added to the base price when the weight of the package is more than 1 kg",
                          required: true,
                          min: 1,
                        },
                      ]
                    : []),

                  ...(currentPricingType === "VOLUME_BASED"
                    ? [
                        {
                          name: "pricePerKg",
                          type: "number" as const,
                          label: "Price Per Kg",
                          explanation:
                            "Price per kg for pricing, this means that will be added to the base price when the weight of the package is more than 1 kg",
                          required: true,
                        },
                        {
                          name: "pricePerVolume",
                          type: "number" as const,
                          label: "Price Per Volume",
                          explanation:
                            "Price per volume for pricing, this means that will be added to the base price when the volume of the package is more than 1",
                          required: true,
                          min: 1,
                        },
                      ]
                    : []),

                  ...(currentPricingType === "ITEM_COUNT_BASED"
                    ? [
                        {
                          name: "pricePerItem",
                          type: "number" as const,
                          label: "Price Per Item",
                          explanation:
                            "Price per item for pricing, this means that will be added to the base price when the item count is more than 1",
                          required: true,
                          min: 1
                        },
                      ]
                    : []),

                  {
                    name: "minPrice",
                    type: "number",
                    label: "Min Price",
                    explanation:
                      "Min price for pricing, this means that the price will be set to this value if the price is less than this value",
                      colSpan: (currentPricingType === null) ? 1 : currentPricingType === "ITEM_COUNT_BASED" ? 2: currentPricingType === "VOLUME_BASED"? 1 : currentPricingType === "WEIGHT_BASED" ? 2: 1,
                      min: 1
                  },
                  {
                    label: "Is Active",
                    name: "isActive",
                    type: "checkbox",
                    required: false,
                  },
                ]}
                onSubmit={handleSubmit}
                initialValues={{
                  name: currentPackagePrice?.name || "",
                  description: currentPackagePrice?.description || "",
                  packageTypeId: currentPackagePrice?.packageTypeId || "",
                  originWarehouseId: currentPackagePrice?.originWarehouseId || "",
                  destinationWarehouseId: currentPackagePrice?.destinationWarehouseId || "",
                  pricingMethod: (currentPackagePrice?.pricingMethod as pricingMethods) || "",
                  basePrice: currentPackagePrice?.basePrice ?? 1,
                  pricePerKg: currentPackagePrice?.pricePerKg ?? "",
                  minPrice: currentPackagePrice?.minPrice ?? 1,
                  pricePerVolume: currentPackagePrice?.pricePerVolume ?? "",
                  pricePerItem: currentPackagePrice?.pricePerItem ?? "",
                  isActive: typeof currentPackagePrice?.isActive === "boolean" ? currentPackagePrice.isActive : true,
                }}
                submitButtonText={
                  currentPackagePrice ? "Update Pricing" : "Add Package Pricing"
                }
              />
            </Modal>
          )}
        </div>
 ) : (
            <div className="m-auto text-center">
              <Alert
                color={AlertColor.Destructive}
                variant={AlertVariant.Filled}
                icon={<AlertCircleIcon />}
                alertTitle="No warehouses found"
                className="gap-2 block m-auto"
              >
                {/* Optional: You can add children here if needed */}
              </Alert>
              <Button
                onClick={() => router.push("/dashboard/partner/warehouses/all")}
                size={"default"}
                type="button"
                variant={"outline"}
                className="mt-5 cursor-pointer"
              >
                Create Warehouse First
              </Button>
            </div>
          )}
      </div>
    </main>
  );
}
