import { useState } from 'react';
import { useForm } from 'react-hook-form';
import useWeb3Forms from '@web3forms/react';
import { MapPin, Phone, Mail, Clock, Send, Calendar, FileText } from 'lucide-react';
import contactImage  from '../assets/image/capability3.jpeg'

// Form Fields Interface for React Hook Form validation rules
interface ContactFormInputs {
  botcheck: boolean;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function Contact() {
  // 1. Initialize react-hook-form
  const {
    register,
    handleSubmit: handleFormSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInputs>({
    mode: 'onTouched',
  });

  // 2. Status banners state management
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  // 3. Connect Web3Forms React SDK hook
  const { submit: onSubmit } = useWeb3Forms({
    access_key: import.meta.env.VITE_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE",
    settings: {
      from_name: 'Design Kreations Website',
      subject: 'New Project Consultation Inquiry',
    },
    onSuccess: () => {
      setIsSubmitting(false);
      setSubmitStatus({
        type: 'success',
        message: 'Thank you! Your project request has been sent successfully.',
      });
      reset(); // Resets all inputs cleanly
    },
    onError: (msg) => {
      setIsSubmitting(false);
      setSubmitStatus({
        type: 'error',
        message: msg || 'Something went wrong. Please try again later or email us directly.',
      });
    },
  });

  // Wrapper to trigger custom submittor loader cleanly
  const onFormSubmit = (data: ContactFormInputs) => {
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: '' });
    onSubmit(data);
  };

  return (
      <>
      {/* 1. GOLDEN HERO BANNER SECTION (UPDATED TEXT) */}
     <section
  className="relative w-full py-28 px-6 overflow-hidden"
  style={{
    backgroundImage: `url(${contactImage})`, 
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
  {/* Dark Overlay */}
  {/* <div className="absolute inset-0 bg-black/70"></div> */}

  {/* Optional Gold Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/70"></div>

  {/* Content */}
  <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">

    <span className="mb-5 text-sm tracking-[0.35em] uppercase text-[#E53935] font-semibold">
      Ready To Start
    </span>

    <h2 className="font-heading text-4xl md:text-6xl leading-tight text-white">
      Let's Build Something
      <span className="block text-[#E53935]">
        Extraordinary
      </span>
    </h2>

    <p className="mt-6 max-w-2xl text-gray-300 leading-8">
      Whether you're planning a modern home interior,
      office renovation, warehouse, factory or industrial
      building, Design Kreations is ready to bring your
      vision to life.
    </p>

  </div>
</section>
    <div className="bg-[#0A0A09] text-[#D4D4CE] font-sans antialiased selection:bg-[#C5A880] selection:text-black min-h-screen">

      {/* 2. MAIN CONTENT GRID (INFO + ACTION LINKS + MAP + FORM) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* [LEFT COLUMN]: STUDIO INFORMATION, QUICK ACTIONS & MAP */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-2">
            <h2 className="font-serif text-xl md:text-2xl text-white font-light tracking-wide">
              Studio Information
            </h2>
            <p className="text-xs text-gray-500 font-sans font-light">
              Stop by, call, or drop us a line — we're always happy to talk design.
            </p>
          </div>

          {/* Quick Action Interactive Panel */}
          <div className="bg-[#11110F] border border-white/5 p-5 rounded-sm grid grid-cols-1 gap-4">
            <a href="tel:+918999214365" className="flex items-center space-x-3 text-xs bg-zinc-900/50 hover:bg-[#C5A880]/10 border border-white/5 p-3 rounded-sm transition-colors text-white group">
              <Phone size={14} className=" text-[#E53935] group-hover:scale-110 transition-transform" />
              <span><strong>Call Us Today:</strong> +91 9910934620, 9810109173, 8999214365</span>
            </a>
            <div className="flex items-center space-x-3 text-xs bg-zinc-900/50 border border-white/5 p-3 rounded-sm text-gray-400">
              <Calendar size={14} className=" text-[#E53935]" />
              <span>Request a Free Consultation (Use Form)</span>
            </div>
            <div className="flex items-center space-x-3 text-xs bg-zinc-900/50 border border-white/5 p-3 rounded-sm text-gray-400">
              <FileText size={14} className=" text-[#E53935]" />
              <span>Get a Customized Quote</span>
            </div>
          </div>

          {/* Contact Details (Updated to Noida Address) */}
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <MapPin size={16} className=" text-[#E53935] mt-1 flex-shrink-0" />
              <div className="space-y-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Office Address</h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                 Plot No. 95, Near HDFC Bank, Parthala Khanjarpur,
                 <br />
                  Sector 122, Noida, Uttar Pradesh-201306 <br />
                  India
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <Mail size={16} className=" text-[#E53935] mt-1 flex-shrink-0" />
              <div className="space-y-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Email/website</h4>
                <p className="text-xs text-gray-400 font-light">
                  <a href="mailto:designkreations18@gmail.com" className="hover:text-white transition">
                    designkreations18@gmail.com
                  </a>
                </p>
                <p className="text-xs text-gray-400 font-light">
                  <a
                    href="https://designkreations.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition underline underline-offset-2"
                  >
                    www.designkreations.in
                  </a>
                </p>
              </div>

            </div>

            <div className="flex items-start space-x-4">
              <Clock size={16} className=" text-[#E53935] mt-1 flex-shrink-0" />
              <div className="space-y-1">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Business Hours</h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Monday – Saturday: 9:30 AM – 6:30 PM <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Map Visual Anchor (Updated to Noida Text) */}
          {/* <div className="w-full aspect-[16/10] bg-[#141412] border border-white/5 relative flex flex-col items-center justify-center text-center p-6 rounded-sm overflow-hidden select-none"> */}
            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px]" />
            {/* <div className="relative z-10 flex flex-col items-center space-y-3">
              <div className="bg-[#C5A880]/10 p-3 rounded-full border border-[#C5A880]/30 shadow-inner">
                <MapPin size={20} className=" text-[#E53935]" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium font-sans">
                Sector 122, Noida, U.P.
              </p>
            </div> */}
                 <a
                href="https://maps.app.goo.gl/u9WEJmqPSEQw6MZm7"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full aspect-[16/10] bg-[#141412] border border-white/5 hover:border-[#E53935]/30 relative flex flex-col items-center justify-center text-center p-6 rounded-sm overflow-hidden select-none cursor-pointer transition-all duration-300 group block"
              >
                {/* Background Grid Pattern */}
                <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:32px_32px]" />

                {/* Content Area */}
                <div className="relative z-10 flex flex-col items-center space-y-3">
                  {/* Map Pin Wrapper with subtle hover scale */}
                  <div className="bg-[#C5A880]/10 p-3 rounded-full border border-[#C5A880]/30 shadow-inner group-hover:scale-110 transition-transform duration-300">
                    <MapPin size={20} className="text-[#E53935]" />
                  </div>

                  {/* Location Text */}
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium font-sans group-hover:text-white transition-colors duration-300">
                    Sector 122, Noida, U.P.
                  </p>
                </div>
              </a>
          {/* </div> */}
        </div>

        {/* [RIGHT COLUMN]: PREMIUM CONTACT FORM CONTAINER WITH DROP-DOWN */}
        <div className="lg:col-span-7 bg-[#11110F] border border-white/5 p-8 md:p-10 rounded-sm shadow-xl">
          <div className="space-y-2 mb-8">
            <h2 className="font-serif text-xl md:text-2xl text-white font-light tracking-wide">
              Send Us a Message
            </h2>
            <p className="text-xs text-gray-500 font-sans font-light">
              Fill in the form below and we'll get back to you within one business day.
            </p>
          </div>

          {/* Submission Feedback Alert Banner */}
          {submitStatus.type && (
            <div className={`mb-6 p-4 rounded-sm text-xs font-sans border ${
              submitStatus.type === 'success' 
                ? 'bg-emerald-950/30 border-emerald-500/20 text-emerald-400' 
                : 'bg-rose-950/30 border-rose-500/20 text-rose-400'
            }`}>
              {submitStatus.message}
            </div>
          )}

          <form onSubmit={handleFormSubmit(onFormSubmit)} className="space-y-6">
            
            <input
              type="checkbox"
              className="hidden"
              style={{ display: 'none' }}
              {...register('botcheck')}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-[11px] font-medium tracking-wide text-gray-400 uppercase">
                  Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Jane Smith"
                  className={`w-full bg-[#161614] border ${errors.fullName ? 'border-rose-500/50' : 'border-white/5'} focus:border-[#C5A880]/50 rounded-sm px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors`}
                  {...register('fullName', { required: 'Full name is required' })}
                />
                {errors.fullName && <p className="text-[10px] text-rose-400">{errors.fullName.message}</p>}
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label className="text-[11px] font-medium tracking-wide text-gray-400 uppercase">
                  Email Address <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  placeholder="jane@example.com"
                  className={`w-full bg-[#161614] border ${errors.email ? 'border-rose-500/50' : 'border-white/5'} focus:border-[#C5A880]/50 rounded-sm px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors`}
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                  })}
                />
                {errors.email && <p className="text-[10px] text-rose-400">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Phone Number */}
              <div className="space-y-2">
                <label className="text-[11px] font-medium tracking-wide text-gray-400 uppercase">
                  Phone Number <span className="text-rose-500">*</span>
                </label>
                <input
                  type="tel"
                  placeholder="+91 **********"
                  className={`w-full bg-[#161614] border ${errors.phone ? 'border-rose-500/50' : 'border-white/5'} focus:border-[#C5A880]/50 rounded-sm px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors`}
                  {...register('phone', { required: 'Phone number is required' })}
                />
                {errors.phone && <p className="text-[10px] text-rose-400">{errors.phone.message}</p>}
              </div>

              {/* Project Type Select Dropdown */}
              <div className="space-y-2">
                <label className="text-[11px] font-medium tracking-wide text-gray-400 uppercase">
                  Project / Service Required <span className="text-rose-500">*</span>
                </label>
                <select
                  className={`w-full bg-[#161614] border ${errors.subject ? 'border-rose-500/50' : 'border-white/5'} focus:border-[#C5A880]/50 rounded-sm px-4 py-3 text-xs text-white focus:outline-none transition-colors appearance-none`}
                  style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://w3.org\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%23888888\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center', backgroundSize: '1em' }}
                  {...register('subject', { required: 'Please select a service' })}
                >
                  <option value="" className="text-gray-600">Select Business Scope</option>
                  <option value="Residential Interior">Residential Interiors (Home/Modular Kitchen)</option>
                  <option value="Commercial Interior">Commercial Interiors (Offices/Cafes/Retail)</option>
                  <option value="PEB Solutions">Pre-Engineered Building (PEB) Solutions</option>
                  <option value="Turnkey Projects">Turnkey Construction Project</option>
                  <option value="General Consultation">Free Design Consultation Request</option>
                </select>
                {errors.subject && <p className="text-[10px] text-rose-400">{errors.subject.message}</p>}
              </div>
            </div>

            {/* Message Textarea */}
            <div className="space-y-2">
              <label className="text-[11px] font-medium tracking-wide text-gray-400 uppercase">
                Your Message / Project Details <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={5}
                placeholder="Tell us about your project timeline, requirements, and estimated goals..."
                className={`w-full bg-[#161614] border ${errors.message ? 'border-rose-500/50' : 'border-white/5'} focus:border-[#C5A880]/50 rounded-sm px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-colors resize-none`}
                {...register('message', { required: 'Message details are required' })}
              />
              {errors.message && <p className="text-[10px] text-rose-400">{errors.message.message}</p>}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#E53935] hover:bg-[#E53935] disabled:bg-zinc-800 disabled:text-zinc-600 text-black font-medium text-xs tracking-wider uppercase py-4 rounded-sm transition-colors flex items-center justify-center space-x-2"
            > 
              <span>{isSubmitting ? 'Sending Request...' : 'Send Message'}</span>
              {!isSubmitting && <Send size={12} />}
            </button>

          </form>
        </div>

      </section>
       <footer className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-8 flex flex-col sm:flex-row justify-between items-center text-[15px] text-gray-600 tracking-wider border-t border-white/5 gap-4 font-sans font-semi-bold mt-12">
       
        <div>&copy; 2026 Design Kreations. All rights reserved.</div>
        
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors duration-300">Privacy</a>
          <a href="#" className="hover:text-white transition-colors duration-300">Terms</a>
        </div>
      </footer>
    </div>
    </>
  );
}
