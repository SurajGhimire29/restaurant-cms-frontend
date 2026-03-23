import React, { useState } from 'react';
import { 
  Save, Globe, Image as ImageIcon, CheckCircle, 
  Mail, Phone, MapPin, Type, AlignLeft, ExternalLink, 
  Loader2, ShieldAlert, FileText 
} from 'lucide-react';

const AdminConfig = () => {
  const [config, setConfig] = useState({
    siteName: "Gourmet Kitchen",
    siteLogo: "",
    siteURL: "https://gourmet-kitchen.com",
    description: "Crafting moments of joy through the universal language of food.",
    contactEmail: "hello@gourmet.com",
    contactPhone: "+1 (555) 000-1234",
    address: "123 Culinary Ave, Manhattan, NY",
    // Legal Fields
    privacyPolicy: "",
    termsAndConditions: ""
  });

  const [status, setStatus] = useState("idle"); // idle | saving | success

  const handlePublish = async () => {
    setStatus("saving");
    try {
      // Note: Replace with your actual backend URL (e.g., http://localhost:5000/api/sites/save)
      const res = await fetch('/api/sites/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config)
      });
      if (res.ok) {
        setStatus("success");
        setTimeout(() => setStatus("idle"), 3000);
      }
    } catch (err) {
      console.error("Save failed", err);
      setStatus("idle");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* SIDEBAR EDITING PANEL */}
      <div className="w-full md:w-[450px] bg-white border-r shadow-2xl z-10 overflow-y-auto h-screen p-8">
        <header className="mb-10">
          <h1 className="text-2xl font-black italic uppercase tracking-tighter">
            Site <span className="text-orange-500">Editor</span>
          </h1>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Website Builder v1.0</p>
        </header>

        <div className="space-y-8">
          {/* Section: Identity */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase text-orange-500 flex items-center gap-2">
              <Type size={14} /> Identity & Branding
            </h3>
            
            <div className="space-y-4 bg-gray-50 p-4 rounded-2xl">
              <div>
                <label className="text-[9px] font-bold uppercase text-gray-400 block mb-1">Restaurant Name</label>
                <input 
                  type="text" 
                  className="w-full p-3 bg-white border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm"
                  value={config.siteName}
                  onChange={(e) => setConfig({...config, siteName: e.target.value})}
                />
              </div>

              <div>
                <label className="text-[9px] font-bold uppercase text-gray-400 block mb-1">Logo URL</label>
                <div className="relative">
                  <input 
                    type="text" 
                    className="w-full p-3 pl-10 bg-white border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm"
                    placeholder="https://image-link.png"
                    value={config.siteLogo}
                    onChange={(e) => setConfig({...config, siteLogo: e.target.value})}
                  />
                  <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                </div>
              </div>

              <div>
                <label className="text-[9px] font-bold uppercase text-gray-400 block mb-1">Site URL (Custom Domain)</label>
                <div className="relative">
                  <input 
                    type="text" 
                    className="w-full p-3 pl-10 bg-white border border-gray-100 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm"
                    placeholder="www.yoursite.com"
                    value={config.siteURL}
                    onChange={(e) => setConfig({...config, siteURL: e.target.value})}
                  />
                  <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                </div>
              </div>
            </div>
          </div>

          {/* Section: Content */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase text-orange-500 flex items-center gap-2">
              <AlignLeft size={14} /> Description
            </h3>
            <textarea 
              className="w-full p-4 bg-gray-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm"
              rows="3"
              value={config.description}
              onChange={(e) => setConfig({...config, description: e.target.value})}
            />
          </div>

          {/* Section: Contact */}
          <div className="space-y-4">
            <h3 className="text-[10px] font-black uppercase text-orange-500 flex items-center gap-2">
              <Mail size={14} /> Contact Details
            </h3>
            <div className="space-y-3">
              <input 
                type="email" 
                placeholder="Email Address"
                className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                value={config.contactEmail}
                onChange={(e) => setConfig({...config, contactEmail: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Phone Number"
                className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                value={config.contactPhone}
                onChange={(e) => setConfig({...config, contactPhone: e.target.value})}
              />
              <input 
                type="text" 
                placeholder="Physical Address"
                className="w-full p-3 bg-gray-50 rounded-xl text-sm outline-none"
                value={config.address}
                onChange={(e) => setConfig({...config, address: e.target.value})}
              />
            </div>
          </div>

          {/* NEW Section: Legal Documents */}
          <div className="space-y-4 border-t pt-6">
            <h3 className="text-[10px] font-black uppercase text-orange-500 flex items-center gap-2">
              <ShieldAlert size={14} /> Legal Documents
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-[9px] font-bold uppercase text-gray-400 block mb-1 italic flex items-center gap-1">
                  <FileText size={10} /> Privacy Policy
                </label>
                <textarea 
                  className="w-full p-3 bg-gray-50 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-500"
                  rows="4"
                  placeholder="Paste your Privacy Policy here..."
                  value={config.privacyPolicy}
                  onChange={(e) => setConfig({...config, privacyPolicy: e.target.value})}
                />
              </div>
              <div>
                <label className="text-[9px] font-bold uppercase text-gray-400 block mb-1 italic flex items-center gap-1">
                  <FileText size={10} /> Terms & Conditions
                </label>
                <textarea 
                  className="w-full p-3 bg-gray-50 rounded-xl text-xs outline-none focus:ring-2 focus:ring-orange-500"
                  rows="4"
                  placeholder="Paste your Terms and Conditions here..."
                  value={config.termsAndConditions}
                  onChange={(e) => setConfig({...config, termsAndConditions: e.target.value})}
                />
              </div>
            </div>
          </div>

          <button 
            onClick={handlePublish}
            disabled={status === "saving"}
            className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg ${
              status === "success" ? "bg-green-500 text-white" : "bg-orange-500 text-white hover:bg-black"
            }`}
          >
            {status === "saving" ? <Loader2 className="animate-spin" size={18} /> : status === "success" ? <CheckCircle size={18} /> : <Save size={18} />}
            {status === "saving" ? "Publishing..." : status === "success" ? "Site Live!" : "Publish Website"}
          </button>
        </div>
      </div>

      {/* LIVE PREVIEW AREA */}
      <div className="hidden md:flex flex-1 p-12 overflow-y-auto h-screen bg-gray-200 items-start justify-center">
        <div className="w-full max-w-4xl">
          <div className="mb-6 flex justify-between items-center px-4 text-gray-500 text-[10px] font-black uppercase tracking-widest">
            <div className="flex items-center gap-2"><Globe size={12} /> Live Preview</div>
            <div className="flex items-center gap-2 text-orange-500"><ExternalLink size={12} /> {config.siteURL || "pending..."}</div>
          </div>
          
          {/* THE GENERATED WEBSITE PREVIEW */}
          <div className="bg-white rounded-[3rem] shadow-2xl min-h-[700px] overflow-hidden flex flex-col">
            {/* Nav */}
            <nav className="p-8 border-b flex justify-between items-center">
               <div className="flex items-center gap-3 font-black italic uppercase text-lg tracking-tighter">
                  <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center overflow-hidden">
                    {config.siteLogo ? (
                      <img src={config.siteLogo} className="w-full h-full object-cover" alt="logo" />
                    ) : (
                      <div className="text-white text-[10px]">LOGO</div>
                    )}
                  </div>
                  {config.siteName}
               </div>
               <div className="flex gap-6 text-[10px] font-black uppercase opacity-40">
                  <span>Home</span>
                  <span>Menu</span>
                  <span>Contact</span>
               </div>
            </nav>

            {/* Hero */}
            <div className="flex-grow p-20 text-center flex flex-col items-center justify-center">
               <span className="text-orange-500 font-bold tracking-[0.4em] uppercase text-[10px] mb-4">Welcome to our kitchen</span>
               <h2 className="text-7xl font-black italic uppercase mb-8 tracking-tighter leading-none">{config.siteName}</h2>
               <p className="text-gray-400 italic max-w-md mx-auto mb-10 text-lg leading-relaxed">{config.description}</p>
               <button className="bg-black text-white px-10 py-4 rounded-full font-bold text-xs uppercase tracking-widest">Explore Menu</button>
            </div>

            {/* Footer */}
            <footer className="bg-gray-50 p-12 border-t mt-auto">
               <div className="grid grid-cols-3 gap-8">
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-orange-500 mb-4 tracking-widest">Find Us</h4>
                    <p className="text-sm font-bold text-gray-800 flex items-center gap-2 mb-2">
                      <MapPin size={14} className="text-orange-500" /> {config.address || "Add address..."}
                    </p>
                    <p className="text-sm text-gray-500 flex items-center gap-2">
                      <Phone size={14} /> {config.contactPhone || "Add phone..."}
                    </p>
                  </div>

                  {/* Dynamic Legal Links in Preview */}
                  <div className="text-center">
                    <h4 className="text-[10px] font-black uppercase text-orange-500 mb-4 tracking-widest">Legal</h4>
                    <div className="flex flex-col gap-2">
                      <span className={`text-xs uppercase font-bold ${config.privacyPolicy ? 'text-gray-800' : 'text-gray-300 italic'}`}>
                        Privacy Policy
                      </span>
                      <span className={`text-xs uppercase font-bold ${config.termsAndConditions ? 'text-gray-800' : 'text-gray-300 italic'}`}>
                        Terms of Service
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    <h4 className="text-[10px] font-black uppercase text-orange-500 mb-4 tracking-widest">Connect</h4>
                    <p className="text-sm font-bold text-gray-800">{config.contactEmail || "Add email..."}</p>
                    <p className="text-[9px] text-gray-400 uppercase mt-4 tracking-widest">© 2026 {config.siteName}</p>
                  </div>
               </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminConfig;