"use client";
import { ReusableForm } from "@/components/ReusableForm";
import { ArrowLeftIcon, PlusIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useApi } from "@/lib/hooks/api-hooks";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { myRoutes } from "@/utils/routes";
import { Button } from "@/components/ui/button";
import {
  Alert,
  AlertColor,
  AlertDescription,
  AlertTitle,
  AlertVariant,
} from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";
const deliveryTypes = [
  { value: "WAREHOUSE_PICKUP", label: "Warehouse Pickup" },
  { value: "DOOR_TO_DOOR", label: "Door to Door" },
  { value: "CURBSIDE_PICKUP", label: "Curbside Pickup" },
];

export default function UsersPage() {
  const router = useRouter();
  const { useApiPost, useApiQuery } = useApi();
  const createOrder = useApiPost(["orders"], myRoutes.post.orders.create, {
    onSuccess(data: Order, variables, context) {
      toast.success("Order created successfully!");
      router.push(`/dashboard/partner/orders/${data.id}/items`);
    },
    onError(error) {
      // Handle error, e.g., show an error message
      toast.error(
        error.message ||
          error.fullMessage ||
          "An error occurred while creating the order."
      );
      // Optionally log the error to the console for debugging
      console.error(
        error.message ||
          error.fullMessage ||
          "An error occurred while creating the order."
      );
    },
  });

  // get all warehouses
  const { data: warehouses, isLoading: isLoadingWarehouses } = useApiQuery(
    ["warehouses"],
    myRoutes.get.warehouse.get_my_own_warehouses
  );

  const OriginWarehouse = (Array.isArray(warehouses) ? warehouses : []).map(
    (warehouse) => ({
      value: warehouse.id,
      label: warehouse.name + " (" + warehouse.address + ")",
    })
  );

  const DestinationWarehouse = (
    Array.isArray(warehouses) ? warehouses : []
  ).map((warehouse) => ({
    value: warehouse.id,
    label: warehouse.name + " (" + warehouse.address + ")",
  }));

  const handleCreateOrder = async (values: any) => {
    if (values.originWarehouseId === values.destinationWarehouseId) {
      toast.error(
        "Origin warehouse must be different from destination warehouse"
      );
      return;
    }
    await createOrder.mutateAsync(values);
  };
  return (
    <main className="flex-1 relative pb-8 z-0 overflow-y-auto">
      <div className="bg-white shadow">
        <div className="px-4 sm:px-6 lg:max-w-7xl lg:mx-auto lg:px-8">
          <div className="py-6 md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold leading-7 text-gray-900 sm:leading-9 sm:truncate">
                Create Orders
              </h1>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <Link href="/dashboard/orders/all">
                <button
                  type="button"
                  className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 gap-2 cursor-pointer"
                >
                  <ArrowLeftIcon className="w-5" /> All&nbsp;Orders
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <div className="max-w-7xl mx-auto px-2 sm:px-2 lg:px-3">
          {(warehouses as Warehouse[])?.length > 0 ? (
            <ReusableForm
              fields={[
                {
                  name: "customerName",
                  label: "Customer Name",
                  required: true,
                  colSpan: 1,
                },
                {
                  name: "customerPhone",
                  label: "Customer Phone",
                  required: true,
                  colSpan: 1,
                },
                {
                  name: "customerEmail",
                  label: "Email",
                  type: "email",
                  //   required: true,
                  colSpan: 1,
                },
                {
                  name: "recipientName",
                  label: "Recipient Name",
                  type: "text",
                  //   required: true,
                  colSpan: 1,
                },
                {
                  name: "deliveryType",
                  label: "Delivery Type",
                  type: "select",
                  options: deliveryTypes,
                  colSpan: 1,
                  required: true,
                },
                {
                  name: "originWarehouseId",
                  label: "Origin Warehouse",
                  type: "select",
                  options: OriginWarehouse,
                  colSpan: 1,
                  required: true,
                },
                {
                  name: "destinationWarehouseId",
                  label: "Destination Warehouse",
                  type: "select",
                  options: DestinationWarehouse,
                  colSpan: 1,
                  required: true,
                },
                {
                  name: "destinationAddress",
                  label: "Destination Address",
                  type: "text",

                  colSpan: 2,
                },
              ]}
              initialValues={{
                customerName: "",
                customerPhone: "",
                customerEmail: "",
                recipientName: "",
                deliveryType: "",
                originWarehouseId: "",
                destinationWarehouseId: "",
                destinationAddress: "",
              }}
              onSubmit={handleCreateOrder}
              layout="grid-2"
              gridGap="gap-4"
              size="full"
            />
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
      </div>
    </main>
  );
}
