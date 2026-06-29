export interface ProductOption {
  name: string;
  price: number;
}

export interface ModifierGroup {
  label: string;
  options: ProductOption[];
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number | null; // null = "consultar" / variable
  priceLabel?: string; // override display, e.g. "Desde $5.100"
  badge?: "NEW";
  modifierGroups?: ModifierGroup[];
  image?: string | null; // data URL (base64) or external URL
  category?: string; // category id — present when product comes flat from the API/DB
  active?: boolean; // visible on the public menu; defaults to true when absent (hardcoded fallback)
  sortOrder?: number;
}

export interface Category {
  id: string;
  label: string;
  note?: string; // e.g. schedule note for Desayunos
  addon?: string; // e.g. "+ $1.100 agrega leche a tu café"
  products: Product[];
}
