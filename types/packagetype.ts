interface PackageType {
    id: string;
    name: string;
    description: string;
    isActive: boolean;
    priceRules?:PricingPackage[];
}

