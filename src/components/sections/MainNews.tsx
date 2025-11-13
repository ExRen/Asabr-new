"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import type { NewsItem } from "@/types";

const news: NewsItem[] = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070",
    title: "SOSIALISASI PERATURAN TENTANG KLAIM DANA PENSIUN",
    date: "2025-10-15",
    category: "Berita Utama",
    excerpt:
      "ASABRI mengadakan sosialisasi peraturan baru mengenai prosedur klaim dana pensiun untuk seluruh peserta.",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?q=80&w=2073",
    title: "WORKSHOP PENINGKATAN PELAYANAN KEPADA PESERTA",
    date: "2025-10-12",
    category: "Event",
    excerpt:
      "Workshop bertujuan meningkatkan kualitas pelayanan kepada peserta ASABRI di seluruh Indonesia.",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070",
    title: "MODERNISASI SISTEM PELAYANAN DIGITAL ASABRI",
    date: "2025-10-08",
    category: "Teknologi",
    excerpt:
      "Peluncuran sistem digital terbaru untuk memudahkan akses layanan ASABRI secara online.",
  },
];

export default function MainNews() {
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
            <h2 className="section-title">Berita Utama</h2>
            <p className="section-subtitle">
              Informasi terkini seputar program dan kegiatan ASABRI
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {news.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group cursor-pointer overflow-hidden h-full flex flex-col">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-gold-500 text-navy-500 px-4 py-1.5 rounded-full text-xs font-bold shadow-lg">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center text-sm text-gray-500 mb-3">
                      <CalendarIcon className="w-4 h-4 mr-2" />
                      {new Date(item.date).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </div>
                    <h3 className="text-xl font-bold text-navy-500 mb-3 group-hover:text-navy-600 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mb-4 flex-1 line-clamp-3">
                      {item.excerpt}
                    </p>
                    <button className="text-navy-500 font-semibold hover:text-navy-600 flex items-center group/btn">
                      Baca Selengkapnya
                      <ArrowRightIcon className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Button variant="secondary" size="lg">
              Lihat Semua Berita
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
