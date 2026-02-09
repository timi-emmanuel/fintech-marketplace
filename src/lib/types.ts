export type UserRole = "CUSTOMER" | "VENDOR" | "ADMIN";

export type OrderStatus =
  | "PAID"
  | "ESCROWED"
  | "RELEASED"
  | "REFUNDED"
  | "PENDING";

export type Product = {
  id: string;
  title: string;
  description: string;
  priceKobo: number;
  currency: "NGN";
  vendorName: string;
  category: string;
  image: string;
  stock: number;
};

export type CartItem = {
  productId: string;
  title: string;
  unitPriceKobo: number;
  qty: number;
  currency: "NGN";
  vendorName: string;
};

type BaseBalance = {
  escrowKobo: number;
  availableKobo: number;
};

export type VendorSnapshot = BaseBalance & {
  pendingPayoutKobo: number;
  revenueTodayKobo: number;
};

export type AdminSnapshot = {
  totalEscrowKobo: number;
  platformRevenueKobo: number;
  pendingPayoutApprovals: number;
  pendingVendorApprovals: number;
};
