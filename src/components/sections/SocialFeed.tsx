'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa'
import Container from '@/components/ui/Container'
import Card from '@/components/ui/Card'
import type { SocialFeed } from '@/types'

const socialFeeds: SocialFeed[] = [
  {
    platform: 'Facebook',
    icon: <FaFacebook className="text-5xl" />,
    color: 'bg-blue-600',
    posts: 'Lihat Postingan Terbaru',
    href: 'https://facebook.com',
  },
  {
    platform: 'Twitter',
    icon: <FaTwitter className="text-5xl" />,
    color: 'bg-sky-500',
    posts: 'Update Terkini',
    href: 'https://twitter.com',
  },
  {
    platform: 'Instagram',
    icon: <FaInstagram className="text-5xl" />,
    color: 'bg-pink-600',
    posts: 'Galeri Foto & Video',
    href: 'https://instagram.com',
  },
]

export default function SocialFeed() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Social Media Feed</h2>
            <p className="section-subtitle">
              Ikuti kami di media sosial untuk update terbaru
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {socialFeeds.map((feed, index) => (
              <motion.a
                key={index}
                href={feed.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="overflow-hidden">
                  <div
                    className={`${feed.color} p-6 text-white flex items-center justify-between`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="transform hover:scale-110 transition-transform">
                        {feed.icon}
                      </div>
                      <span className="font-bold text-2xl">{feed.platform}</span>
                    </div>
                  </div>
                  <div className="p-8 bg-gradient-to-br from-gray-50 to-gray-100 h-72 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl text-gray-300 mb-6 opacity-50">
                        {feed.icon}
                      </div>
                      <p className="text-gray-600 font-medium text-lg">
                        {feed.posts}
                      </p>
                      <button className="mt-4 text-navy-500 font-semibold hover:underline">
                        Kunjungi →
                      </button>
                    </div>
                  </div>
                </Card>
              </motion.a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}