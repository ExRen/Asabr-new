'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import type { Partner } from '@/types'

const stakeholders: Partner[] = [
  { name: 'Kementerian Pertahanan', logo: '/images/logo/kemhan.svg', code: 'KP' },
  { name: 'TNI', logo: '/images/logo/tni.svg', code: 'TNI' },
  { name: 'POLRI', logo: '/images/logo/polri.svg', code: 'PR' },
  { name: 'Kementerian Keuangan', logo: '/images/logo/kemenkeu.svg', code: 'KK' },
  { name: 'OJK', logo: '/images/logo/ojk.svg', code: 'OJK' },
  { name: 'BPK', logo: '/images/logo/bpk.svg', code: 'BPK' },
  { name: 'BPKP', logo: '/images/logo/bpkp.svg', code: 'BP' },
  { name: 'Kemenkumham', logo: '/images/logo/kemenkumham.svg', code: 'KH' },
]

export default function Stakeholders() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <Container>
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title">Stakeholder</h2>
            <p className="section-subtitle">
              Mitra strategis dalam menjalankan tugas dan tanggung jawab
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {stakeholders.map((stakeholder, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col items-center justify-center cursor-pointer group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-navy-500 to-navy-700 rounded-2xl flex items-center justify-center mb-3 group-hover:from-navy-600 group-hover:to-navy-800 transition-all duration-300 shadow-lg">
                  <span className="text-white font-bold text-sm">
                    {stakeholder.code}
                  </span>
                </div>
                <p className="text-xs text-center text-gray-700 font-medium leading-tight">
                  {stakeholder.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}