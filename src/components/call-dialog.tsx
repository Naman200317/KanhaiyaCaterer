"use client";

import { Phone, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const phoneNumbers = [
  { label: "Owner", number: "+91 99816 36161", value: "+919981636161" },
  { label: "Owner", number: "+91 99938 88315", value: "+919993888315" },
  { label: "Owner", number: "+91 91798 98819", value: "+919179898819" },
];

interface CallDialogProps {
  className?: string;
  variant?: "default" | "outline" | "ghost" | "secondary";
  size?: "default" | "sm" | "lg" | "icon";
}

export function CallDialog({ className, variant = "default", size = "default" }: CallDialogProps) {
  return (
    <Dialog>
      <DialogTrigger render={
        <Button className={className} variant={variant} size={size}>
          <Phone size={16} />
          Call Now
        </Button>
      } />
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-heading text-primary text-center">Contact Us</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <p className="text-center text-muted-foreground mb-2">
            Contact the Owner directly
          </p>
          {phoneNumbers.map((phone) => (
            <a
              key={phone.value}
              href={`tel:${phone.value}`}
              className="flex items-center justify-between p-4 rounded-xl border-2 border-primary/10 hover:border-primary hover:bg-primary/5 transition-all group"
            >
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">{phone.label}</span>
                <span className="text-lg font-medium">{phone.number}</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                <Phone size={20} />
              </div>
            </a>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
