export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      iptv_credentials: {
        Row: {
          assigned_to_user_id: string | null
          created_at: string | null
          id: string
          is_available: boolean | null
          password: string
          updated_at: string | null
          username: string
        }
        Insert: {
          assigned_to_user_id?: string | null
          created_at?: string | null
          id?: string
          is_available?: boolean | null
          password: string
          updated_at?: string | null
          username: string
        }
        Update: {
          assigned_to_user_id?: string | null
          created_at?: string | null
          id?: string
          is_available?: boolean | null
          password?: string
          updated_at?: string | null
          username?: string
        }
      }
      payments: {
        Row: {
          amount: number
          created_at: string | null
          id: string
          payment_method: string | null
          paypal_transaction_id: string | null
          status: string | null
          subscription_id: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string | null
          id?: string
          payment_method?: string | null
          paypal_transaction_id?: string | null
          status?: string | null
          subscription_id?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          id?: string
          payment_method?: string | null
          paypal_transaction_id?: string | null
          status?: string | null
          subscription_id?: string | null
          updated_at?: string | null
          user_id?: string
        }
      }
      profiles: {
        Row: {
          created_at: string | null
          id: string
          iptv_password: string | null
          iptv_username: string | null
          is_admin: boolean | null
          password: string
          phone: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          iptv_password?: string | null
          iptv_username?: string | null
          is_admin?: boolean | null
          password: string
          phone: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          iptv_password?: string | null
          iptv_username?: string | null
          is_admin?: boolean | null
          password?: string
          phone?: string
          updated_at?: string | null
        }
      }
      subscriptions: {
        Row: {
          created_at: string | null
          expires_at: string | null
          id: string
          months: number
          plan_id: string
          plan_name: string
          price: number
          purchased_at: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          months: number
          plan_id: string
          plan_name: string
          price: number
          purchased_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          expires_at?: string | null
          id?: string
          months?: number
          plan_id?: string
          plan_name?: string
          price?: number
          purchased_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
  }
}
