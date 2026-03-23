"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { createClient, type Profile, type RiotAccount, PLAN_LIMITS } from "@/lib/supabase";
import type { User, Session } from "@supabase/supabase-js";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  riotAccounts: RiotAccount[];
  primaryAccount: RiotAccount | null;
  loading: boolean;
  limits: typeof PLAN_LIMITS.free;
  canAnalyze: boolean;
  canChat: boolean;
  signUp: (email: string, password: string, displayName: string) => Promise<{ error: string | null }>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  addRiotAccount: (gameName: string, tagLine: string, region: string) => Promise<{ error: string | null }>;
  removeRiotAccount: (id: string) => Promise<void>;
  setPrimaryAccount: (id: string) => Promise<void>;
  incrementAnalysis: () => Promise<void>;
  incrementChat: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [riotAccounts, setRiotAccounts] = useState<RiotAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const limits = profile ? PLAN_LIMITS[profile.plan] : PLAN_LIMITS.free;
  const primaryAccount = riotAccounts.find((a) => a.is_primary) || riotAccounts[0] || null;

  const canAnalyze =
    !profile ||
    profile.plan === "pro" ||
    profile.analyses_used_this_month < limits.analysesPerMonth;

  const canChat =
    !profile ||
    profile.plan === "pro" ||
    profile.chat_messages_today < limits.chatMessagesPerDay;

  const fetchProfile = useCallback(async (userId: string) => {
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();
    if (data) {
      // Reset counters if needed
      const today = new Date().toISOString().split("T")[0];
      const monthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1)
        .toISOString()
        .split("T")[0];

      if (data.last_chat_reset !== today) {
        await supabase
          .from("profiles")
          .update({ chat_messages_today: 0, last_chat_reset: today })
          .eq("id", userId);
        data.chat_messages_today = 0;
      }
      if (data.last_analysis_reset !== monthStart) {
        await supabase
          .from("profiles")
          .update({ analyses_used_this_month: 0, last_analysis_reset: monthStart })
          .eq("id", userId);
        data.analyses_used_this_month = 0;
      }
      setProfile(data as Profile);
    }
  }, [supabase]);

  const fetchRiotAccounts = useCallback(async (userId: string) => {
    const { data } = await supabase
      .from("riot_accounts")
      .select("*")
      .eq("user_id", userId)
      .order("is_primary", { ascending: false });
    if (data) setRiotAccounts(data as RiotAccount[]);
  }, [supabase]);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          await fetchProfile(session.user.id);
          await fetchRiotAccounts(session.user.id);
        } else {
          setProfile(null);
          setRiotAccounts([]);
        }
        setLoading(false);
      }
    );
    return () => subscription.unsubscribe();
  }, [supabase, fetchProfile, fetchRiotAccounts]);

  const signUp = async (email: string, password: string, displayName: string) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName } },
    });
    return { error: error?.message || null };
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message || null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setProfile(null);
    setRiotAccounts([]);
  };

  const refreshProfile = async () => {
    if (user) await fetchProfile(user.id);
  };

  const addRiotAccount = async (gameName: string, tagLine: string, region: string) => {
    if (!user) return { error: "Não autenticado" };
    if (riotAccounts.length >= limits.maxRiotAccounts) {
      return { error: `Limite de ${limits.maxRiotAccounts} conta(s) atingido. Faça upgrade para Pro!` };
    }
    const { error } = await supabase.from("riot_accounts").insert({
      user_id: user.id,
      game_name: gameName,
      tag_line: tagLine,
      region,
      is_primary: riotAccounts.length === 0,
    });
    if (error) return { error: error.message };
    await fetchRiotAccounts(user.id);
    return { error: null };
  };

  const removeRiotAccount = async (id: string) => {
    if (!user) return;
    await supabase.from("riot_accounts").delete().eq("id", id);
    await fetchRiotAccounts(user.id);
  };

  const setPrimaryAccount = async (id: string) => {
    if (!user) return;
    await supabase.from("riot_accounts").update({ is_primary: false }).eq("user_id", user.id);
    await supabase.from("riot_accounts").update({ is_primary: true }).eq("id", id);
    await fetchRiotAccounts(user.id);
  };

  const incrementAnalysis = async () => {
    if (!user || !profile) return;
    await supabase
      .from("profiles")
      .update({ analyses_used_this_month: profile.analyses_used_this_month + 1 })
      .eq("id", user.id);
    await fetchProfile(user.id);
  };

  const incrementChat = async () => {
    if (!user || !profile) return;
    await supabase
      .from("profiles")
      .update({ chat_messages_today: profile.chat_messages_today + 1 })
      .eq("id", user.id);
    await fetchProfile(user.id);
  };

  return (
    <AuthContext.Provider
      value={{
        user, session, profile, riotAccounts, primaryAccount,
        loading, limits, canAnalyze, canChat,
        signUp, signIn, signOut, refreshProfile,
        addRiotAccount, removeRiotAccount, setPrimaryAccount,
        incrementAnalysis, incrementChat,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
