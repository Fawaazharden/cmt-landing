"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-16 lg:py-20 bg-white border-t border-zinc-200">
      <div className="container-main">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-emerald-500 flex items-center justify-center">
                <span className="text-white font-bold">CA</span>
              </div>
              <span className="font-bold text-zinc-900 text-lg">Comment Assistant</span>
            </Link>
            <p className="text-zinc-500 leading-relaxed">
              Free AI-powered reply tool for Twitter/X. 
              <br />A product by Nodott.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-bold text-zinc-900 mb-5">Product</h4>
            <div className="space-y-4">
              <Link href="#features" className="block text-zinc-500 hover:text-zinc-900 transition-colors">
                Features
              </Link>
              <Link href="#how-it-works" className="block text-zinc-500 hover:text-zinc-900 transition-colors">
                How it Works
              </Link>
              <Link href="#pricing" className="block text-zinc-500 hover:text-zinc-900 transition-colors">
                Pricing
              </Link>
              <Link href="#faq" className="block text-zinc-500 hover:text-zinc-900 transition-colors">
                FAQ
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-zinc-900 mb-5">Company</h4>
            <div className="space-y-4">
              <Link href="https://nodott.com" target="_blank" className="block text-zinc-500 hover:text-zinc-900 transition-colors">
                Nodott
              </Link>
              <Link href="https://twitter.com/nodott" target="_blank" className="block text-zinc-500 hover:text-zinc-900 transition-colors">
                Twitter
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold text-zinc-900 mb-5">Legal</h4>
            <div className="space-y-4">
              <Link href="/privacy" className="block text-zinc-500 hover:text-zinc-900 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block text-zinc-500 hover:text-zinc-900 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-10 border-t border-zinc-100 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500">
            © {new Date().getFullYear()} Nodott. All rights reserved.
          </p>
          <Link 
            href="https://twitter.com/nodott" 
            target="_blank" 
            className="text-zinc-400 hover:text-zinc-600 transition-colors"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </Link>
        </div>
      </div>
    </footer>
  );
}
