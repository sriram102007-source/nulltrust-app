/**
 * Hero Component
 * Landing page hero section
 */

import Link from 'next/link';
import Button from './Button';

export default function Hero() {
  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-b from-stone-50 to-white px-6">
      <div className="max-w-2xl mx-auto text-center">
        <div className="mb-8">
          <div className="inline-block mb-4">
            <div className="w-16 h-16 bg-maroon-500 rounded-2xl flex items-center justify-center">
              <span className="text-3xl font-bold text-white">NT</span>
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-6xl font-bold text-stone-900 mb-4 tracking-tight">
          <span className="text-maroon-500">Never Trust.</span>
          <br />
          Always Verify.
        </h1>

        <p className="text-xl text-stone-600 mb-8 leading-relaxed">
          Enterprise-grade zero-trust security platform. Verify every access
          request, control every connection, secure every interaction.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/login">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/contacts">
            <Button variant="outline" size="lg">
              View Contacts
            </Button>
          </Link>
        </div>

        {/* Trust Principles */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: '🔐', title: 'Zero-Trust', desc: 'Trust nothing, verify everything' },
            { icon: '🛡️', title: 'Secure First', desc: 'Security by design, always' },
            { icon: '✓', title: 'Always Verify', desc: 'Continuous verification flow' },
          ].map((item) => (
            <div key={item.title} className="pt-4">
              <p className="text-3xl mb-2">{item.icon}</p>
              <h3 className="font-semibold text-stone-900">{item.title}</h3>
              <p className="text-sm text-stone-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
