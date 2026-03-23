import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

// Types
export interface Profile {
  id: string;
  display_name: string;
  plan: "free" | "pro";
  plan_expires_at: string | null;
  analyses_used_this_month: number;
  chat_messages_today: number;
  last_chat_reset: string;
  last_analysis_reset: string;
  created_at: string;
}

export interface RiotAccount {
  id: string;
  user_id: string;
  game_name: string;
  tag_line: string;
  region: string;
  puuid: string | null;
  is_primary: boolean;
  created_at: string;
}

export interface AnalysisHistory {
  id: string;
  user_id: string;
  match_id: string;
  champion: string;
  role: string | null;
  result: "win" | "loss" | null;
  rating: string | null;
  summary: string | null;
  analysis_data: Record<string, unknown> | null;
  created_at: string;
}

// Plan limits
export const PLAN_LIMITS = {
  free: {
    analysesPerMonth: 3,
    chatMessagesPerDay: 5,
    maxRiotAccounts: 1,
    aiAnalysis: false,
  },
  pro: {
    analysesPerMonth: Infinity,
    chatMessagesPerDay: Infinity,
    maxRiotAccounts: 3,
    aiAnalysis: true,
  },
};
