//const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api`;
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";
const API_URL = `${BASE_URL}/api`;

// Store the token in an Environment Variable, not hardcoded
const AUTH_TOKEN = process.env.NEXT_PUBLIC_CMS_TOKEN_KEY;


import { Category } from "@/types/index";


/* =========================================================
   COMMON FETCH HELPER
========================================================= */
async function apiFetch(
  endpoint: string,
  options?: RequestInit
) {
  if (!API_URL) {
    throw new Error(
      "NEXT_PUBLIC_CMS_URL is missing"
    );
  }

  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      cache: "no-store",

      ...options,

      headers: {
        Accept: "application/json",

        Authorization: `Bearer ${AUTH_TOKEN}`,

        ...(options?.headers || {}),
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `CMS API Error ${response.status}`
    );
  }

  return response.json();
}

// Helper to get token and headers


 

const getAuthHeaders = () => {
  //const token = getToken();
  
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    ...(AUTH_TOKEN ? { Authorization: `Bearer ${AUTH_TOKEN}` } : {}),
  };
};

async function handleResponse(res: Response) {
  const text = await res.text();

  let data = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    console.error("Invalid Laravel response:", text);
    throw new Error("Invalid server response. Laravel returned non-JSON response.");
  }

  if (!res.ok) {
    throw new Error(data?.message || "Something went wrong");
  }

  return data;
}

export async function getHeroes() {
  const res = await fetch(`${API_URL}/hero`, {
    cache: "no-store",
    headers: getAuthHeaders(),
  });

  return handleResponse(res);
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_URL}/categories`, {
    cache: "no-store",
    headers: getAuthHeaders(),
  });
  
  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }
  
  return response.json();
}

export async function getMenu() {
  const res = await fetch(`${API_URL}/menu`, {
    cache: "no-store",
    headers: getAuthHeaders(),
  });

  return handleResponse(res);
}



export async function getBranches() {
  const res = await fetch(`${API_URL}/branches`, {
    cache: "no-store",
   headers: getAuthHeaders(),
  });

  return handleResponse(res);
}

export async function getBranchMenu(branchId: number) {
  const res = await fetch(`${API_URL}/branches/${branchId}/menu`, {
    cache: "no-store",
    headers: getAuthHeaders(),
  });

  return handleResponse(res);
}

export async function getTodayOffer() {
  const res = await fetch(`${API_URL}/offers/today`, {
    cache: "no-store",
    headers: getAuthHeaders(),
  });

  return handleResponse(res);
}

export async function placeOrder(orderData: any) {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(orderData),
  });

  return handleResponse(res);
}

export async function submitQuotation(data: any) {
  const res = await fetch(`${API_URL}/party-quotations`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  return handleResponse(res);
}


export async function submitOrder(payload: any) {
  const headers = getAuthHeaders();
  console.log("Sending Headers:", headers); // Check the console in Inspect > Network

  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: headers,
    body: JSON.stringify(payload),
  });

  return handleResponse(res);
}


export const storageUrl = (path?: string | null) => {
  if (!path) return "/images/placeholder.jpg";
  return `${BASE_URL}/storage/${path}`;
};