"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Copy,
  Check,
  Mail,
  MapPin,
  Phone,
  ExternalLink,
  Send,
} from "lucide-react";
import { useI18n } from "@/i18n/context";
import { cn } from "@/lib/utils";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

type CopiedKey = string | null;

interface ContactEntry {
  id: string;
  label: string;
  value: string;
  icon: React.ReactNode;
  href?: string;
  copyable?: boolean;
}

// ⚠️ REMPLACE CES VALEURS PAR TES VRAIS IDENTIFIANTS EMAILJS
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_XXXXXXX";
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_XXXXXXX";
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "XXXXXXXXXXXXXXXX";

export function ContactSection() {
  const [copied, setCopied] = useState<CopiedKey>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t } = useI18n();

  const email = "afitiasarobidy@gmail.com";
  const phone = "+261 38 79 037 41";

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // fallback silencieux
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);

    try {
      const emailjs = await import("@emailjs/browser");
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: email,
        },
        EMAILJS_PUBLIC_KEY
      );
      setSent(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch (err: unknown) {
      // EmailJS renvoie un EmailJSResponseStatus avec { status: number, text: string }
      let msg = "Envoi échoué. Réessaie ou contacte-moi directement.";

      if (err && typeof err === "object") {
        if ("text" in err && typeof (err as Record<string, unknown>).text === "string") {
          msg = (err as { text: string }).text;
        } else if ("message" in err && typeof (err as Record<string, unknown>).message === "string") {
          msg = (err as { message: string }).message;
        } else {
          try {
            msg = JSON.stringify(err);
          } catch {
            msg = "Erreur inconnue lors de l'envoi.";
          }
        }
      }

      console.error("EmailJS error:", err);
      setError(msg);
    } finally {
      setSending(false);
    }
  };

  const contacts: ContactEntry[] = [
    {
      id: "location",
      label: String(t("contact.location")),
      value: String(t("contact.locationValue")),
      icon: <MapPin className="w-4 h-4 text-primary" />,
      href: "https://maps.google.com/?q=Antananarivo,Madagascar",
    },
    {
      id: "email",
      label: String(t("contact.emailLabel")),
      value: email,
      icon: <Mail className="w-4 h-4 text-primary" />,
      href: `mailto:${email}`,
      copyable: true,
    },
    {
      id: "phone",
      label: String(t("contact.whatsapp")),
      value: phone,
      icon: <Phone className="w-4 h-4 text-primary" />,
      href: `https://wa.me/${phone.replace(/\s|\+/g, "")}`,
      copyable: true,
    },
    {
      id: "github",
      label: String(t("contact.github")),
      value: String(t("contact.githubValue")),
      icon: <GitHubIcon className="w-4 h-4 text-primary" />,
      href: "https://github.com/afitiasarobidy-hub",
      copyable: true,
    },
    {
      id: "linkedin",
      label: String(t("contact.linkedin")),
      value: String(t("contact.linkedinValue")),
      icon: <LinkedInIcon className="w-4 h-4 text-primary" />,
      href: "https://www.linkedin.com/in/adelaïde-euphrasie-fitia-sarobidy-0105743b6",
      copyable: true,
    },
  ];

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="absolute inset-0 glow-bg pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 border border-primary/30">
            <Mail className="w-5 h-5 text-primary" />
          </div>
          <h2 className="text-3xl font-bold tracking-widest font-mono uppercase">
            {String(t("contact.title"))}
          </h2>
          <div className="flex-1 h-px bg-border/40" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* GAUCHE — Répertoire */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/40 bg-muted/20">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-xs font-semibold tracking-widest text-foreground uppercase">
                  {String(t("contact.directory"))}
                </span>
              </div>
              <span className="font-mono text-xs text-muted-foreground tracking-wider">
                {String(t("contact.system"))}
              </span>
            </div>

            <div className="divide-y divide-border/30">
              {contacts.map((entry, i) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.07 }}
                  className="flex items-center gap-3 px-4 py-3.5 hover:bg-primary/5 transition-colors group"
                >
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-md bg-primary/10 border border-primary/20 group-hover:border-primary/40 transition-colors">
                    {entry.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase mb-0.5">
                      {entry.label}
                    </p>
                    <p className="font-mono text-sm text-foreground truncate">
                      {entry.value}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    {entry.id === "email" && (
                      <a
                        href={`mailto:${entry.value}`}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-mono font-semibold bg-primary text-primary-foreground hover:bg-primary/80 transition-colors"
                      >
                        <Mail className="w-3 h-3" />
                        <span className="hidden lg:inline">{String(t("contact.emailBtn"))}</span>
                      </a>
                    )}
                    {entry.copyable && (
                      <button
                        onClick={() => handleCopy(entry.id, entry.value)}
                        className="flex items-center gap-1 px-2 py-1 rounded text-[10px] font-mono border border-border/50 hover:border-primary/40 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {copied === entry.id ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span className="hidden lg:inline">
                          {copied === entry.id
                            ? String(t("contact.copied"))
                            : String(t("contact.copy"))}
                        </span>
                      </button>
                    )}
                    {entry.href && (
                      <a
                        href={entry.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-7 h-7 rounded border border-border/50 hover:border-primary/40 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* DROITE — Formulaire terminal */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden flex flex-col"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border/40 bg-muted/20">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-xs text-muted-foreground flex-1 text-center truncate">
                {email}:~/mail
              </span>
            </div>

            <form onSubmit={handleSend} className="flex flex-col flex-1 p-5 gap-5">
              <div>
                <label className="font-mono text-xs text-primary tracking-widest block mb-2">
                  {String(t("contact.nameLabel"))}
                </label>
                <input
                  type="text"
                  required
                  placeholder={String(t("contact.namePlaceholder"))}
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  className={cn(
                    "w-full bg-transparent font-mono text-sm text-foreground placeholder:text-muted-foreground/40",
                    "border-b border-border/40 focus:border-primary/60 outline-none pb-2 transition-colors"
                  )}
                />
              </div>

              <div>
                <label className="font-mono text-xs text-primary tracking-widest block mb-2">
                  &gt; {String(t("contact.emailLabel"))}
                </label>
                <input
                  type="email"
                  required
                  placeholder={String(t("contact.emailPlaceholder"))}
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  className={cn(
                    "w-full bg-transparent font-mono text-sm text-foreground placeholder:text-muted-foreground/40",
                    "border-b border-border/40 focus:border-primary/60 outline-none pb-2 transition-colors"
                  )}
                />
              </div>

              <div className="flex-1 flex flex-col">
                <label className="font-mono text-xs text-primary tracking-widest block mb-2">
                  {String(t("contact.messageLabel"))}
                </label>
                <textarea
                  required
                  placeholder={String(t("contact.messagePlaceholder"))}
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  rows={5}
                  className={cn(
                    "flex-1 w-full bg-transparent font-mono text-sm text-foreground placeholder:text-muted-foreground/40",
                    "border-b border-border/40 focus:border-primary/60 outline-none pb-2 resize-none transition-colors"
                  )}
                />
              </div>

              {error && (
                <p className="font-mono text-xs text-red-400 -mt-2">{error}</p>
              )}

              <button
                type="submit"
                disabled={sending || sent}
                className={cn(
                  "w-full py-3 rounded-lg font-mono text-sm font-semibold tracking-wider",
                  "flex items-center justify-center gap-2 transition-all duration-300",
                  sent
                    ? "bg-emerald-500 text-white"
                    : "bg-primary text-primary-foreground hover:bg-primary/80 active:scale-[0.98]",
                  (sending || sent) && "cursor-not-allowed"
                )}
              >
                {sent ? (
                  <><Check className="w-4 h-4" />{String(t("contact.sent"))}</>
                ) : sending ? (
                  <><span className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />{String(t("contact.sending"))}</>
                ) : (
                  <><Send className="w-4 h-4" />{String(t("contact.sendBtn"))}</>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 pt-8 border-t border-border/30 text-center"
        >
          <p className="text-xs font-mono text-muted-foreground">
            {String(t("contact.footer"))}
          </p>
          <p className="text-xs font-mono text-muted-foreground/50 mt-1">
            {String(t("contact.year"))} FITIA SAROBIDY. {String(t("contact.copyright"))}
          </p>
        </motion.div>
      </div>
    </section>
  );
}