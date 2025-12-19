'use client'
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Accordion({ title, children, isOpen, onClick }) {
    return (
        <div className="border-b border-gray-200 pb-4 mb-4">
            <button
                className="flex justify-between items-center w-full py-4 text-left focus:outline-none"
                onClick={onClick}
            >
                <span className="text-xl md:text-2xl font-medium">{title}</span>
                <span className="transform transition-transform duration-300">
                    <svg
                        className={`w-6 h-6 ${isOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                        />
                    </svg>
                </span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                    >
                        <div className="pt-2 pb-4">
                            {Array.isArray(children) ? (
                                <ul className="space-y-3">
                                    {children.map((item, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <span className="mt-1.5 w-2 h-2 bg-gray-400 rounded-full flex-shrink-0"></span>
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="text-gray-700">{children}</div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}