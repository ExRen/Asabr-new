'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
    DocumentTextIcon,
    DocumentChartBarIcon,
    ChatBubbleLeftRightIcon,
} from '@heroicons/react/24/outline'
import Container from '@/components/ui/Container'
import type { ServiceCard } from '@/types'

const services: ServiceCard[] = [
    {
        icon: <DocumentTextIcon className="w-12 h-12" />,
        title: 'Formulir Pelayanan',
        description: 'Akses formulir layanan ASABRI dengan mudah dan cepat',
        color: 'from-blue-600 to-blue-800',
        href: '#formulir',
    },
    {
        icon: <DocumentChartBarIcon className="w-12 h-12" />,
        title: 'Formulir Pajak',
        description: 'Download formulir pajak dan dokumen terkait',
        color: 'from-indigo-600 to-indigo-800',
        href: '#pajak',
    },
    {
        icon: <ChatBubbleLeftRightIcon className="w-12 h-12" />,
        title: 'Pengaduan Pelanggan',
        description: 'Sampaikan keluhan dan saran Anda kepada kami',
        color: 'from-purple-600 to-purple-800',
        href: '#pengaduan',
    },
]

export default function QuickAccess() {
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
                        <h2 className="section-title">Akses Cepat</h2>
                        <p className="section-subtitle">
                            Layanan digital untuk kemudahan akses informasi dan transaksi Anda
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <motion.a
                                key={index}
                                href={service.href}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className={`bg-gradient-to-br ${service.color} rounded-3xl p-8 text-white cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 group`}
                            >
                                <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                                <p className="text-white/90 mb-6 leading-relaxed">
                                    {service.description}
                                </p>
                                <div className="flex items-center text-white font-semibold group-hover:translate-x-2 transition-transform duration-300">
                                    Akses Sekarang
                                    <svg
                                        className="w-5 h-5 ml-2"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                                        />
                                    </svg>
                                </div>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </Container>
        </section>
    )
}