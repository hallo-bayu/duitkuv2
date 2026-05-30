export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; email: string; username: string | null; avatar_url: string | null; daily_budget: number; personality: string; streak_days: number; total_safe_days: number; total_over_days: number; last_active_date: string | null; created_at: string; };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> & { id: string; email: string; };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
      };
      transactions: {
        Row: { id: string; user_id: string; amount: number; category: string; description: string; raw_input: string; date: string; created_at: string; };
        Insert: Omit<Database["public"]["Tables"]["transactions"]["Row"], "id"|"created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["transactions"]["Row"]>;
      };
      daily_summaries: {
        Row: { id: string; user_id: string; date: string; total_spent: number; budget: number; status: string; created_at: string; };
        Insert: Omit<Database["public"]["Tables"]["daily_summaries"]["Row"], "id"|"created_at"> & { id?: string };
        Update: Partial<Database["public"]["Tables"]["daily_summaries"]["Row"]>;
      };
    };
    Views: Record<string, never>; Functions: Record<string, never>; Enums: Record<string, never>;
  };
}
