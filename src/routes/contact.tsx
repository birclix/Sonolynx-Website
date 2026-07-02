import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Building, User, HelpCircle, MessageSquare } from "lucide-react";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | SonoLynx Clinical Experts" },
      {
        name: "description",
        content:
          "Get in touch with SonoLynx. Request an enterprise demo, inquire about HL7/DICOM interoperability, or speak with our clinical workflow experts.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const fullText = "Get in touch with our clinical workflow experts";
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, 45);
    return () => clearInterval(timer);
  }, []);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    facility: "",
    role: "Radiologist",
    inquiryType: "Demo Request",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // TODO: Implement contact form action or hook up to a service like Formspree
      // Example: https://formspree.io/f/YOUR_FORM_ID
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitting(false);
        setIsSubmitted(true);
      } else {
        setIsSubmitting(false);
        alert("There was an issue sending your inquiry. Please try again or email us directly at connect@sonolynx.com.");
      }
    } catch (error) {
      setIsSubmitting(false);
      alert("Network error. Please verify your connection or email us directly at connect@sonolynx.com.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-32 pb-24 bg-slate-50/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-20 animate-in fade-in slide-in-from-top-6 duration-700">
            <span className="eyebrow mb-4">Connect With Us</span>
            <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-6xl mb-6 min-h-[4rem] sm:min-h-[5rem] flex items-center justify-center gap-1.5">
              <span>{displayText}</span>
              <span className={cn("inline-block w-1 h-10 sm:h-14 bg-teal-600 animate-pulse", !isTyping && "hidden")} />
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Whether you are evaluating structured reporting for a private clinic or engineering an enterprise HL7/DICOM integration, we are here to help.
            </p>
          </div>

          <div className="grid gap-16 lg:grid-cols-12 lg:items-start">
            {/* Contact Information Cards */}
            <div className="lg:col-span-5 space-y-8 animate-in fade-in slide-in-from-left-6 duration-700">
              <div className="p-8 rounded-[2rem] bg-white space-y-8 border-2 border-slate-200/90 shadow-[0_20px_60px_rgba(15,23,42,0.15)] hover:shadow-[0_30px_70px_rgba(13,41,93,0.2)] hover:border-slate-300 transition-all duration-300">
                <h3 className="text-2xl font-bold text-slate-900">Direct Contacts</h3>

                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600 group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all duration-300">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">Clinical & Support Inquiries</p>
                    <a href="mailto:connect@sonolynx.com" className="text-lg font-bold text-slate-800 hover:text-teal-600 transition-colors">
                      connect@sonolynx.com
                    </a>
                    <p className="text-sm text-slate-500">Average response time: &lt; 2 hours</p>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-300">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">Phone Assistance</p>
                    <a href="tel:+12248445596" className="text-lg font-bold text-slate-800 hover:text-teal-600 transition-colors">
                      +1 (224) 844 5596
                    </a>
                    <p className="text-sm text-slate-500">Mon - Fri, 8:00 AM - 6:00 PM CST</p>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">Headquarters</p>
                    <p className="text-lg font-bold text-slate-800">
                      SonoLynx Operations
                    </p>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      8402 Captons Ln, #104<br />Darien, IL 60561
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-black uppercase tracking-wider text-slate-400">System Uptime</p>
                    <p className="text-lg font-bold text-slate-800">24/7/365 Monitoring</p>
                    <p className="text-sm text-slate-500">Critical clinical systems monitored around the clock.</p>
                  </div>
                </div>
              </div>

              {/* Secure Notice Card */}
              <div className="p-8 rounded-[2rem] bg-[#0d295d] text-white space-y-4 border border-[#1e3a75] shadow-[0_25px_50px_rgba(13,41,93,0.4)] hover:shadow-[0_35px_70px_rgba(13,41,93,0.55)] transition-all duration-300">
                <h4 className="text-lg font-bold flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  HIPAA Compliant Inquiries
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Please do not include protected health information (PHI) or specific patient diagnostic images in this initial inquiry form. A secure BAA portal will be established for clinical file exchanges upon onboarding.
                </p>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="lg:col-span-7 animate-in fade-in slide-in-from-right-6 duration-700">
              <div className="p-8 sm:p-12 rounded-[2.5rem] bg-white border-2 border-slate-200/90 shadow-[0_25px_65px_rgba(15,23,42,0.15)] hover:shadow-[0_35px_80px_rgba(13,41,93,0.2)] hover:border-slate-300 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-sky-500/5 via-transparent to-transparent pointer-events-none" />

                {isSubmitted ? (
                  <div className="py-16 text-center space-y-6">
                    <div className="w-20 h-20 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
                      <CheckCircle2 className="h-10 w-10" />
                    </div>
                    <h3 className="text-3xl font-black text-slate-900">Inquiry Received Successfully</h3>
                    <p className="text-lg text-slate-600 max-w-md mx-auto leading-relaxed font-medium">
                      Thank you for reaching out! A SonoLynx clinical workflow specialist has received your message and will contact you within 1 business day.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-slate-900">Send an Inquiry</h3>
                      <p className="text-sm text-slate-500">Fill out the fields below for a direct priority connection.</p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                          <User className="h-3.5 w-3.5 text-teal-600" />
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Dr. Sarah Jenkins"
                          className="w-full h-12 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-slate-50/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                          <Mail className="h-3.5 w-3.5 text-teal-600" />
                          Professional Email *
                        </label>
                        <input
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="s.jenkins@radiologyclinic.org"
                          className="w-full h-12 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-slate-50/50"
                        />
                      </div>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                          <Building className="h-3.5 w-3.5 text-teal-600" />
                          Facility / Practice Name *
                        </label>
                        <input
                          required
                          type="text"
                          name="facility"
                          value={formData.facility}
                          onChange={handleChange}
                          placeholder="Midwest Imaging Center"
                          className="w-full h-12 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-slate-50/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                          <User className="h-3.5 w-3.5 text-teal-600" />
                          Clinical Role
                        </label>
                        <select
                          name="role"
                          value={formData.role}
                          onChange={handleChange}
                          className="w-full h-12 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-slate-50/50 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2364748B%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.7rem_auto] bg-[right_1rem_center] bg-no-repeat"
                        >
                          <option value="Radiologist">Radiologist</option>
                          <option value="Sonographer">Sonographer / Technologist</option>
                          <option value="Clinical IT Director">Clinical IT / PACS Administrator</option>
                          <option value="Practice Manager">Practice / Facility Manager</option>
                          <option value="Executive">Hospital Executive / C-Suite</option>
                          <option value="Other">Other Healthcare Professional</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                        <HelpCircle className="h-3.5 w-3.5 text-teal-600" />
                        Inquiry Topic
                      </label>
                      <select
                        name="inquiryType"
                        value={formData.inquiryType}
                        onChange={handleChange}
                        className="w-full h-12 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-slate-50/50 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%2364748B%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.7rem_auto] bg-[right_1rem_center] bg-no-repeat"
                      >
                        <option value="Demo Request">Request a Custom Workflow Demo</option>
                        <option value="Enterprise Pricing">Enterprise / Multi-Facility Pricing</option>
                        <option value="HL7/DICOM Integration">HL7 &amp; DICOM Interoperability</option>
                        <option value="Technical Support">Existing Client Technical Support</option>
                        <option value="Partnership">Partnership / Integration Inquiry</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-2">
                        <MessageSquare className="h-3.5 w-3.5 text-teal-600" />
                        Message / Clinical Requirements *
                      </label>
                      <textarea
                        required
                        rows={4}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please tell us about your current reporting setup, ultrasound volume, or specific HIS/RIS integration requirements..."
                        className="w-full rounded-xl border border-slate-200 p-4 text-sm font-medium text-slate-900 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-slate-50/50"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={cn(
                        "w-full h-14 rounded-xl bg-gradient-primary text-white font-black uppercase tracking-widest shadow-[0_10px_20px_-10px_rgba(13,41,93,0.55)] transition-all flex items-center justify-center gap-3 hover:shadow-[0_14px_26px_-10px_rgba(13,41,93,0.65)] active:scale-[0.98]",
                        isSubmitting && "opacity-75 cursor-not-allowed"
                      )}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5" />
                          Submit Clinical Inquiry
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs text-slate-400 font-medium">
                      By submitting this form, you acknowledge our <a href="/privacy" className="underline hover:text-slate-600">Privacy Policy</a> and <a href="/terms" className="underline hover:text-slate-600">Terms of Service</a>.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
