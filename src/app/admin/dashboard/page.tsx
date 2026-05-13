"use client";

import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Trash2, LogOut, Calendar, Users, MapPin, CheckCircle, XCircle, Clock, Filter, TrendingUp, TrendingDown, BarChart3 } from "lucide-react";
import { toast } from "sonner";

type DealStatus = "pending" | "booked" | "not_booked";
type FilterType = "all" | DealStatus;

interface Inquiry {
  _id: string;
  name: string;
  phone: string;
  email: string;
  eventType: string;
  guestCount: number;
  eventDate: string;
  eventLocation: string;
  message?: string;
  dealStatus: DealStatus;
  createdAt: string;
}

const STATUS_CONFIG = {
  pending: {
    label: "Pending",
    icon: Clock,
    bgColor: "bg-amber-500/10",
    textColor: "text-amber-600 dark:text-amber-400",
    borderColor: "border-amber-500/30",
    badgeBg: "bg-gradient-to-r from-amber-500/20 to-yellow-500/20",
    dotColor: "bg-amber-500",
  },
  booked: {
    label: "Deal Booked ✅",
    icon: CheckCircle,
    bgColor: "bg-emerald-500/10",
    textColor: "text-emerald-600 dark:text-emerald-400",
    borderColor: "border-emerald-500/30",
    badgeBg: "bg-gradient-to-r from-emerald-500/20 to-green-500/20",
    dotColor: "bg-emerald-500",
  },
  not_booked: {
    label: "Not Booked ❌",
    icon: XCircle,
    bgColor: "bg-red-500/10",
    textColor: "text-red-600 dark:text-red-400",
    borderColor: "border-red-500/30",
    badgeBg: "bg-gradient-to-r from-red-500/20 to-rose-500/20",
    dotColor: "bg-red-500",
  },
};

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterType>("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/admin/login");
    } else if (status === "authenticated") {
      fetchInquiries();
    }
  }, [status, router]);

  const fetchInquiries = async () => {
    try {
      const res = await fetch("/api/admin/inquiries");
      const data = await res.json();
      if (data.success) {
        setInquiries(data.data);
      }
    } catch (error) {
      toast.error("Failed to fetch inquiries");
    } finally {
      setLoading(false);
    }
  };

  const updateDealStatus = async (id: string, dealStatus: DealStatus) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dealStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setInquiries(inquiries.map((inq) =>
          inq._id === id ? { ...inq, dealStatus } : inq
        ));
        const statusLabel = dealStatus === "booked" ? "Deal Booked! ✅" : dealStatus === "not_booked" ? "Marked as Not Booked" : "Reset to Pending";
        toast.success(statusLabel);
      } else {
        toast.error("Failed to update status");
      }
    } catch (error) {
      toast.error("Error updating deal status");
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteInquiry = async (id: string) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;

    try {
      const res = await fetch(`/api/admin/inquiries/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Inquiry deleted successfully");
        setInquiries(inquiries.filter((inq) => inq._id !== id));
      } else {
        toast.error("Failed to delete inquiry");
      }
    } catch (error) {
      toast.error("Error deleting inquiry");
    }
  };

  const filteredInquiries = filter === "all"
    ? inquiries
    : inquiries.filter((inq) => (inq.dealStatus || "pending") === filter);

  const counts = {
    all: inquiries.length,
    pending: inquiries.filter((inq) => (inq.dealStatus || "pending") === "pending").length,
    booked: inquiries.filter((inq) => inq.dealStatus === "booked").length,
    not_booked: inquiries.filter((inq) => inq.dealStatus === "not_booked").length,
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
          <p className="text-muted-foreground font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20">
      {/* Header */}
      <div className="bg-card shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-heading font-bold text-primary">Admin Dashboard</h1>
            <p className="text-sm text-muted-foreground">Manage your catering inquiries & deals</p>
          </div>
          <Button variant="outline" onClick={() => signOut({ callbackUrl: "/admin/login" })} className="flex items-center gap-2">
            <LogOut size={16} /> Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div
            onClick={() => setFilter("all")}
            className={`cursor-pointer bg-card p-5 rounded-2xl border shadow-sm transition-all duration-300 hover:shadow-md ${filter === "all" ? "border-primary ring-2 ring-primary/20" : "border-border"}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="bg-primary/10 p-2.5 rounded-xl">
                <BarChart3 size={20} className="text-primary" />
              </div>
              <span className="text-3xl font-bold text-foreground">{counts.all}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Total Inquiries</p>
          </div>

          <div
            onClick={() => setFilter("pending")}
            className={`cursor-pointer bg-card p-5 rounded-2xl border shadow-sm transition-all duration-300 hover:shadow-md ${filter === "pending" ? "border-amber-500 ring-2 ring-amber-500/20" : "border-border"}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="bg-amber-500/10 p-2.5 rounded-xl">
                <Clock size={20} className="text-amber-500" />
              </div>
              <span className="text-3xl font-bold text-amber-600 dark:text-amber-400">{counts.pending}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Pending</p>
          </div>

          <div
            onClick={() => setFilter("booked")}
            className={`cursor-pointer bg-card p-5 rounded-2xl border shadow-sm transition-all duration-300 hover:shadow-md ${filter === "booked" ? "border-emerald-500 ring-2 ring-emerald-500/20" : "border-border"}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="bg-emerald-500/10 p-2.5 rounded-xl">
                <TrendingUp size={20} className="text-emerald-500" />
              </div>
              <span className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{counts.booked}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Deal Booked</p>
          </div>

          <div
            onClick={() => setFilter("not_booked")}
            className={`cursor-pointer bg-card p-5 rounded-2xl border shadow-sm transition-all duration-300 hover:shadow-md ${filter === "not_booked" ? "border-red-500 ring-2 ring-red-500/20" : "border-border"}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="bg-red-500/10 p-2.5 rounded-xl">
                <TrendingDown size={20} className="text-red-500" />
              </div>
              <span className="text-3xl font-bold text-red-600 dark:text-red-400">{counts.not_booked}</span>
            </div>
            <p className="text-sm font-medium text-muted-foreground">Not Booked</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <Filter size={16} className="text-muted-foreground shrink-0" />
          <span className="text-sm font-medium text-muted-foreground shrink-0 mr-2">Filter:</span>
          {(["all", "pending", "booked", "not_booked"] as FilterType[]).map((f) => {
            const isActive = filter === f;
            const label = f === "all" ? "All" : f === "pending" ? "⏳ Pending" : f === "booked" ? "✅ Booked" : "❌ Not Booked";
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  isActive
                    ? f === "booked"
                      ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25"
                      : f === "not_booked"
                        ? "bg-red-500 text-white shadow-lg shadow-red-500/25"
                        : f === "pending"
                          ? "bg-amber-500 text-white shadow-lg shadow-amber-500/25"
                          : "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {label} ({counts[f]})
              </button>
            );
          })}
        </div>

        {/* Inquiry Title */}
        <h2 className="text-xl font-bold mb-6">
          {filter === "all" ? "All Inquiries" : filter === "pending" ? "⏳ Pending Inquiries" : filter === "booked" ? "✅ Booked Deals" : "❌ Not Booked Inquiries"}
          {" "}({filteredInquiries.length})
        </h2>

        {/* Inquiry Cards */}
        {filteredInquiries.length === 0 ? (
          <div className="bg-card p-10 text-center rounded-2xl border border-border">
            <p className="text-muted-foreground">No inquiries found for this filter.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredInquiries.map((inq) => {
              const currentStatus = inq.dealStatus || "pending";
              const config = STATUS_CONFIG[currentStatus];
              const StatusIcon = config.icon;
              const isUpdating = updatingId === inq._id;

              return (
                <div
                  key={inq._id}
                  className={`bg-card p-6 rounded-2xl border shadow-sm flex flex-col gap-5 relative transition-all duration-300 ${config.borderColor}`}
                >
                  {/* Status Badge - Top Right */}
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${config.badgeBg} ${config.textColor} border ${config.borderColor}`}>
                      <span className={`w-2 h-2 rounded-full ${config.dotColor} animate-pulse`}></span>
                      {config.label}
                    </div>
                  </div>

                  {/* Customer Info + Event Details */}
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="md:w-1/3 border-b md:border-b-0 md:border-r border-border pb-4 md:pb-0 pr-4">
                      <h3 className="font-bold text-lg">{inq.name}</h3>
                      <div className="text-sm text-muted-foreground mt-2 space-y-1">
                        <p><span className="font-medium">Phone:</span> {inq.phone}</p>
                        <p><span className="font-medium">Email:</span> {inq.email}</p>
                        <p className="text-xs mt-4">Received: {new Date(inq.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
                      </div>
                    </div>

                    <div className="md:w-2/3 flex flex-col gap-4">
                      <div className="flex flex-wrap gap-3">
                        <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                          {inq.eventType}
                        </div>
                        <div className="bg-muted px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                          <Users size={14} /> {inq.guestCount} Guests
                        </div>
                        <div className="bg-muted px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                          <Calendar size={14} /> {new Date(inq.eventDate).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}
                        </div>
                        <div className="bg-muted px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                          <MapPin size={14} /> {inq.eventLocation}
                        </div>
                      </div>

                      {inq.message && (
                        <div className="bg-muted/50 p-4 rounded-lg mt-2">
                          <p className="text-sm italic">&quot;{inq.message}&quot;</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-border">
                    <span className="text-xs font-medium text-muted-foreground mr-1">Mark as:</span>

                    <button
                      onClick={() => updateDealStatus(inq._id, "booked")}
                      disabled={isUpdating || currentStatus === "booked"}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                        currentStatus === "booked"
                          ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/25 cursor-default"
                          : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white hover:shadow-lg hover:shadow-emerald-500/25 border border-emerald-500/30"
                      } disabled:opacity-50`}
                    >
                      <CheckCircle size={16} />
                      {currentStatus === "booked" ? "Deal Booked ✅" : "Deal Booked"}
                    </button>

                    <button
                      onClick={() => updateDealStatus(inq._id, "not_booked")}
                      disabled={isUpdating || currentStatus === "not_booked"}
                      className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                        currentStatus === "not_booked"
                          ? "bg-red-500 text-white shadow-lg shadow-red-500/25 cursor-default"
                          : "bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white hover:shadow-lg hover:shadow-red-500/25 border border-red-500/30"
                      } disabled:opacity-50`}
                    >
                      <XCircle size={16} />
                      {currentStatus === "not_booked" ? "Not Booked ❌" : "Not Booked"}
                    </button>

                    {currentStatus !== "pending" && (
                      <button
                        onClick={() => updateDealStatus(inq._id, "pending")}
                        disabled={isUpdating}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500 hover:text-white hover:shadow-lg hover:shadow-amber-500/25 border border-amber-500/30 transition-all duration-300 disabled:opacity-50"
                      >
                        <Clock size={16} />
                        Reset to Pending
                      </button>
                    )}

                    {/* Delete Button - pushed to right */}
                    <button
                      onClick={() => deleteInquiry(inq._id)}
                      className="ml-auto flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-red-500 hover:text-white hover:bg-red-500 bg-red-50 dark:bg-red-500/10 hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
