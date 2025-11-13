'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Container from '@/components/ui/Container'
import type { Partner } from '@/types'

const partners: Partner[] = [
  { name: 'Bank Mandiri', logo: '/images/partners/mandiri.svg', code: 'BM' },
  { name: 'BCA', logo: '/images/partners/bca.svg', code: 'BC' },
  { name: 'BNI', logo: '/images/partners/bni.svg', code: 'BN' },
  { name: 'BRI', logo: '/images/partners/bri.svg', code: 'BR' },
  { name: 'BTN', logo: '/images/partners/btn.svg', code: 'BT' },
  { name: 'CIMB Niaga', logo: '/images/partners/cimb.svg', code: 'CN' },
  { name: 'Permata Bank', logo: '/images/partners/permata.svg', code: 'PB' },
  { name: 'Danamon', logo: '/images/partners/danamon.svg', code: 'DN' },
  { name: 'Bank Syariah', logo: '/images/partners/bsi.svg', code: 'BS' },
  { name: 'Pos Indonesia', logo: '/images/partners/pos.svg', code: 'PI' },
  { name: 'Alfamart', logo: '/images/partners/alfamart.svg', code: 'AF' },
  { name: 'Indomaret', logo: '/images/partners/indomaret.svg', code: 'ID' },
  { name: 'GoPay', logo: '/images/partners/gopay.svg', code: 'GP' },
  { name: 'OVO', logo: '/images/partners/ovo.svg', code: 'OV' },
  { name: 'DANA', logo: '/images/partners/dana.svg', code: 'DA' },
]

export default function PaymentPartners() {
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
            <h2 className="section-title">Mitra Kerja Pembayaran</h2>
            <p className="section-subtitle">
              Jaringan pembayaran luas untuk kemudahan transaksi Anda
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-4">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                whileHover={{ scale: 1.05, y: -3 }}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl shadow hover:shadow-lg transition-all duration-300 p-4 flex flex-col items-center justify-center cursor-pointer border border-gray-100 group"
              >
                <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center mb-2 shadow-sm group-hover:shadow-md transition-shadow">
                  <span className="text-navy-500 font-bold text-xs">
                    {partner.code}
                  </span>
                </div>
                <p className="text-xs text-center text-gray-700 font-medium leading-tight">
                  {partner.name}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-gray-600 text-sm">
              Dan masih banyak mitra pembayaran lainnya yang tersedia
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}