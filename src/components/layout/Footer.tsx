'use client'

import React from 'react'
import Link from 'next/link'
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from 'react-icons/fa'
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline'
import Container from '@/components/ui/Container'

const quickLinks = [
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Produk & Layanan', href: '#produk' },
  { label: 'Berita', href: '#berita' },
  { label: 'Karir', href: '#karir' },
  { label: 'Hubungi Kami', href: '#kontak' },
]

const legalLinks = [
  { label: 'Kebijakan Privasi', href: '#privasi' },
  { label: 'Syarat & Ketentuan', href: '#syarat' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Sitemap', href: '#sitemap' },
]

const socialMedia = [
  { icon: <FaFacebook />, href: 'https://facebook.com', label: 'Facebook' },
  { icon: <FaTwitter />, href: 'https://twitter.com', label: 'Twitter' },
  { icon: <FaInstagram />, href: 'https://instagram.com', label: 'Instagram' },
  { icon: <FaYoutube />, href: 'https://youtube.com', label: 'YouTube' },
  { icon: <FaLinkedin />, href: 'https://linkedin.com', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-navy-900 to-navy-950 text-white">
      <Container>
        <div className="py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* About Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-navy-500 font-bold text-xl">A</span>
                </div>
                <span className="text-3xl font-bold">ASABRI</span>
              </div>
              <p className="text-white/80 mb-6 leading-relaxed text-lg max-w-md">
                PT ASABRI (Persero) adalah Badan Usaha Milik Negara yang bergerak
                di bidang asuransi sosial dan dana pensiun bagi anggota TNI, Polri,
                dan PNS Kementerian Pertahanan.
              </p>
              <div className="flex space-x-3">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-11 h-11 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 text-xl"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6">Tautan Cepat</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h3 className="text-xl font-bold mb-6">Informasi Legal</h3>
              <ul className="space-y-3">
                {legalLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-white/80 hover:text-white hover:translate-x-1 inline-block transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div className="border-t border-white/10 pt-12 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex items-start space-x-4">
                <PhoneIcon className="w-6 h-6 text-gold-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-2">Telepon</h4>
                  <p className="text-white/80">15000-43 (24 Jam)</p>
                  <p className="text-white/80">0811-7422-133</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <EnvelopeIcon className="w-6 h-6 text-gold-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-2">Email</h4>
                  <p className="text-white/80">info@asabri.co.id</p>
                  <p className="text-white/80">customer.service@asabri.co.id</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPinIcon className="w-6 h-6 text-gold-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold mb-2">Alamat</h4>
                  <p className="text-white/80">
                    Jl. Mayjen Sutoyo No.11<br />
                    Jakarta Timur 13630, Indonesia
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-white/70 text-sm text-center md:text-left">
                © {new Date().getFullYear()} PT ASABRI (Persero). All rights reserved.
              </p>
              <p className="text-white/70 text-sm text-center md:text-right">
                Designed with ❤️ for Indonesia
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}