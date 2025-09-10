interface PricingPackage {
  id: string;
  name: string;
  description: string;
  packageTypeId: string;
  originWarehouseId: string;
  destinationWarehouseId: string;
  originWarehouseName?: string;
  destinationWarehouseName?: string;
  pricingMethod: pricingMethods | string;
  basePrice: number | string;
  pricePerKg: number | string;
  pricePerVolume: number | string;
  pricePerItem: number | string;
  minPrice: number | string;
  isActive: boolean;
}


type pricingMethods = "WEIGHT_BASED" | "ITEM_COUNT_BASED" | "VOLUME_BASED";