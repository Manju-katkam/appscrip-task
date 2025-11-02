const Footer = () => {
  return (
    <footer className="w-full bg-black text-white">
      <div className="max-w-[1440px] mx-auto px-32 py-20">
        <div className="grid grid-cols-4 gap-16 mb-16">
          {/* Column 1 - About */}
          <div>
            <h3 className="text-[24.71px] font-bold mb-12">mettā muse</h3>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-[18px] font-normal hover:underline">About Us</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">Stories</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">Artisans</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">Boutiques</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">Contact Us</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">EU Compliances Docs</a></li>
            </ul>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-[20px] font-bold uppercase mb-12">Quick Links</h3>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-[18px] font-normal hover:underline">Orders & Shipping</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">Join/Login as a Seller</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">Payment & Pricing</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">Return & Refunds</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">FAQs</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="text-[18px] font-normal hover:underline">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Column 3 - Contact & Subscribe */}
          <div>
            <h3 className="text-[20px] font-bold uppercase mb-4">CONTACT US</h3>
            <div className="mb-8">
              <p className="text-[16px] font-normal mb-1">+44 221 133 5360</p>
              <p className="text-[16px] font-normal">customercare@mettamuse.com</p>
            </div>

            <div className="mb-8">
              <h3 className="text-[20px] font-bold uppercase mb-4">Be the first to know</h3>
              <p className="text-[16px] font-normal mb-4">
                Sign up for updates from mettā muse.
              </p>
              <div className="flex gap-0">
                <input 
                  type="email" 
                  placeholder="Enter your e-mail..."
                  className="px-6 py-3.5 bg-white text-text-tertiary text-[18px] font-normal w-[384px] h-[47px]"
                />
                <button className="px-6 py-3.5 bg-black border border-white border-opacity-30 text-white text-[18px] font-medium uppercase w-[184px] h-[48px] rounded-[5px]">
                  Subscribe
                </button>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-[20px] font-bold uppercase mb-4">Currency</h3>
              <div className="flex items-center gap-[5px]">
                <div className="w-[45.6px] h-[24px] rounded-full bg-red-600"></div>
                <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                  <path d="M3 0L3.6 2.1L5.7 2.1L4.05 3.45L4.65 5.55L3 4.2L1.35 5.55L1.95 3.45L0.3 2.1L2.4 2.1L3 0Z" fill="#FFFFFF"/>
                </svg>
                <span className="text-[16px] font-bold text-white">USD</span>
              </div>
              <p className="text-[12px] font-normal text-white mt-2 max-w-[447px]">
                Transactions will be completed in Euros and a currency reference is available on hover.
              </p>
            </div>
          </div>

          {/* Column 4 - Follow Us */}
          <div>
            <h3 className="text-[20px] font-bold uppercase mb-12">Follow Us</h3>
            <div className="flex gap-3 mb-12">
              {/* Social Media Icons - Placeholder */}
              <div className="w-8 h-8 bg-white rounded"></div>
              <div className="w-8 h-8 bg-white rounded"></div>
              <div className="w-8 h-8 bg-white rounded"></div>
              <div className="w-8 h-8 bg-white rounded"></div>
            </div>

            <div>
              <h3 className="text-[20px] font-bold mb-4">mettā muse Accepts</h3>
              {/* Payment Icons - Placeholder */}
              <div className="flex flex-wrap gap-2">
                <div className="w-14 h-9 bg-white rounded"></div>
                <div className="w-14 h-9 bg-white rounded"></div>
                <div className="w-14 h-9 bg-white rounded"></div>
                <div className="w-14 h-9 bg-white rounded"></div>
                <div className="w-14 h-9 bg-white rounded"></div>
                <div className="w-14 h-9 bg-white rounded"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] bg-white border-t border-white mb-8"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-[14px] font-normal">
            Copyright © 2023 mettamuse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
