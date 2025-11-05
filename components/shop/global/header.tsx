"use client";
import Link from "next/link";
import Image from "next/image";
import UserIcon from "../svgs/user";
import CartIcon from "../svgs/cart";
import WhatsappIcon from "../svgs/whatsapp";
import { MagnifyingGlassIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const navigation = [
        {
            label: 'Shop',
            href: '/shop'
        },
        {
            label: 'Wine',
            href: '/wine'
        },
        {
            label: 'Wine Lounge',
            href: '/wine-lounge'
        },
        {
            label: 'Spirits & Beers',
            href: '/spirits-and-beers'
        },
        {
            label: 'Mixers',
            href: '/mixers'
        },
        {
            label: 'Gifting',
            href: '/gifting'
        },
        {
            label: 'Tastings',
            href: '/tastings'
        },
        {
            label: 'Events',
            href: '/events'
        },
        {
            label: 'Exclusive Offers',
            href: '/exclusive-offers'
        },
        {
            label: 'Blog',
            href: '/blog'
        }
    ]
    return (
        <header>
            {/* Mobile Top Bar - WhatsApp Contact & Search */}
            <div className="md:hidden bg-shop-gradient bg-opacity-90 py-2">
                <div className="shop-container">
                    <div className="flex items-center justify-between">
                        {/* WhatsApp Contact */}
                        <Link href="/" className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity">
                            <WhatsappIcon />
                            <div className="flex flex-col">
                                <span className="font-normal text-sm">WhatsApp:</span>
                                <span className="font-bold text-base">0700004499</span>
                            </div>
                        </Link>

                        {/* Mobile Search Button */}
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="text-white hover:opacity-80 transition-opacity"
                        >
                            <MagnifyingGlassIcon className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>

            {/* top header */}
            <div>
                <div className="shop-container">
                    <div className="flex items-center justify-between py-2.5">
                        {/* Logo */}
                        <Link href="/" className="shrink-0">
                            <Image src="/images/logo.png" alt="logo" width={67} height={60} className="w-auto h-12 md:h-15" />
                        </Link>

                        {/* Desktop Search */}
                        <label htmlFor="search" className="hidden md:flex items-center gap-2 border-2 border-shop-primary rounded-full px-4 py-2 flex-1 max-w-[500px] mx-4">
                            <input type="text" id="search" placeholder="Search" className="w-full outline-none" />
                            <button className="text-white bg-shop-gradient rounded-full p-2">
                                <MagnifyingGlassIcon className="w-6 h-6" />
                            </button>
                        </label>

                        {/* Desktop Actions */}
                        <div className="hidden md:flex items-center gap-4 lg:gap-8">
                            <Link href="https://wa.me/0700004499" className="flex items-center gap-2">
                                <WhatsappIcon />
                                <div className="flex flex-col text-sm lg:text-lg leading-6">
                                    <span className="font-normal text-[#888682]">WhatsApp:</span>
                                    <span className="font-bold text-[#262329]">0700004499</span>
                                </div>
                            </Link>
                            <Link href="/auth/login" className="hover:opacity-80 transition-opacity">
                                <UserIcon />
                            </Link>
                            <button
                                onClick={() => setIsCartOpen(true)}
                                className="hover:opacity-80 transition-opacity"
                            >
                                <CartIcon />
                            </button>
                        </div>

                        {/* Mobile Actions */}
                        <div className="flex md:hidden items-center gap-3">
                            <Link href="/auth/login" className="hover:opacity-80 transition-opacity">
                                <UserIcon />
                            </Link>
                            <button
                                onClick={() => setIsCartOpen(true)}
                                className="hover:opacity-80 transition-opacity"
                            >
                                <CartIcon />
                            </button>
                            <button
                                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                className="hover:opacity-80 transition-opacity"
                            >
                                {isMobileMenuOpen ? (
                                    <XMarkIcon className="w-6 h-6" />
                                ) : (
                                    <Bars3Icon className="w-6 h-6" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Mobile Search Bar */}
                    <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${isSearchOpen ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="py-3 border-t border-gray-200">
                            <label htmlFor="mobile-search" className="flex items-center gap-2 border-2 border-shop-primary rounded-full px-4 py-2">
                                <input
                                    type="text"
                                    id="mobile-search"
                                    placeholder="Search"
                                    className="w-full outline-none"
                                    autoFocus={isSearchOpen}
                                />
                                <button className="text-white bg-shop-gradient rounded-full p-2">
                                    <MagnifyingGlassIcon className="w-5 h-5" />
                                </button>
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block bg-shop-gradient opacity-90">
                <div className="shop-container">
                    <nav>
                        <ul className="flex justify-center items-center lg:gap-[50px] py-5">
                            {
                                navigation.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            className="text-white text-lg font-semibold hover:opacity-80 transition-opacity"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))
                            }
                        </ul>
                    </nav>
                </div>
            </div>

            {/* Mobile Navigation Overlay */}
            <div className={`md:hidden fixed inset-0 z-50 bg-black transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsMobileMenuOpen(false)}>
                <div className={`fixed left-0 top-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div className="p-6">
                        {/* Mobile Menu Header */}
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-xl font-bold text-gray-900">Menu</h2>
                            <button
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="hover:opacity-80 transition-opacity"
                            >
                                <XMarkIcon className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Mobile Navigation */}
                        <nav>
                            <ul className="space-y-2">
                                {
                                    navigation.map((item) => (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                className="block text-gray-900 text-lg font-semibold py-3 px-2 rounded-lg hover:bg-shop-gradient hover:bg-opacity-10 hover:text-shop-primary transition-all duration-200"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                {item.label}
                                            </Link>
                                        </li>
                                    ))
                                }
                            </ul>
                        </nav>
                    </div>
                </div>
            </div>

            {/* Cart Drawer */}
            <div className={`fixed inset-0 z-50 transition-all duration-300 ease-in-out ${isCartOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-black/80"
                    onClick={() => setIsCartOpen(false)}
                ></div>

                {/* Cart Drawer */}
                <div className={`absolute right-0 top-0 h-full w-full max-w-[350px] bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                    <div className="flex flex-col h-full">
                        {/* Cart Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-900">Shopping Cart</h2>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="hover:opacity-80 transition-opacity"
                            >
                                <XMarkIcon className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Cart Content */}
                        <div className="flex-1 overflow-y-auto p-6">
                            {/* Empty Cart State */}
                            <div className="flex flex-col items-center justify-center h-full text-center">
                                <CartIcon className="w-16 h-16 text-gray-300 mb-4" />
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Your cart is empty</h3>
                                <p className="text-gray-500 mb-6">Add some items to get started</p>
                                <button
                                    onClick={() => setIsCartOpen(false)}
                                    className="bg-shop-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                                >
                                    Continue Shopping
                                </button>
                            </div>

                            {/* Cart Items would go here */}
                            {/* <div className="space-y-4">
                                Cart items will be rendered here
                            </div> */}
                        </div>

                        {/* Cart Footer */}
                        <div className="border-t border-gray-200 p-6">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg font-semibold text-gray-900">Total:</span>
                                <span className="text-lg font-bold text-gray-900">$0.00</span>
                            </div>
                            <button className="w-full bg-shop-gradient text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header;