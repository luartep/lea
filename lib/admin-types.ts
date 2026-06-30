import { ModifierGroup } from "./types";

export interface AdminProduct {
  id: string;
  name: string;
  description: string;
  price: number | null;
  category: string;
  image: string | null;
  is_new: boolean;
  allows_extras: boolean;
  modifier_groups: ModifierGroup[];
  sort_order: number;
  active: boolean;
}

export interface AdminCategory {
  id: string;
  label: string;
  note?: string | null;
  addon?: string | null;
  sort_order: number;
}
