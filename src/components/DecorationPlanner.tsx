import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  Download,
} from 'lucide-react';
import { businessConfig, isValidWhatsAppNumber } from '../config/BusinessConfig';
import { translations } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

export interface PlannerPrefill {
  eventType?: string;
  style?: string;
}

interface DecorationPlannerProps {
  prefill?: PlannerPrefill;
}

interface PlannerFormState {
  eventTypeIdx: number | null;
  eventDate: string;
  guestCountIdx: number | null;
  decorationStyleIdx: number | null;
  fullName: string;
  phone: string;
  venue: string;
  requirements: string;
  inspirationLink: string;
}

export const DecorationPlanner: React.FC<DecorationPlannerProps> = ({ prefill }) => {
  const { t, isRTL } = useLanguage();
  const shouldReduceMotion = useReducedMotion();

  const [step, setStep] = useState(0); // 0..4
  const [error, setError] = useState<string>('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [icsNotice, setIcsNotice] = useState(false);

  const [form, setForm] = useState<PlannerFormState>({
    eventTypeIdx: null,
    eventDate: '',
    guestCountIdx: null,
    decorationStyleIdx: null,
    fullName: '',
    phone: '',
    venue: '',
    requirements: '',
    inspirationLink: '',
  });

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => {
      let nextEventIdx = prev.eventTypeIdx;
      let nextStyleIdx = prev.decorationStyleIdx;

      if (prefill.eventType) {
        const idx = translations.en.planner.eventTypes.findIndex(
          (item) => item.toLowerCase() === prefill.eventType?.toLowerCase()
        );
        if (idx !== -1) nextEventIdx = idx;
      }

      if (prefill.style) {
        const idx = translations.en.planner.plannerStyles.findIndex(
          (item) => item.toLowerCase() === prefill.style?.toLowerCase()
        );
        if (idx !== -1) nextStyleIdx = idx;
      }

      return {
        ...prev,
        eventTypeIdx: nextEventIdx,
        decorationStyleIdx: nextStyleIdx,
      };
    });
    setSubmitted(false);
  }, [prefill]);

  const totalSteps = 5;
  const progressPercent = ((step + 1) / totalSteps) * 100;
  const whatsappConfigured = isValidWhatsAppNumber(businessConfig.contact.whatsappNumber);
  const todayIso = new Date().toISOString().split('T')[0];

  const selectedEventEn =
    form.eventTypeIdx !== null ? translations.en.planner.eventTypes[form.eventTypeIdx] : '';
  const selectedGuestsEn =
    form.guestCountIdx !== null ? translations.en.planner.guestCounts[form.guestCountIdx] : '';
  const selectedStyleEn =
    form.decorationStyleIdx !== null
      ? translations.en.planner.plannerStyles[form.decorationStyleIdx]
      : '';

  const validateCurrentStep = (): boolean => {
    setError('');
    if (step === 0 && form.eventTypeIdx === null) {
      setError(t.planner.validation.selectEventType);
      return false;
    }
    if (step === 1 && !form.eventDate) {
      setError(t.planner.validation.selectEventDate);
      return false;
    }
    if (step === 2 && form.guestCountIdx === null) {
      setError(t.planner.validation.selectGuestCount);
      return false;
    }
    if (step === 3 && form.decorationStyleIdx === null) {
      setError(t.planner.validation.selectStyle);
      return false;
    }
    if (step === 4) {
      if (!form.fullName.trim()) {
        setError(t.planner.validation.enterName);
        return false;
      }
      if (!form.phone.trim() || form.phone.replace(/[^\d]/g, '').length < 7) {
        setError(t.planner.validation.enterPhone);
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    if (step < totalSteps - 1) {
      setStep((prev) => prev + 1);
    } else {
      setSubmitted(true);
    }
  };

  const handlePrevious = () => {
    setError('');
    if (submitted) {
      setSubmitted(false);
      return;
    }
    if (step > 0) {
      setStep((prev) => prev - 1);
    }
  };

  const formattedMessage = [
    `Assalam-o-Alaikum Mani Decor!`,
    `I would like to inquire about event decoration:`,
    ``,
    `• Event Type: ${selectedEventEn || 'Not specified'}`,
    `• Event Date: ${form.eventDate || 'Not specified'}`,
    `• Estimated Guests: ${selectedGuestsEn || 'Not specified'}`,
    `• Decoration Style: ${selectedStyleEn || 'Not specified'}`,
    `• Name: ${form.fullName || 'Not specified'}`,
    `• Phone: ${form.phone || 'Not specified'}`,
    form.venue ? `• City / Venue: ${form.venue}` : null,
    form.requirements ? `• Requirements: ${form.requirements}` : null,
    form.inspirationLink ? `• Inspiration Link: ${form.inspirationLink}` : null,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const handleDownloadICS = () => {
    if (!form.eventDate) return;
    const dateDigits = form.eventDate.replace(/-/g, '');
    const startDt = `${dateDigits}T180000`;
    const endDt = `${dateDigits}T230000`;
    const summary = `Mani Decor Inquiry — ${selectedEventEn || 'Event Decoration'}`;
    const description = [
      `Event Type: ${selectedEventEn}`,
      `Decoration Style: ${selectedStyleEn}`,
      `Guest Count: ${selectedGuestsEn}`,
      form.venue ? `Venue: ${form.venue}` : '',
      form.requirements ? `Notes: ${form.requirements}` : '',
    ]
      .filter(Boolean)
      .join('\\n');

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Mani Decor//Event Decoration Planner//EN',
      'BEGIN:VEVENT',
      `UID:mani-decor-${dateDigits}-${Date.now()}@manidecor`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
      `DTSTART:${startDt}`,
      `DTEND:${endDt}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${description}`,
      form.venue ? `LOCATION:${form.venue}` : '',
      'END:VEVENT',
      'END:VCALENDAR',
    ]
      .filter(Boolean)
      .join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mani-decor-${(selectedEventEn || 'event').toLowerCase().replace(/\s+/g, '-')}-${dateDigits}.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setIcsNotice(true);
    window.setTimeout(() => setIcsNotice(false), 3500);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const PrevIcon = isRTL ? ArrowRight : ArrowLeft;
  const NextIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section id="planner" className="bg-[#F6F4EF] py-20 sm:py-28 px-5 sm:px-8 border-b border-[#E5E2DA]">
      <div className="max-w-[960px] mx-auto">
        <div className="text-center mb-12">
          <p
            className={`text-xs font-medium text-[#B8963E] mb-3 ${
              isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.24em]'
            }`}
          >
            {t.planner.eyebrow}
          </p>
          <h2
            className={`font-display font-medium text-[#0A0A0A] text-balance ${
              isRTL ? 'font-urdu text-3xl sm:text-4xl leading-[1.8]' : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.planner.heading}
          </h2>
          <p
            className={`mt-4 max-w-[640px] mx-auto text-[#6B6B6B] leading-relaxed ${
              isRTL ? 'font-urdu text-base leading-[2.2]' : 'text-[15px] sm:text-base'
            }`}
          >
            {t.planner.subheading}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E5E2DA] p-6 sm:p-10 md:p-12">
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span
                className={`text-xs font-medium text-[#B8963E] tabular-nums ${
                  isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.18em]'
                }`}
              >
                {t.planner.stepOf} {step + 1} / {totalSteps}
              </span>
              <span className={`text-sm font-medium text-[#0A0A0A] ${isRTL ? 'font-urdu' : ''}`}>
                {t.planner.steps[step]}
              </span>
            </div>

            <div
              className="w-full h-1 bg-[#E5E2DA] overflow-hidden"
              role="progressbar"
              aria-valuenow={Math.round(progressPercent)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <motion.div
                className="h-full bg-[#B8963E]"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <div className="hidden sm:grid grid-cols-5 gap-2 mt-4">
              {t.planner.steps.map((label, idx) => {
                const isCurrent = idx === step && !submitted;
                const isComplete = idx < step || submitted;
                return (
                  <button
                    key={label}
                    type="button"
                    disabled={idx > step && !submitted}
                    onClick={() => {
                      setSubmitted(false);
                      setError('');
                      setStep(idx);
                    }}
                    className={`text-start py-1.5 px-2 text-xs transition-colors border-t-2 cursor-pointer disabled:cursor-default ${
                      isCurrent
                        ? 'border-[#B8963E] text-[#0A0A0A] font-medium'
                        : isComplete
                        ? 'border-[#D4B45C]/60 text-[#6B6B6B] hover:text-[#0A0A0A]'
                        : 'border-transparent text-[#6B6B6B]/55'
                    } ${isRTL ? 'font-urdu text-right' : ''}`}
                  >
                    <span className="tabular-nums me-1.5 text-[#B8963E]">0{idx + 1}.</span>
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.div
                key={`step-${step}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {step === 0 && (
                  <div>
                    <h3
                      className={`font-display text-2xl font-medium text-[#0A0A0A] mb-5 ${
                        isRTL ? 'font-urdu text-2xl leading-[1.8]' : ''
                      }`}
                    >
                      {t.planner.eventTypeLabel}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {t.planner.eventTypes.map((type, idx) => {
                        const selected = form.eventTypeIdx === idx;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => {
                              setError('');
                              setForm((prev) => ({ ...prev, eventTypeIdx: idx }));
                            }}
                            aria-pressed={selected}
                            className={`px-4 py-3.5 text-sm text-start border transition-all duration-150 cursor-pointer flex items-center justify-between gap-2 ${
                              selected
                                ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                                : 'bg-[#FAF8F3] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
                            } ${isRTL ? 'font-urdu text-base' : ''}`}
                          >
                            <span>{type}</span>
                            {selected && <Check className="w-4 h-4 text-[#D4B45C] shrink-0" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="max-w-[440px]">
                    <h3
                      className={`font-display text-2xl font-medium text-[#0A0A0A] mb-5 ${
                        isRTL ? 'font-urdu text-2xl leading-[1.8]' : ''
                      }`}
                    >
                      {t.planner.eventDateLabel}
                    </h3>
                    <label htmlFor="planner-event-date" className="sr-only">
                      {t.planner.eventDateLabel}
                    </label>
                    <div className="relative">
                      <Calendar
                        className={`w-4 h-4 text-[#B8963E] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                          isRTL ? 'left-4' : 'right-4'
                        }`}
                        aria-hidden="true"
                      />
                      <input
                        id="planner-event-date"
                        type="date"
                        min={todayIso}
                        value={form.eventDate}
                        onChange={(e) => {
                          setError('');
                          setForm((prev) => ({ ...prev, eventDate: e.target.value }));
                        }}
                        className="w-full bg-[#FAF8F3] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none px-4 py-3.5 text-base text-[#0A0A0A] tabular-nums"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div>
                    <h3
                      className={`font-display text-2xl font-medium text-[#0A0A0A] mb-5 ${
                        isRTL ? 'font-urdu text-2xl leading-[1.8]' : ''
                      }`}
                    >
                      {t.planner.guestCountLabel}
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {t.planner.guestCounts.map((count, idx) => {
                        const selected = form.guestCountIdx === idx;
                        return (
                          <button
                            key={count}
                            type="button"
                            onClick={() => {
                              setError('');
                              setForm((prev) => ({ ...prev, guestCountIdx: idx }));
                            }}
                            aria-pressed={selected}
                            className={`px-4 py-3.5 text-sm border transition-all duration-150 cursor-pointer flex items-center justify-between gap-2 tabular-nums ${
                              selected
                                ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                                : 'bg-[#FAF8F3] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
                            } ${isRTL ? 'font-urdu text-base' : ''}`}
                          >
                            <span>{count}</span>
                            {selected && <Check className="w-4 h-4 text-[#D4B45C] shrink-0" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div>
                    <h3
                      className={`font-display text-2xl font-medium text-[#0A0A0A] mb-5 ${
                        isRTL ? 'font-urdu text-2xl leading-[1.8]' : ''
                      }`}
                    >
                      {t.planner.styleLabel}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {t.planner.plannerStyles.map((styleName, idx) => {
                        const selected = form.decorationStyleIdx === idx;
                        return (
                          <button
                            key={styleName}
                            type="button"
                            onClick={() => {
                              setError('');
                              setForm((prev) => ({ ...prev, decorationStyleIdx: idx }));
                            }}
                            aria-pressed={selected}
                            className={`px-5 py-4 text-start border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                              selected
                                ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                                : 'bg-[#FAF8F3] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
                            }`}
                          >
                            <span className={`font-display text-xl ${isRTL ? 'font-urdu text-lg' : ''}`}>
                              {styleName}
                            </span>
                            {selected && <Check className="w-4 h-4 text-[#D4B45C] shrink-0" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="planner-full-name"
                        className={`block text-xs font-medium text-[#0A0A0A] mb-2 ${
                          isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                        }`}
                      >
                        {t.planner.contactDetails.fullName} *
                      </label>
                      <input
                        id="planner-full-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => {
                          setError('');
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        }}
                        placeholder={t.planner.contactDetails.fullNamePlaceholder}
                        className="w-full bg-[#FAF8F3] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none px-4 py-3 text-sm text-[#0A0A0A]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="planner-phone"
                        className={`block text-xs font-medium text-[#0A0A0A] mb-2 ${
                          isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                        }`}
                      >
                        {t.planner.contactDetails.phone} *
                      </label>
                      <input
                        id="planner-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          setError('');
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                        }}
                        placeholder={t.planner.contactDetails.phonePlaceholder}
                        className="w-full bg-[#FAF8F3] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none px-4 py-3 text-sm text-[#0A0A0A]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="planner-venue"
                        className={`block text-xs font-medium text-[#0A0A0A] mb-2 ${
                          isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                        }`}
                      >
                        {t.planner.contactDetails.venue}
                      </label>
                      <input
                        id="planner-venue"
                        type="text"
                        value={form.venue}
                        onChange={(e) => setForm((prev) => ({ ...prev, venue: e.target.value }))}
                        placeholder={t.planner.contactDetails.venuePlaceholder}
                        className="w-full bg-[#FAF8F3] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none px-4 py-3 text-sm text-[#0A0A0A]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="planner-requirements"
                        className={`block text-xs font-medium text-[#0A0A0A] mb-2 ${
                          isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                        }`}
                      >
                        {t.planner.contactDetails.requirements}
                      </label>
                      <textarea
                        id="planner-requirements"
                        rows={3}
                        value={form.requirements}
                        onChange={(e) => setForm((prev) => ({ ...prev, requirements: e.target.value }))}
                        placeholder={t.planner.contactDetails.requirementsPlaceholder}
                        className="w-full bg-[#FAF8F3] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none px-4 py-3 text-sm text-[#0A0A0A] resize-y"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="planner-inspiration"
                        className={`block text-xs font-medium text-[#0A0A0A] mb-2 ${
                          isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                        }`}
                      >
                        {t.planner.contactDetails.inspiration}
                      </label>
                      <input
                        id="planner-inspiration"
                        type="url"
                        value={form.inspirationLink}
                        onChange={(e) => setForm((prev) => ({ ...prev, inspirationLink: e.target.value }))}
                        placeholder={t.planner.contactDetails.inspirationPlaceholder}
                        className="w-full bg-[#FAF8F3] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none px-4 py-3 text-sm text-[#0A0A0A]"
                      />
                    </div>
                  </div>
                )}

                {error && (
                  <div
                    role="alert"
                    className="mt-5 flex items-center gap-2.5 px-4 py-3 bg-[#FAF8F3] border border-[#9E2A2B]/40 text-[#9E2A2B] text-sm"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className={isRTL ? 'font-urdu' : ''}>{error}</span>
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handlePrevious}
                    disabled={step === 0}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] border border-[#E5E2DA] text-xs font-medium text-[#0A0A0A] hover:border-[#0A0A0A] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors ${
                      isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                    }`}
                  >
                    <PrevIcon className="w-4 h-4" aria-hidden="true" />
                    <span>{t.planner.previous}</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-3">
                    {form.eventDate && (
                      <button
                        type="button"
                        onClick={handleDownloadICS}
                        className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] border border-[#E5E2DA] bg-[#FAF8F3] text-xs font-medium text-[#0A0A0A] hover:border-[#B8963E] cursor-pointer transition-colors ${
                          isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                        }`}
                      >
                        <Download className="w-4 h-4 text-[#B8963E]" aria-hidden="true" />
                        <span>{t.cta.saveEventDate}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleNext}
                      className={`inline-flex items-center gap-2 px-7 py-2.5 min-h-[42px] bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] transition-colors text-xs font-medium cursor-pointer ${
                        isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.18em]'
                      }`}
                    >
                      <span>{t.planner.next}</span>
                      <NextIcon className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="planner-summary"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <h3
                    className={`font-display text-2xl sm:text-3xl font-medium text-[#0A0A0A] ${
                      isRTL ? 'font-urdu leading-[1.8]' : ''
                    }`}
                  >
                    {t.planner.summaryTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={handlePrevious}
                    className={`text-xs font-medium text-[#B8963E] hover:underline cursor-pointer ${
                      isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.14em]'
                    }`}
                  >
                    {t.planner.previous}
                  </button>
                </div>

                <pre
                  dir="ltr"
                  className="bg-[#FAF8F3] border border-[#E5E2DA] p-5 text-sm text-[#0A0A0A] font-sans whitespace-pre-wrap leading-relaxed"
                >
                  {formattedMessage}
                </pre>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <WhatsAppButton
                    context="planner"
                    customMessage={formattedMessage}
                    source="planner_submit"
                    size="lg"
                    variant="gold"
                  />

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className={`inline-flex items-center gap-2 px-6 py-3 min-h-[44px] border border-[#0A0A0A] bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:border-[#B8963E] transition-colors text-xs font-medium cursor-pointer ${
                      isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                    }`}
                  >
                    {copiedSummary ? (
                      <Check className="w-4 h-4 text-[#D4B45C]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{copiedSummary ? t.cta.copiedToast : t.cta.copySummary}</span>
                  </button>

                  {form.eventDate && (
                    <button
                      type="button"
                      onClick={handleDownloadICS}
                      className={`inline-flex items-center gap-2 px-6 py-3 min-h-[44px] border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] hover:border-[#B8963E] transition-colors text-xs font-medium cursor-pointer ${
                        isRTL ? 'font-urdu text-sm' : 'uppercase tracking-[0.16em]'
                      }`}
                    >
                      <Download className="w-4 h-4 text-[#B8963E]" aria-hidden="true" />
                      <span>{t.cta.saveEventDate}</span>
                    </button>
                  )}
                </div>

                {!whatsappConfigured && (
                  <p
                    className={`mt-5 text-xs text-[#6B6B6B] border-t border-[#E5E2DA] pt-4 leading-relaxed ${
                      isRTL ? 'font-urdu text-sm leading-[2]' : ''
                    }`}
                  >
                    {t.planner.pendingWhatsAppNote}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {icsNotice && (
            <div
              role="status"
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-[#0A0A0A] text-[#FAF8F3] text-xs"
            >
              <Check className="w-3.5 h-3.5 text-[#D4B45C]" aria-hidden="true" />
              <span>{t.planner.icsDownloaded}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
