/**
 * Hand-written Supabase Database types for profiles + organizations.
 * Replace with `supabase gen types typescript` output when CLI is available.
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type OrganizationRole = "owner" | "staff" | "member";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          phone: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      organizations: {
        Row: {
          id: string;
          name: string;
          logo_url: string | null;
          contact_email: string | null;
          phone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          logo_url?: string | null;
          contact_email?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          logo_url?: string | null;
          contact_email?: string | null;
          phone?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      organization_members: {
        Row: {
          id: string;
          organization_id: string;
          user_id: string;
          role: OrganizationRole;
          created_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          user_id: string;
          role: OrganizationRole;
          created_at?: string;
        };
        Update: {
          id?: string;
          organization_id?: string;
          user_id?: string;
          role?: OrganizationRole;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey";
            columns: ["organization_id"];
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "organization_members_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      events: {
        Row: {
          id: string;
          organization_id: string;
          title: string;
          status: "draft" | "published" | "cancelled" | "completed";
          starts_at: string | null;
          ends_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          organization_id: string;
          title: string;
          status?: "draft" | "published" | "cancelled" | "completed";
          starts_at?: string | null;
          ends_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          organization_id?: string;
          title?: string;
          status?: "draft" | "published" | "cancelled" | "completed";
          starts_at?: string | null;
          ends_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "events_organization_id_fkey";
            columns: ["organization_id"];
            referencedRelation: "organizations";
            referencedColumns: ["id"];
          },
        ];
      };
      tickets: {
        Row: {
          id: string;
          event_id: string;
          organization_id: string;
          buyer_email: string | null;
          status: "sold" | "refunded" | "cancelled";
          sold_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          event_id: string;
          organization_id: string;
          buyer_email?: string | null;
          status?: "sold" | "refunded" | "cancelled";
          sold_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          event_id?: string;
          organization_id?: string;
          buyer_email?: string | null;
          status?: "sold" | "refunded" | "cancelled";
          sold_at?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "tickets_event_id_fkey";
            columns: ["event_id"];
            referencedRelation: "events";
            referencedColumns: ["id"];
          },
        ];
      };
      check_ins: {
        Row: {
          id: string;
          ticket_id: string;
          event_id: string;
          organization_id: string;
          checked_in_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          ticket_id: string;
          event_id: string;
          organization_id: string;
          checked_in_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          ticket_id?: string;
          event_id?: string;
          organization_id?: string;
          checked_in_at?: string;
          created_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "check_ins_ticket_id_fkey";
            columns: ["ticket_id"];
            referencedRelation: "tickets";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      organization_role: OrganizationRole;
    };
    CompositeTypes: Record<string, never>;
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type ProfileUpdate = Database["public"]["Tables"]["profiles"]["Update"];
export type Organization = Database["public"]["Tables"]["organizations"]["Row"];
export type OrganizationUpdate =
  Database["public"]["Tables"]["organizations"]["Update"];
export type EventRow = Database["public"]["Tables"]["events"]["Row"];
export type TicketRow = Database["public"]["Tables"]["tickets"]["Row"];
export type CheckInRow = Database["public"]["Tables"]["check_ins"]["Row"];

/** Aggregated profile screen view-model */
export interface ProfilePageData {
  profile: Profile;
  organization: Organization | null;
  organizationRole: OrganizationRole | null;
  isDemo: boolean;
}
