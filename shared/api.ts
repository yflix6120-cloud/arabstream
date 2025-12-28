export interface DemoResponse {
  message: string;
}

export interface User {
  id: string;
  phone: string;
  password: string;
  isAdmin?: boolean;
  iptvUsername?: string;
  iptvPassword?: string;
  subscription?: {
    planId: string;
    planName: string;
    price: number;
    months: number;
    purchasedAt: string;
  };
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  months: number;
  freeMonths: number;
  price: number;
  totalMonths: number;
  description: string;
}

export interface LoginRequest {
  phone: string;
  password: string;
}

export interface RegisterRequest {
  phone: string;
  password: string;
}

export interface PaymentRequest {
  userId: string;
  planId: string;
}

export interface PaymentResponse {
  success: boolean;
  userId: string;
  message: string;
}
