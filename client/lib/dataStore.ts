import { User, SubscriptionPlan } from "@shared/api";
import { supabase } from "./supabase";

const ADMIN_PHONE = "+201151808631";
const ADMIN_PASSWORD = "Yossef123$";
const WASENDER_API_KEY = "2213fa3baf62f35fa647cc644bf4232603793afa618b2e2287291e3c2010ae0c";

export interface IPTVCredential {
  id: string;
  username: string;
  password: string;
  assignedToUserId?: string;
  createdAt: string;
}

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: "plan-3",
    name: "3-Month Plan",
    months: 3,
    freeMonths: 0,
    price: 15,
    totalMonths: 3,
    description: "Perfect for trying out our service",
  },
  {
    id: "plan-6",
    name: "6-Month Plan + 1 Month Free",
    months: 6,
    freeMonths: 1,
    price: 20,
    totalMonths: 7,
    description: "Best value with 1 free month",
  },
  {
    id: "plan-12",
    name: "12-Month Plan + 3 Months Free",
    months: 12,
    freeMonths: 3,
    price: 30,
    totalMonths: 15,
    description: "Unbeatable value with 3 free months",
  },
  {
    id: "plan-24",
    name: "24-Month Plan + 3 Months Free",
    months: 24,
    freeMonths: 3,
    price: 50,
    totalMonths: 27,
    description: "Maximum savings for 2 years",
  },
];

// Initialize admin user on first load
export async function initializeAdminUser(): Promise<void> {
  try {
    const { data: admin } = await supabase
      .from("profiles")
      .select()
      .eq("phone", ADMIN_PHONE)
      .single();

    if (!admin) {
      await supabase.from("profiles").insert({
        phone: ADMIN_PHONE,
        password: ADMIN_PASSWORD,
        is_admin: true,
      });
    }
  } catch (error) {
    console.error("Error initializing admin user:", error);
  }
}

export async function getAllUsers(): Promise<User[]> {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*");

    if (error) throw error;

    const users: User[] = [];

    for (const profile of data || []) {
      const subscription = await getSubscriptionForUser(profile.id);

      users.push({
        id: profile.id,
        phone: profile.phone,
        password: profile.password,
        isAdmin: profile.is_admin,
        iptvUsername: profile.iptv_username,
        iptvPassword: profile.iptv_password,
        subscription,
      });
    }

    return users;
  } catch (error) {
    console.error("Error fetching users:", error);
    return [];
  }
}

export function getCurrentUser(): User | null {
  try {
    const data = localStorage.getItem("current_user");
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: User | null): void {
  if (user) {
    localStorage.setItem("current_user", JSON.stringify(user));
  } else {
    localStorage.removeItem("current_user");
  }
}

export async function findUserByPhone(phone: string): Promise<User | undefined> {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("phone", phone);

    if (error) {
      console.error("Error finding user:", error);
      return undefined;
    }

    if (!data || data.length === 0) return undefined;

    const profile = data[0];
    return {
      id: profile.id,
      phone: profile.phone,
      password: profile.password,
      isAdmin: profile.is_admin,
      iptvUsername: profile.iptv_username,
      iptvPassword: profile.iptv_password,
    };
  } catch (error) {
    console.error("Error finding user:", error);
    return undefined;
  }
}

export async function registerUser(phone: string, password: string): Promise<User> {
  try {
    const existingUser = await findUserByPhone(phone);
    if (existingUser) {
      throw new Error("User with this phone number already exists");
    }

    if (phone === ADMIN_PHONE) {
      throw new Error("This phone number is reserved");
    }

    const { error } = await supabase
      .from("profiles")
      .insert({
        phone,
        password,
        is_admin: false,
      });

    if (error) throw error;

    // Create a new user object for temporary use until they log in
    const newUser: User = {
      id: `temp_${Date.now()}`,
      phone,
      password,
    };

    setCurrentUser(newUser);
    return newUser;
  } catch (error) {
    throw error;
  }
}

export async function loginUser(phone: string, password: string): Promise<User> {
  try {
    const user = await findUserByPhone(phone);

    if (!user || user.password !== password) {
      throw new Error("Invalid phone number or password");
    }

    const subscription = await getSubscriptionForUser(user.id);

    const fullUser: User = {
      id: user.id,
      phone: user.phone,
      password: user.password,
      isAdmin: user.isAdmin,
      iptvUsername: user.iptvUsername,
      iptvPassword: user.iptvPassword,
      subscription,
    };

    setCurrentUser(fullUser);
    return fullUser;
  } catch (error) {
    throw error;
  }
}

export function logoutUser(): void {
  setCurrentUser(null);
}

export async function sendWhatsAppMessage(
  phoneNumber: string,
  username: string,
  password: string
): Promise<void> {
  try {
    const messageText = `لمعرفة كيفية تشغيل الاشتراك :\nhttps://arabstream.store/setup-guide\n\nتفضل بيانات الحساب الخاص بك 🍿\n\nاليوزر 👈 ${username}\nالباسورد 👈 ${password}\n\nشكراً لاختيارك خدمتنا! 🎬`;

    const response = await fetch("https://wasenderapi.com/api/send-message", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WASENDER_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        to: phoneNumber,
        text: messageText,
      }),
    });

    if (!response.ok) {
      console.error("Failed to send WhatsApp message:", response.statusText);
    }
  } catch (error) {
    console.error("Error sending WhatsApp message:", error);
  }
}

async function getSubscriptionForUser(userId: string): Promise<User["subscription"] | undefined> {
  try {
    const { data, error } = await supabase
      .from("subscriptions")
      .select("*")
      .eq("user_id", userId)
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) {
      console.error("Error fetching subscription:", error);
      return undefined;
    }

    if (!data || data.length === 0) return undefined;

    const sub = data[0];
    return {
      planId: sub.plan_id,
      planName: sub.plan_name,
      price: sub.price,
      months: sub.months,
      purchasedAt: sub.created_at,
    };
  } catch (error) {
    console.error("Error getting subscription:", error);
    return undefined;
  }
}

export async function updateUserSubscription(
  userId: string,
  planId: string
): Promise<User> {
  try {
    const plan = subscriptionPlans.find((p) => p.id === planId);
    if (!plan) {
      throw new Error("Invalid plan ID");
    }

    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + plan.totalMonths);

    const { error: subError } = await supabase
      .from("subscriptions")
      .insert({
        user_id: userId,
        plan_id: plan.id,
        plan_name: plan.name,
        price: plan.price,
        months: plan.months,
        status: "active",
        expires_at: expiresAt.toISOString(),
      });

    if (subError) throw subError;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId);

    if (error) throw error;

    if (!data || data.length === 0) {
      throw new Error("User not found");
    }

    const profile = data[0];
    const subscription = await getSubscriptionForUser(userId);

    const user: User = {
      id: profile.id,
      phone: profile.phone,
      password: profile.password,
      isAdmin: profile.is_admin,
      iptvUsername: profile.iptv_username,
      iptvPassword: profile.iptv_password,
      subscription,
    };

    setCurrentUser(user);
    return user;
  } catch (error) {
    throw error;
  }
}

export async function updateUserIPTVCredentials(
  userId: string,
  iptvUsername: string,
  iptvPassword: string
): Promise<User> {
  try {
    const { error } = await supabase
      .from("profiles")
      .update({
        iptv_username: iptvUsername,
        iptv_password: iptvPassword,
      })
      .eq("id", userId);

    if (error) throw error;

    const { data, error: fetchError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId);

    if (fetchError) throw fetchError;

    if (!data || data.length === 0) {
      throw new Error("User not found");
    }

    const profile = data[0];
    const user: User = {
      id: profile.id,
      phone: profile.phone,
      password: profile.password,
      isAdmin: profile.is_admin,
      iptvUsername: profile.iptv_username,
      iptvPassword: profile.iptv_password,
    };

    const currentUser = getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      setCurrentUser(user);
    }

    return user;
  } catch (error) {
    throw error;
  }
}

export async function getAllCredentials(): Promise<IPTVCredential[]> {
  try {
    const { data, error } = await supabase
      .from("iptv_credentials")
      .select("*");

    if (error) throw error;

    return (
      data?.map((cred: any) => ({
        id: cred.id,
        username: cred.username,
        password: cred.password,
        assignedToUserId: cred.assigned_to_user_id,
        createdAt: cred.created_at,
      })) || []
    );
  } catch (error) {
    console.error("Error fetching credentials:", error);
    return [];
  }
}

export async function getAvailableCredentials(): Promise<IPTVCredential[]> {
  try {
    const { data, error } = await supabase
      .from("iptv_credentials")
      .select("*")
      .eq("is_available", true);

    if (error) throw error;

    return (
      data?.map((cred: any) => ({
        id: cred.id,
        username: cred.username,
        password: cred.password,
        assignedToUserId: cred.assigned_to_user_id,
        createdAt: cred.created_at,
      })) || []
    );
  } catch (error) {
    console.error("Error fetching available credentials:", error);
    return [];
  }
}

export async function getAssignedCredentials(): Promise<IPTVCredential[]> {
  try {
    const { data, error } = await supabase
      .from("iptv_credentials")
      .select("*")
      .eq("is_available", false);

    if (error) throw error;

    return (
      data?.map((cred: any) => ({
        id: cred.id,
        username: cred.username,
        password: cred.password,
        assignedToUserId: cred.assigned_to_user_id,
        createdAt: cred.created_at,
      })) || []
    );
  } catch (error) {
    console.error("Error fetching assigned credentials:", error);
    return [];
  }
}

export async function addCredentialToPool(
  username: string,
  password: string
): Promise<IPTVCredential> {
  try {
    const { data, error } = await supabase
      .from("iptv_credentials")
      .insert({
        username,
        password,
        is_available: true,
      })
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      username: data.username,
      password: data.password,
      createdAt: data.created_at,
    };
  } catch (error) {
    throw error;
  }
}

export async function deleteCredentialFromPool(credentialId: string): Promise<void> {
  try {
    const { error } = await supabase
      .from("iptv_credentials")
      .delete()
      .eq("id", credentialId);

    if (error) throw error;
  } catch (error) {
    throw error;
  }
}

export async function assignCredentialToUser(
  userId: string,
  credentialId: string
): Promise<User> {
  try {
    const { data: credList, error: credError } = await supabase
      .from("iptv_credentials")
      .select("*")
      .eq("id", credentialId);

    if (credError || !credList || credList.length === 0) {
      throw new Error("Credential not found");
    }

    const cred = credList[0];

    if (cred.assigned_to_user_id) {
      throw new Error("Credential already assigned to another user");
    }

    const { error: updateError } = await supabase
      .from("iptv_credentials")
      .update({
        assigned_to_user_id: userId,
        is_available: false,
      })
      .eq("id", credentialId);

    if (updateError) throw updateError;

    const { error: fetchError } = await supabase
      .from("profiles")
      .update({
        iptv_username: cred.username,
        iptv_password: cred.password,
      })
      .eq("id", userId);

    if (fetchError) throw fetchError;

    const { data, error: selectError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId);

    if (selectError || !data || data.length === 0) {
      throw new Error("User not found");
    }

    const profile = data[0];
    const user: User = {
      id: profile.id,
      phone: profile.phone,
      password: profile.password,
      isAdmin: profile.is_admin,
      iptvUsername: profile.iptv_username,
      iptvPassword: profile.iptv_password,
    };

    const currentUser = getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      setCurrentUser(user);
    }

    return user;
  } catch (error) {
    throw error;
  }
}

export async function getRandomAvailableCredential(): Promise<IPTVCredential | null> {
  try {
    const available = await getAvailableCredentials();
    if (available.length === 0) return null;
    return available[Math.floor(Math.random() * available.length)];
  } catch (error) {
    console.error("Error getting random credential:", error);
    return null;
  }
}

export interface TrialCredential {
  id: string;
  phone: string | null;
  username: string;
  password: string;
  used: boolean;
  createdAt: string;
}

export async function addTrialCredential(
  username: string,
  password: string
): Promise<TrialCredential> {
  try {
    const { data, error } = await supabase
      .from("trial_credentials")
      .insert({
        username,
        password,
        used: false,
        phone: null,
      })
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      phone: data.phone,
      username: data.username,
      password: data.password,
      used: data.used,
      createdAt: data.created_at,
    };
  } catch (error) {
    throw error;
  }
}

export async function getAllTrialCredentials(): Promise<TrialCredential[]> {
  try {
    const { data, error } = await supabase
      .from("trial_credentials")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    return (
      data?.map((cred: any) => ({
        id: cred.id,
        phone: cred.phone,
        username: cred.username,
        password: cred.password,
        used: cred.used,
        createdAt: cred.created_at,
      })) || []
    );
  } catch (error) {
    console.error("Error fetching trial credentials:", error);
    return [];
  }
}

export async function getTrialCredentialByPhone(phone: string): Promise<TrialCredential | null> {
  try {
    const { data, error } = await supabase
      .from("trial_credentials")
      .select("*")
      .eq("phone", phone)
      .single();

    if (error && error.code !== "PGRST116") {
      throw error;
    }

    if (!data) return null;

    return {
      id: data.id,
      phone: data.phone,
      username: data.username,
      password: data.password,
      used: data.used,
      createdAt: data.created_at,
    };
  } catch (error) {
    console.error("Error fetching trial credential by phone:", error);
    return null;
  }
}

export async function getAvailableTrialCredential(): Promise<TrialCredential | null> {
  try {
    const { data, error } = await supabase
      .from("trial_credentials")
      .select("*")
      .eq("used", false)
      .limit(1)
      .single();

    if (error && error.code !== "PGRST116") {
      throw error;
    }

    if (!data) return null;

    return {
      id: data.id,
      phone: data.phone,
      username: data.username,
      password: data.password,
      used: data.used,
      createdAt: data.created_at,
    };
  } catch (error) {
    console.error("Error fetching available trial credential:", error);
    return null;
  }
}

export async function assignPhoneToTrialCredential(
  credentialId: string,
  phone: string
): Promise<TrialCredential> {
  try {
    const { data, error } = await supabase
      .from("trial_credentials")
      .update({
        used: true,
        phone,
      })
      .eq("id", credentialId)
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      phone: data.phone,
      username: data.username,
      password: data.password,
      used: data.used,
      createdAt: data.created_at,
    };
  } catch (error) {
    throw error;
  }
}

export async function markTrialAsUsed(
  credentialId: string,
  phone: string
): Promise<TrialCredential> {
  return assignPhoneToTrialCredential(credentialId, phone);
}

export async function deleteTrialCredential(credentialId: string): Promise<void> {
  try {
    const { error } = await supabase
      .from("trial_credentials")
      .delete()
      .eq("id", credentialId);

    if (error) throw error;
  } catch (error) {
    throw error;
  }
}

export async function updateTrialCredential(
  credentialId: string,
  updates: Partial<{ username: string; password: string; used: boolean }>
): Promise<TrialCredential> {
  try {
    const { data, error } = await supabase
      .from("trial_credentials")
      .update(updates)
      .eq("id", credentialId)
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      phone: data.phone,
      username: data.username,
      password: data.password,
      used: data.used,
      createdAt: data.created_at,
    };
  } catch (error) {
    throw error;
  }
}
