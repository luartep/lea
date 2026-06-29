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
}

export interface Category {
  id: string;
  label: string;
  note?: string; // e.g. schedule note for Desayunos
  addon?: string; // e.g. "+ $1.100 agrega leche a tu café"
  products: Product[];
}
