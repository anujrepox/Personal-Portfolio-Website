import React, { useState, useEffect } from 'react';
import { DeveloperProfile, ContactMessage } from '../types.js';
import { api } from '../lib/api.js';
import { 
  Mail, 
  Send, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Copy, 
  Check, 
  Inbox, 
  Trash2,
  Github,
  Linkedin,
  Twitter,
  MessageSquare
} from 'lucide-react';

interface ContactSectionProps {
  profile: DeveloperProfile | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successStatus, setSuccessStatus] = useState<string | null>(null);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Stored messages drawer
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [showInbox, setShowInbox] = useState(false);

  const fetchMessages = async () => {
    try {
      const data = await api.getMessages();
      setMessages(data);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleCopyEmail = () => {
    if (!profile?.email) return;
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorStatus("Please fill in all required fields.");
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorStatus(null);
      setSuccessStatus(null);

      const result = await api.sendMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || "Portfolio Project Discussion",
        message: message.trim()
      });

      setSuccessStatus(result.message);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      fetchMessages();
    } catch (err: any) {
      setErrorStatus(err.message || "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteMessage = async (id: string) => {
    try {
      await api.deleteMessage(id);
      fetchMessages();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-left border-b border-slate-800 pb-6 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-xs font-mono text-indigo-400 bg-indigo-950/60 border border-indigo-800/50">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display tracking-tight">
            Get in Touch & Connect
          </h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            Currently open to senior engineering opportunities, technical consulting, and architectural advisement. Send a direct message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Left Column: Direct Info & Social (Col 1-5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-5">
              <h3 className="text-lg font-bold text-white font-display">
                Contact Information
              </h3>

              {/* Email with copy button */}
              <div className="space-y-1.5">
                <span className="text-xs text-slate-400 font-mono">Email Address</span>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <div className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 font-mono">
                    <Mail className="w-4 h-4 text-indigo-400" />
                    <span>{profile?.email || 'alex.morgan.dev@gmail.com'}</span>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                    title="Copy email"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Location & Timezone */}
              <div className="space-y-1.5">
                <span className="text-xs text-slate-400 font-mono">Location & Timezone</span>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-1 text-xs text-slate-300">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-400" />
                    <span>{profile?.location || 'San Francisco, CA (PST / UTC-7)'}</span>
                  </p>
                  <p className="flex items-center gap-2 text-slate-400 text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Fast Response (Usually within 12 hours)</span>
                  </p>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-2 space-y-2">
                <span className="text-xs text-slate-400 font-mono block">Profiles & Networks</span>
                <div className="flex gap-2">
                  <a
                    href={profile?.github || "https://github.com"}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white flex items-center justify-center gap-2 text-xs transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={profile?.linkedin || "https://linkedin.com"}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white flex items-center justify-center gap-2 text-xs transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile?.twitter || "https://x.com"}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white flex items-center justify-center gap-2 text-xs transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                    <span>Twitter/X</span>
                  </a>
                </div>
              </div>

              {/* View Inbox Drawer Button */}
              <div className="pt-3 border-t border-slate-800">
                <button
                  onClick={() => setShowInbox(!showInbox)}
                  className="w-full py-2 px-3 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-mono flex items-center justify-between transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Inbox className="w-4 h-4 text-indigo-400" />
                    <span>Database Messages Inbox ({messages.length})</span>
                  </span>
                  <span className="text-indigo-400 font-bold">{showInbox ? 'Hide ▲' : 'View ▼'}</span>
                </button>
              </div>
            </div>

            {/* In-Memory/DB Message Inspector */}
            {showInbox && (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-slate-300">
                  <span className="font-bold text-white">Stored Inquiries in Database</span>
                  <span className="text-emerald-400 text-[11px]">Synchronized</span>
                </div>

                {messages.length === 0 ? (
                  <p className="text-xs text-slate-500 font-mono py-2">No messages stored yet. Send one via the form!</p>
                ) : (
                  <div className="space-y-2 max-h-56 overflow-y-auto">
                    {messages.map((m) => (
                      <div key={m.id} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-indigo-300 font-bold">{m.name}</span>
                          <button
                            onClick={() => handleDeleteMessage(m.id)}
                            className="text-slate-500 hover:text-rose-400 p-1"
                            title="Delete message"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="text-slate-400 text-[11px]">{m.email} • {m.subject}</p>
                        <p className="text-slate-200">{m.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Contact Message Form (Col 6-12) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-6">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-white font-display">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-slate-400">
                  Submissions are validated, stored in the Express backend database, and dispatched instantly.
                </p>
              </div>

              {successStatus && (
                <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs sm:text-sm flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Message Sent Successfully!</p>
                    <p className="text-emerald-400/90 text-xs mt-0.5">{successStatus}</p>
                  </div>
                </div>
              )}

              {errorStatus && (
                <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs sm:text-sm">
                  {errorStatus}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Your Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-slate-300 font-medium mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jane.doe@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 text-xs"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Subject</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Project Discussion / Senior Role Opportunity"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-medium mb-1">Your Message *</label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your project, team requirements, or discussion topics..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 text-xs leading-relaxed"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  id="btn-submit-contact-message"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition-all hover:scale-[1.02]"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending Message...' : 'Send Message to Database'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
