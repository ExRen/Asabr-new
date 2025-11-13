'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Dialog } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import Container from '@/components/ui/Container'
import type { NavItem } from '@/types'

const navigation: NavItem[] = [
    { label: 'Formulir', href: '#formulir' },
    { label: 'Profil Perusahaan', href: '#profil' },
    { label: 'Produk Persyaratan', href: '#produk' },
    { label: 'Publikasi', href: '#publikasi' },
    { label: 'Produk Hukum', href: '#hukum' },
    { label: 'Tata Kelola', href: '#tata-kelola' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Keterbukaan Informasi', href: '#informasi' },
]

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header
            className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white shadow-lg py-2'
                    : 'bg-white/95 backdrop-blur-sm py-4'
                }`}
        >
            <Container>
                <nav className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="relative w-12 h-12 bg-navy-500 rounded-xl flex items-center justify-center group-hover:bg-navy-600 transition-colors">
                            <Image
                                src="public/images/logo/logo_asa.svg"
                                alt="ASABRI"
                                fill
                                className="object-contain"
                            />
                            {/* Replace with actual logo */}
                            <span className="text-white font-bold text-xl">A</span>
                        </div>
                        <span className="text-2xl font-bold text-navy-500 group-hover:text-navy-600 transition-colors">
                            ASABRI
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden xl:flex items-center space-x-1">
                        {navigation.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-navy-500 hover:bg-navy-50 rounded-lg transition-all duration-200"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        type="button"
                        className="xl:hidden inline-flex items-center justify-center rounded-lg p-2 text-navy-500 hover:bg-navy-50"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                    </button>
                </nav>
            </Container>

            {/* Mobile menu */}
            <Dialog
                as="div"
                className="xl:hidden"
                open={mobileMenuOpen}
                onClose={setMobileMenuOpen}
            >
                <div className="fixed inset-0 z-50" />
                <Dialog.Panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-navy-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold">A</span>
                            </div>
                            <span className="text-xl font-bold text-navy-500">ASABRI</span>
                        </Link>
                        <button
                            type="button"
                            className="-m-2.5 rounded-md p-2.5 text-gray-700"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                        </button>
                    </div>
                    <div className="mt-6 flow-root">
                        <div className="-my-6 divide-y divide-gray-500/10">
                            <div className="space-y-2 py-6">
                                {navigation.map((item) => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-navy-50"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                </Dialog.Panel>
            </Dialog>
        </header>
    )
}