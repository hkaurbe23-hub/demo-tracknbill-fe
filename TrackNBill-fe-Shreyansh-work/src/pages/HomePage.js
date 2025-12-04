import React, { useEffect, useState } from 'react';

const HomePage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    // Initialize Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }, [mobileMenuOpen, toastVisible]); // Re-initialize when these change

  const showMessage = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 5000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    showMessage('Request Sent! Our onboarding team will contact you.');
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-lg border-b border-blue-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="bg-blue-600 text-white p-2.5 rounded-xl shadow-md group-hover:rotate-6 transition-transform duration-300">
              <i data-lucide="receipt-text" className="w-7 h-7"></i>
            </div>
            <div className="flex flex-col">
              <span className="font-heading font-extrabold text-2xl text-slate-800 leading-none tracking-tight">
                Track<span className="text-blue-600">NBill</span>
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="font-heading font-medium text-slate-600 hover:text-blue-600 transition duration-200">Home</a>
            <a href="#about" className="font-heading font-medium text-slate-600 hover:text-blue-600 transition duration-200">For Suppliers</a>
            <a href="#features" className="font-heading font-medium text-slate-600 hover:text-blue-600 transition duration-200">Solutions</a>
            <a 
              href="https://tracknbill.in/signin" 
              className="bg-blue-600 text-white font-heading font-semibold px-6 py-2.5 rounded-full hover:bg-blue-700 transition-all duration-300 shadow-lg shadow-blue-500/30 transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <i data-lucide="user-check" className="w-4 h-4"></i> Vendor Login
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-blue-800 p-2 rounded-lg hover:bg-blue-50 transition"
          >
            <i data-lucide="menu" className="w-7 h-7"></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-blue-100 absolute w-full left-0 shadow-xl">
            <div className="flex flex-col p-6 space-y-4">
              <a href="#home" className="text-lg font-medium text-slate-700 hover:text-blue-600" onClick={() => setMobileMenuOpen(false)}>Home</a>
              <a href="#about" className="text-lg font-medium text-slate-700 hover:text-blue-600" onClick={() => setMobileMenuOpen(false)}>For Suppliers</a>
              <a href="#features" className="text-lg font-medium text-slate-700 hover:text-blue-600" onClick={() => setMobileMenuOpen(false)}>Solutions</a>
              <a href="https://tracknbill.in/signin" className="bg-blue-600 text-white text-center py-3 rounded-xl font-bold shadow-md">Vendor Login</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-blue-700 to-blue-600 overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/20 rounded-l-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 opacity-10 mix-blend-overlay" style={{backgroundImage: "url('https://www.transparenttextures.com/patterns/grid-me.png')"}}></div>

        <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center">
          {/* Text Content */}
          <div className="w-full md:w-1/2 text-center md:text-left mb-12 md:mb-0 pt-10">
            <div className="inline-flex items-center gap-2 bg-blue-900/30 rounded-full px-4 py-1 border border-blue-400/30 mb-6 backdrop-blur-sm shadow-lg">
              <span className="w-2 h-2 rounded-full bg-blue-300 animate-pulse"></span>
              <span className="text-blue-100 text-sm font-bold tracking-wide uppercase">Vendor Billing Platform</span>
            </div>
            <h1 className="font-heading font-extrabold text-5xl md:text-6xl text-white leading-tight mb-6 drop-shadow-md">
              Simplify Billing for <br />
              <span className="text-blue-300">Railway Food</span> Partners.
            </h1>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed max-w-lg mx-auto md:mx-0 font-medium">
              The all-in-one invoice generation and order management system for IRCTC vendors. 
              Automate your supply chain billing and track payments in real-time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#contact" className="px-8 py-4 bg-white text-blue-700 rounded-full font-bold text-lg shadow-xl shadow-blue-900/20 hover:bg-gray-100 transition transform hover:scale-105 flex items-center justify-center gap-2">
                Get Partnered <i data-lucide="arrow-right-circle" className="w-5 h-5"></i>
              </a>
              <a href="#features" className="px-8 py-4 bg-blue-800/50 text-white border border-blue-400/30 rounded-full font-bold text-lg hover:bg-blue-800 transition transform hover:scale-105 flex items-center justify-center gap-2 backdrop-blur-sm">
                View Features <i data-lucide="layers" className="w-5 h-5"></i>
              </a>
            </div>
          </div>

          {/* Hero Graphic */}
          <div className="w-full md:w-1/2 relative flex justify-center">
            <div className="relative z-10 animate-float w-full max-w-md">
              <div className="rounded-[2rem] p-2 shadow-2xl border-t-4 border-blue-500 bg-white/90 backdrop-blur-xl">
                <div className="relative rounded-[1.5rem] overflow-hidden h-48 mb-4">
                  <img src="https://images.unsplash.com/photo-1542435503-956c469947f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Billing Dashboard" className="object-cover w-full h-full opacity-90" />
                  <div className="absolute top-4 right-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    Invoice Generated
                  </div>
                </div>
                
                <div className="px-4 pb-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-heading font-bold text-xl text-gray-800">Order #TRK-8829</h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1">
                        <i data-lucide="check-circle-2" className="w-3 h-3 text-green-500"></i> Payment Verified
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="block text-xs text-gray-500 uppercase font-bold">Amount</span>
                      <span className="bg-blue-100 text-blue-700 font-bold px-2 py-1 rounded-lg text-sm inline-block mt-1">₹ 12,450.00</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 flex items-center justify-between bg-blue-50 p-3 rounded-xl border border-blue-100">
                    <div className="flex items-center gap-3">
                      <div className="bg-white p-2 rounded-full shadow-sm text-blue-600">
                        <i data-lucide="file-text" className="w-5 h-5"></i>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-bold uppercase">Status</p>
                        <p className="font-bold text-gray-800">Dispatched</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 font-bold uppercase">Train</p>
                      <p className="font-bold text-blue-600 text-sm">12004 Shatabdi</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-blue-500/30 to-blue-600/30 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none rotate-180">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[150px]">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-blue-50"></path>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-blue-50 relative">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative group">
            <div className="absolute -top-4 -left-4 w-full h-full border-4 border-blue-600 rounded-[2rem] transform -translate-x-2 -translate-y-2 transition duration-500 group-hover:translate-x-0 group-hover:translate-y-0"></div>
            <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Vendor Management" className="relative rounded-[2rem] shadow-2xl z-10 w-full object-cover h-[450px]" />
            <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-xl z-20 flex items-center gap-4" style={{animation: 'bounce 4s infinite'}}>
              <div className="bg-blue-100 p-3 rounded-full text-blue-700">
                <i data-lucide="trending-up" className="w-6 h-6"></i>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase">Efficiency</p>
                <p className="font-bold text-slate-800 text-lg">Increased by 40%</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h4 className="text-blue-600 font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
              <span className="w-8 h-1 bg-blue-600 rounded-full"></span> For Suppliers
            </h4>
            <h2 className="font-heading font-bold text-4xl text-slate-900 mb-6 leading-tight">
              Streamlining Operations for <br /> <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">Food Vendors</span>
            </h2>
            <div className="prose prose-lg text-slate-600 mb-8">
              <p className="mb-4">
                Welcome to <strong>TrackNBill</strong>, the premier billing and inventory management platform designed specifically for food suppliers on the Indian Railways network. We help high-volume kitchens manage the chaos of train deliveries, ensuring every order is billed correctly and tax-compliant.
              </p>
              <p className="mb-4">
                Our system integrates directly with order aggregators, allowing you to generate GST-ready invoices instantly. Say goodbye to manual bookkeeping and hello to automated financial clarity.
              </p>
              <p>
                We empower <strong>local eateries and large kitchens</strong> alike to scale their operations, tracking inventory across multiple stations and ensuring timely payouts from partners.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              {['GST Compliant', 'Auto-Invoicing', 'Payment Tracking'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-blue-100">
                  <i data-lucide="check-circle-2" className="text-green-500 w-5 h-5"></i>
                  <span className="font-semibold text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white relative">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -right-20 top-40 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
          <div className="absolute -left-20 bottom-40 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h4 className="text-blue-600 font-bold uppercase tracking-wider mb-2">Our Solutions</h4>
            <h2 className="font-heading font-bold text-4xl text-slate-900 mb-4">Why Vendors Choose TrackNBill</h2>
            <p className="text-slate-600 text-lg">Robust tools to manage your kitchen's finances and logistics effortlessly.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature Cards */}
            {[
              {
                icon: 'file-spreadsheet',
                title: 'Automated Invoicing',
                description: 'Generate tax-compliant invoices instantly as orders come in. Reduce manual data entry errors and ensure your accounts are always audit-ready.'
              },
              {
                icon: 'package-check',
                title: 'Bulk Order Management',
                description: 'Handling group bookings? Our system consolidates bulk orders into single, manageable invoices, simplifying logistics for large train groups.'
              },
              {
                icon: 'bar-chart-2',
                title: 'Vendor Analytics',
                description: 'Gain insights into your best-selling items, peak order times, and revenue streams. Use data to optimize your menu and kitchen staffing.'
              },
              {
                icon: 'wallet',
                title: 'Fast Settlements',
                description: 'Track payments from order aggregators in real-time. Reconcile your bank statements with our automated settlement reports easily.'
              }
            ].map((feature, index) => (
              <div key={index} className="group bg-blue-50/50 p-8 rounded-[2rem] hover:bg-white hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-blue-100">
                <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <i data-lucide={feature.icon} className="w-8 h-8"></i>
                </div>
                <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}

            {/* Wide Feature Card */}
            <div className="group bg-blue-50/50 p-8 rounded-[2rem] hover:bg-white hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-blue-100 md:col-span-2">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-16 h-16 bg-white text-blue-600 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <i data-lucide="settings" className="w-8 h-8"></i>
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl text-slate-900 mb-3">Menu & Inventory Control</h3>
                  <p className="text-slate-600 leading-relaxed">
                    Update your menu prices and availability instantly across all platforms. Manage raw material inventory based on order volume predictions to minimize waste and maximize profit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-blue-50 relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-blue-100">
            {/* Contact Info */}
            <div className="md:w-5/12 bg-slate-900 p-12 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{background: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '16px 16px'}}></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20"></div>

              <div className="relative z-10">
                <h3 className="font-heading font-bold text-3xl mb-2 text-blue-400">Partner Support</h3>
                <p className="text-slate-400 mb-8">Interested in using our billing platform? Contact our vendor onboarding team.</p>
                
                <div className="space-y-8">
                  <div className="flex items-center gap-4 group">
                    <div className="bg-slate-800 p-4 rounded-2xl text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                      <i data-lucide="mail" className="w-6 h-6"></i>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Vendor Support</p>
                      <a href="mailto:no-reply@tracknbill.in" className="font-heading font-semibold text-lg hover:text-blue-400 transition">no-reply@tracknbill.in</a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 group">
                    <div className="bg-slate-800 p-4 rounded-2xl text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                      <i data-lucide="phone" className="w-6 h-6"></i>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Helpline</p>
                      <a href="tel:+919519293603" className="font-heading font-semibold text-lg hover:text-blue-400 transition">+91 9519293603</a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group">
                    <div className="bg-slate-800 p-4 rounded-2xl text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition duration-300">
                      <i data-lucide="map-pin" className="w-6 h-6"></i>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Office</p>
                      <p className="font-heading font-semibold text-lg">Kanpur, Uttar Pradesh, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-12 pt-8 border-t border-slate-800">
                <p className="text-slate-500 text-sm mb-4">Follow us:</p>
                <div className="flex gap-4">
                  {['linkedin', 'twitter', 'facebook'].map((social, idx) => (
                    <a key={idx} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition text-white hover:-translate-y-1">
                      <i data-lucide={social} className="w-5 h-5"></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="md:w-7/12 p-12 bg-white">
              <div className="mb-8">
                <h3 className="font-heading font-bold text-2xl text-slate-800">Request a Demo</h3>
                <p className="text-slate-500">Fill the form to onboard your kitchen.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Contact Person Name</label>
                    <input type="text" required placeholder="John Doe" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Restaurant / Business Name</label>
                    <input type="text" required placeholder="Tasty Bites Pvt Ltd" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Business Email</label>
                  <input type="email" required placeholder="admin@tastybites.com" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Requirements / Daily Order Volume</label>
                  <textarea rows="4" required placeholder="We process 500+ orders daily, looking for GST invoicing solution..." className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition"></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white font-bold text-lg py-4 rounded-xl hover:bg-blue-700 hover:shadow-xl shadow-blue-500/30 transform hover:scale-[1.01] transition duration-300 flex justify-center items-center gap-2">
                  Schedule Demo <i data-lucide="calendar-check" className="w-5 h-5"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0 flex items-center gap-2">
              <div className="bg-blue-600 text-white p-1.5 rounded-lg">
                <i data-lucide="receipt-text" className="w-5 h-5"></i>
              </div>
              <div>
                <span className="font-heading font-bold text-2xl text-white">
                  Track<span className="text-blue-600">NBill</span>
                </span>
                <p className="text-xs mt-1 text-slate-500">B2B Supplier Platform</p>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-sm mb-2">© {new Date().getFullYear()} TrackNBill. All rights reserved.</p>
              <div className="flex justify-center md:justify-end gap-6 text-sm font-medium">
                <a href="https://tracknbill.in/privacy" className="hover:text-blue-400 transition">Privacy Policy</a>
                <a href="#" className="hover:text-blue-400 transition">Vendor Agreement</a>
                <a href="#" className="hover:text-blue-400 transition">Terms</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      <div className={`fixed top-24 right-6 bg-white border-l-4 border-blue-600 shadow-2xl p-4 rounded-lg transform ${toastVisible ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 z-50 flex items-center gap-3 min-w-[300px]`}>
        <div className="bg-blue-100 p-2 rounded-full text-blue-600">
          <i data-lucide="check-circle" className="w-5 h-5"></i>
        </div>
        <div>
          <h4 className="font-bold text-slate-800">Success</h4>
          <p className="text-sm text-slate-500">{toastMessage}</p>
        </div>
        <button onClick={() => setToastVisible(false)} className="ml-auto text-slate-400 hover:text-slate-600">
          <i data-lucide="x" className="w-4 h-4"></i>
        </button>
      </div>
    </>
  );
};

export default HomePage;
