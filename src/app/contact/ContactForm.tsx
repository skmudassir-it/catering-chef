"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  service: z.string().min(1, "Select a service"),
  guests: z.string().optional(),
  message: z.string().min(10, "Tell us a bit more (min 10 characters)"),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<FormValues>({ resolver: zodResolver(formSchema), defaultValues: { service: "" } });

  const onSubmit = async (data: FormValues) => {
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) setStatus("sent");
      else setStatus("error");
    } catch { setStatus("error"); }
  };

  if (status === "sent") {
    return (
      <Card className="glass-card">
        <CardContent className="pt-6 text-center">
          <div className="text-4xl mb-3">🎉</div>
          <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
          <p className="text-muted-foreground">We&apos;ll get back to you within 24 hours with a custom proposal.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card">
      <CardHeader><CardTitle>Request a Quote</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Input placeholder="Your Name" {...register("name")} />
            {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <Input type="email" placeholder="Email Address" {...register("email")} />
            {errors.email && <p className="text-destructive text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <Input type="tel" placeholder="Phone (optional)" {...register("phone")} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Select value={watch("service")} onValueChange={(v: string | null) => setValue("service", v || "")}>
                <SelectTrigger><SelectValue placeholder="Service" /></SelectTrigger>
                <SelectContent>
                  {["Private Dining","Weekly Meal Prep","Event Catering","Personal Chef","Holiday Feasts","Cooking Classes"].map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.service && <p className="text-destructive text-xs mt-1">{errors.service.message}</p>}
            </div>
            <div>
              <Input placeholder="Guests (optional)" {...register("guests")} />
            </div>
          </div>
          <div>
            <Textarea placeholder="Tell us about your event, dietary needs, and vision..." rows={4} {...register("message")} />
            {errors.message && <p className="text-destructive text-xs mt-1">{errors.message.message}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send Request"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
