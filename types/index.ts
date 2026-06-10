export type Branch = {
  id: number;
  name: string;
  slug: string;
  address?: string | null;
  phone?: string | null;
  is_active: boolean;
};

export interface Category {
  id: number;
  name: string;
  icon?: string;
  slug?: string;
};

 
export type MenuItem = {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  description?: string | null;
  price: number;
  selling_price?: number;
  image?: string | null;
  badge?: string | null;
  is_available: boolean;
  is_featured: boolean;
  category?: Category;
};

export type CartItem = {
  menu_item_id: number;
  name: string;
  price: number;
  image?: string | null;
  quantity: number;
};

export type OrderPayload = {
  customer_name: string;
  phone: string;
  address?: string;
  // Update this to match what you actually send from your component
  payment_method: "cod" | "online"; 
  order_type: "delivery" | "takeaway" | "dine_in";
  items: {
    menu_item_id: number;
    quantity: number;
  }[];
};


export type HeroData = {
  id: number;
  badge?: string | null;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  primary_button_text?: string | null;
  secondary_button_text?: string | null;
  image?: string | null;
};

export type PartyQuotationPayload = {
  name: string;
  phone: string;
  email?: string;
  event_type: "office_party" | "birthday_party" | "other";
  guest_count: number;
  event_date: string;
  event_time?: string;
  message?: string;
};


export interface RawMenuItem {
  id: number;
  title: string;
  image: string;
  price: string;
  badge: string;
  desc: string;
  // Use a partial structure here if the category object is nested
  category?: {
    name: string;
  };
}