'use client'
import React, { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

export default function Forma() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    phone: "+998",
    message: ""
  });
  const [showMessage, setShowMessage] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatPhoneNumber = (value) => {
    // Remove all non-digits except the leading +
    let cleaned = value.replace(/[^\d+]/g, '');

    // Ensure it starts with +998
    if (!cleaned.startsWith('+998')) {
      cleaned = '+998';
    }

    // Remove +998 to work with just the numbers
    let numbers = cleaned.slice(4);

    // Limit to 9 digits after +998
    numbers = numbers.slice(0, 9);

    // Format: +998 (XX) XXX-XX-XX
    let formatted = '+998';
    if (numbers.length > 0) {
      formatted += ' (' + numbers.slice(0, 2);
    }
    if (numbers.length >= 2) {
      formatted += ') ' + numbers.slice(2, 5);
    }
    if (numbers.length >= 5) {
      formatted += '-' + numbers.slice(5, 7);
    }
    if (numbers.length >= 7) {
      formatted += '-' + numbers.slice(7, 9);
    }

    return formatted;
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData(prev => ({ ...prev, phone: formatted }));
  };

  const handlePhoneFocus = (e) => {
    if (e.target.value === '') {
      setFormData(prev => ({ ...prev, phone: '+998' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!agreed) {
      toast.error(t('Please agree to the privacy policy') || 'Пожалуйста, согласитесь с политикой конфиденциальности');
      return;
    }

    // Clean phone number (remove formatting)
    const cleanPhone = formData.phone.replace(/[\s()-]/g, '');

    if (cleanPhone.length < 13) {
      toast.error(t('Please enter a valid phone number') || 'Пожалуйста, введите правильный номер телефона');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name,
        phone: cleanPhone,
        ...(showMessage && formData.message && { message: formData.message })
      };

      const response = await fetch('https://ber.firepole.ru/api/contact-forms/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        toast.success(t('Form submitted successfully!') || 'Форма успешно отправлена!');
        setFormData({
          name: "",
          phone: "+998",
          message: ""
        });
        setAgreed(false);
        setShowMessage(false);
      } else {
        toast.error(t('Error submitting form. Please try again.') || 'Ошибка отправки формы. Попробуйте снова.');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      toast.error(t('Error submitting form. Please try again.') || 'Ошибка отправки формы. Попробуйте снова.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="my-20 flex flex-col items-center justify-center py-8 bg-[#FBFBFB] max-md:my-14">
      <div className="max-w-[704px] mx-auto max-md:px-8 w-full">
        <h2 className="text-[60px] mb-4 font-medium text-nowrap text-center max-md:text-2xl ">
          {t('Project Example')}
        </h2>
        <p className="text-2xl mb-4 max-md:text-[16px] text-center max-md:w-[200px] max-md:mx-auto">
          {t('Fill out the form and we will contact you')}
        </p>

        <form onSubmit={handleSubmit}>
          {/* Name Input */}
          <input
            type="text"
            placeholder={t('Name') || 'Имя'}
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            required
            className="text-black placeholder:text-[#989898] py-2 px-0.5 w-full border-b-1 border-black mb-6 bg-transparent focus:outline-none focus:border-b-2 transition-all"
          />

          {/* Phone Input with Mask */}
          <input
            type="tel"
            placeholder="+998 (XX) XXX-XX-XX"
            value={formData.phone}
            onChange={handlePhoneChange}
            onFocus={handlePhoneFocus}
            required
            className="text-black placeholder:text-[#989898] py-2 px-0.5 w-full border-b-1 border-black mb-6 bg-transparent focus:outline-none focus:border-b-2 transition-all"
          />

          {/* Show Message Button */}
          {!showMessage && (
            <motion.button
              type="button"
              onClick={() => setShowMessage(true)}
              className="text-[#989898] hover:text-black text-sm mb-6 underline transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {t('Send Message') || 'Отправить сообщение'}
            </motion.button>
          )}

          {/* Message Textarea - Animated */}
          <AnimatePresence>
            {showMessage && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.3 }}
              >
                <textarea
                  placeholder={t('Your Message') || 'Ваше сообщение'}
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  rows={4}
                  className="text-black placeholder:text-[#989898] py-2 px-0.5 w-full border-b-1 border-black bg-transparent focus:outline-none focus:border-b-2 transition-all resize-none"
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Status Messages - REMOVED */}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center h-[56px] max-md:h-[48px] justify-center cursor-pointer gap-2 p-2 bg-[#000000] text-white rounded-[15px] w-full disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            <span>{isSubmitting ? (t('Sending...') || 'Отправка...') : t('Get')}</span>
          </button>

          {/* Checkbox Agreement */}
          <div className="flex mt-6 gap-4 md:items-center max-md:gap-2">
            <input
              type="checkbox"
              name="check"
              id="check"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="w-6 h-6 accent-black cursor-pointer"
            />
            <label htmlFor="check" className="cursor-pointer max-md:text-sm text-gray-700">
              {t('QuaterText')}
              <Link href="/privacy-policy" className="font-medium hover:underline text-black">
                {t('FullText')}
              </Link>
            </label>
          </div>
        </form>
      </div>
    </div>
  );
}