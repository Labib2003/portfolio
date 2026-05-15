"use client";

import type React from "react";

import { useState } from "react";
import { Send, Terminal, Share2, Shield, MapPin, ArrowUpRight } from "lucide-react";
import Reveal from "@/src/components/Reveal";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="max-w-7xl mx-auto px-gutter py-xl">
      <Reveal>
        <section className="pb-xl border-b border-outline-variant mb-xl">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-sm font-label-md text-label-md text-tertiary uppercase">
              <span>PATH: /ROOT/COMMUNICATION/CONNECT</span>
              <span className="w-2 h-4 bg-tertiary animate-[blink_1s_step-end_infinite]" />
            </div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface uppercase mt-sm tracking-tight">
              Establish Connection
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl line-clamp-2">
              Get in touch through encrypted channels. Leave a message, connect on social platforms,
              or schedule a direct communication session.
            </p>
          </div>
        </section>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg w-full">
        <Reveal delay={0.1} className="md:col-span-8 h-full">
          <div className="h-full bg-surface-container border border-outline-variant p-lg rounded-lg">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant pb-sm">
              <Terminal className="w-5 h-5 text-secondary" />
              <h2 className="font-headline-md text-headline-md text-primary">POST /api/message</h2>
            </div>
            <form className="space-y-lg" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <div className="space-y-xs">
                  <label className="font-label-md text-label-md text-secondary uppercase tracking-widest">
                    SENDER_IDENTITY
                  </label>
                  <input
                    className="w-full bg-background border border-outline-variant focus:border-primary text-on-surface font-code-sm text-code-sm px-md py-sm rounded-lg outline-none transition-all focus:ring-1 focus:ring-primary/20"
                    placeholder="e.g. 'John Doe'"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="space-y-xs">
                  <label className="font-label-md text-label-md text-secondary uppercase tracking-widest">
                    RETURN_PROTOCOL
                  </label>
                  <input
                    className="w-full bg-background border border-outline-variant focus:border-primary text-on-surface font-code-sm text-code-sm px-md py-sm rounded-lg outline-none transition-all focus:ring-1 focus:ring-primary/20"
                    placeholder="user@domain.com"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-secondary uppercase tracking-widest">
                  PAYLOAD_CONTENT
                </label>
                <textarea
                  className="w-full bg-background border border-outline-variant focus:border-primary text-on-surface font-code-sm text-code-sm px-md py-sm rounded-lg outline-none transition-all focus:ring-1 focus:ring-primary/20 resize-none"
                  placeholder="Type your message here..."
                  rows={6}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <div className="flex items-center justify-between pt-sm">
                <div className="flex items-center gap-sm text-on-surface-variant font-code-sm text-code-sm">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  STATUS: READY_TO_SEND
                </div>
                <button
                  type="submit"
                  className="bg-primary-container text-on-primary-container px-xl py-sm font-label-md text-body-lg font-bold rounded-lg hover:opacity-90 active:opacity-80 transition-all flex items-center gap-sm group cursor-pointer"
                >
                  <span>EXECUTE SEND</span>
                  <Send className="w-[18px] h-[18px] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </Reveal>

        <div className="md:col-span-4 space-y-lg h-full">
          <Reveal delay={0.15}>
            <div className="bg-surface-container border border-outline-variant p-lg rounded-lg">
              <h3 className="font-label-md text-label-md text-secondary mb-md border-b border-outline-variant pb-xs">
                EXPORT_SOCIALS
              </h3>
              <div className="space-y-sm">
                {[
                  { icon: Terminal, label: "GitHub" },
                  { icon: Share2, label: "LinkedIn" },
                  { icon: Share2, label: "X / Twitter" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    className="flex items-center justify-between group p-sm hover:bg-surface-container-high rounded-lg transition-colors border border-transparent hover:border-outline-variant"
                  >
                    <div className="flex items-center gap-sm">
                      <s.icon className="w-4 h-4 text-primary" />
                      <span className="font-code-sm text-code-sm">{s.label}</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-on-surface-variant group-hover:text-primary transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="bg-surface-container-lowest border border-outline-variant p-lg rounded-lg relative overflow-hidden group">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div
                  className="w-full h-full"
                  style={{
                    backgroundImage: "radial-gradient(circle at 2px 2px, #87d5c8 1px, transparent 0)",
                    backgroundSize: "16px 16px",
                  }}
                />
              </div>
              <div className="relative z-10">
                <div className="flex items-center gap-sm mb-sm text-secondary">
                  <Shield className="w-4 h-4" />
                  <span className="font-label-md text-label-md font-bold">SECURE_CHANNEL</span>
                </div>
                <p className="font-code-sm text-code-sm text-on-surface-variant leading-relaxed">
                  Messages are encrypted using AES-256 before being queued for transmission. Your
                  metadata is stripped upon ingestion.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="bg-surface-container border border-outline-variant rounded-lg overflow-hidden h-40 relative">
              <div className="absolute inset-0 bg-background/40 backdrop-blur-sm flex flex-col items-center justify-center">
                <span className="font-label-md text-label-md text-secondary">NODE_LOCATION</span>
                <span className="font-headline-md text-headline-md text-on-surface font-bold">
                  SILICON_VALLEY
                </span>
              </div>
              <MapPin className="w-full h-full opacity-5 p-8" />
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
