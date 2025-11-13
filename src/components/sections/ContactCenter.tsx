'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline'
import { FaWhatsapp } from 'react-icons/fa'
import Container from '@/components/ui/Container'
import Card from '@/components/ui/Card'
import type { ContactInfo } from '@/types'

const contacts: ContactInfo[] = [
  {
    icon: <PhoneIcon className="w-8 h-8" />,
    title: 'Call Center Utama',
    value: '15000-43',
    subtitle: '24 JAM NONSTOP',
    color: 'bg-navy-500',
  },
  {
    icon: <FaWhatsapp className="w-8 h-8" />,
    title: 'WhatsApp',
    value: '0812-8237-1519',
    subtitle: 'Chat dengan kami',
    color: 'bg-green-600',
  },
  {
    icon: <PhoneIcon className="w-8 h-8" />,
    title: 'Telepon',
    value: '0811-7422-133',
    subtitle: '021-1921-0801',
    color: 'bg-primary-500',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function ContactCenter() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <Container>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Contact Center</h2>
            <p className="section-subtitle">
              Hubungi kami untuk informasi lebih lanjut dan bantuan
            </p>
          </motion.div>

          {/* Contact Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            {contacts.map((contact, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="p-8 text-center hover:scale-105">
                  <div
                    className={`${contact.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-4 mx-auto shadow-lg`}
                  >
                    {contact.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {contact.title}
                  </h3>
                  <p className="text-3xl font-bold text-navy-500 mb-1">
                    {contact.value}
                  </p>
                  <p className="text-sm text-gray-600">{contact.subtitle}</p>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-navy-500 to-navy-700 rounded-3xl p-8 md:p-12 text-white shadow-2xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <EnvelopeIcon className="w-8 h-8 text-gold-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-xl mb-3">Email</h4>
                  <p className="text-white/90 mb-1">info@asabri.co.id</p>
                  <p className="text-white/90">customer.service@asabri.co.id</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPinIcon className="w-8 h-8 text-gold-500 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-xl mb-3">Alamat Kantor Pusat</h4>
                  <p className="text-white/90">
                    Jl. Mayjen Sutoyo No.11, Jakarta Timur 13630, Indonesia
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}