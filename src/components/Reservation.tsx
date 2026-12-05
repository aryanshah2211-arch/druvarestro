import { useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Minus, Plus } from 'lucide-react';
import { RESERVATION_SLOTS, RESTAURANT_INFO } from '../data/restaurantData';
import { DruvaStar, QuietConstellation } from './BrandMark';

interface BookingSummary {
  code: string;
  dateFormatted: string;
  guests: number;
  slot: string;
  name: string;
  phone: string;
  note: string;
}

interface FormErrors {
  date?: string;
  slot?: string;
  name?: string;
  phone?: string;
}

function toLocalISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isMondayISO(dateStr: string): boolean {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return false;
  return new Date(y, m - 1, d).getDay() === 1;
}

function formatReadableDate(dateStr: string): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getDefaultOpenDate(): string {
  const today = new Date();
  // If today is Monday, default to Tuesday so the initial date is bookable
  if (today.getDay() === 1) {
    today.setDate(today.getDate() + 1);
  }
  return toLocalISODate(today);
}

export function Reservation() {
  const prefersReduced = useReducedMotion();
  const todayISO = useMemo(() => toLocalISODate(new Date()), []);

  const [date, setDate] = useState<string>(() => getDefaultOpenDate());
  const [guests, setGuests] = useState<number>(2);
  const [slot, setSlot] = useState<string>('20:30');
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [booking, setBooking] = useState<BookingSummary | null>(null);

  const lunchSlots = RESERVATION_SLOTS.filter((s) => s.service === 'lunch');
  const dinnerSlots = RESERVATION_SLOTS.filter((s) => s.service === 'dinner');

  const mondaySelected = isMondayISO(date);

  const normalizePhoneDigits = (raw: string): string => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 12 && digits.startsWith('91')) {
      return digits.slice(2);
    }
    if (digits.length === 11 && digits.startsWith('0')) {
      return digits.slice(1);
    }
    return digits;
  };

  const handleDateChange = (nextDate: string) => {
    setDate(nextDate);
    if (isMondayISO(nextDate)) {
      setErrors((prev) => ({
        ...prev,
        date: 'Our kitchen rests on Mondays. Please choose Tuesday through Sunday.',
      }));
    } else if (nextDate && nextDate < todayISO) {
      setErrors((prev) => ({
        ...prev,
        date: 'Please pick today or a future date.',
      }));
    } else {
      setErrors((prev) => ({ ...prev, date: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (!date) {
      nextErrors.date = 'Please choose a date for your table.';
    } else if (date < todayISO) {
      nextErrors.date = 'Please pick today or a future date.';
    } else if (isMondayISO(date)) {
      nextErrors.date = 'Our kitchen rests on Mondays. Please choose Tuesday through Sunday.';
    }

    if (!slot) {
      nextErrors.slot = 'Please select a lunch or dinner seating time.';
    }

    const trimmedName = name.trim();
    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter the name for the reservation.';
    }

    const cleanPhone = normalizePhoneDigits(phone);
    if (!/^\d{10}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid 10-digit phone number so we can confirm your table.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    setBooking({
      code: `DRV-${randomDigits}`,
      dateFormatted: formatReadableDate(date),
      guests,
      slot,
      name: trimmedName,
      phone: `+91 ${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`,
      note: note.trim(),
    });
    setErrors({});
  };

  const handleReset = () => {
    setBooking(null);
    setName('');
    setPhone('');
    setNote('');
    setGuests(2);
    setDate(getDefaultOpenDate());
    setSlot('20:30');
    setErrors({});
  };

  return (
    <section
      id="reserve"
      aria-labelledby="reserve-heading"
      className="section-pad bg-[#3A0E1C] text-[#EFEAE0]"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Intro and quiet constellation device */}
          <div className="lg:col-span-5">
            <h2 id="reserve-heading" className="type-h2 text-[#EFEAE0]">
              Book a table
            </h2>

            <p className="type-body mt-5 max-w-[44ch] text-[#EFEAE0]/82">
              We cook to order and keep our dining room unhurried. Reserve ahead for lunch or
              dinner from Tuesday to Sunday; the kitchen closes every Monday.
            </p>

            <div className="mt-8 space-y-2 border-t border-[#EFEAE0]/15 pt-6 text-[0.9375rem] text-[#EFEAE0]/78">
              <p>
                Hosting a family table of more than ten? Call us directly on{' '}
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="tabular-nums text-[#E8A838] underline decoration-[#E8A838]/40 underline-offset-4 transition-colors hover:decoration-[#E8A838]"
                >
                  {RESTAURANT_INFO.phoneDisplay}
                </a>
                .
              </p>
              <p className="text-[#EFEAE0]/65">
                Tables are held for 15 minutes past the booked slot.
              </p>
            </div>

            <QuietConstellation className="mt-10 hidden w-[230px] opacity-85 lg:block" />
          </div>

          {/* Right column: Reservation form / Confirmation panel */}
          <div className="lg:col-span-7">
            <div className="rounded-[6px] border border-[#EFEAE0]/12 bg-[#511629] p-6 sm:p-8 lg:p-10">
              <AnimatePresence mode="wait">
                {!booking ? (
                  <motion.form
                    key="reservation-form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-7"
                  >
                    {/* Date & Guests row */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      {/* Date picker */}
                      <div>
                        <label
                          htmlFor="res-date"
                          className="block text-[0.875rem] font-medium text-[#EFEAE0]"
                        >
                          Date
                        </label>
                        <input
                          id="res-date"
                          type="date"
                          min={todayISO}
                          value={date}
                          onChange={(e) => handleDateChange(e.target.value)}
                          aria-invalid={Boolean(errors.date || mondaySelected)}
                          aria-describedby={errors.date || mondaySelected ? 'res-date-error' : 'res-date-hint'}
                          className={`mt-2 min-h-[48px] w-full rounded-[6px] border bg-[#3A0E1C] px-3.5 text-[0.9375rem] tabular-nums text-[#EFEAE0] transition-colors ${
                            errors.date || mondaySelected
                              ? 'border-[#E8A838]'
                              : 'border-[#EFEAE0]/20 hover:border-[#EFEAE0]/40'
                          }`}
                        />
                        {errors.date || mondaySelected ? (
                          <p
                            id="res-date-error"
                            role="alert"
                            className="mt-2 text-[0.875rem] text-[#E8A838]"
                          >
                            {errors.date ||
                              'Our kitchen rests on Mondays. Please choose Tuesday through Sunday.'}
                          </p>
                        ) : (
                          <p id="res-date-hint" className="mt-2 text-[0.8125rem] text-[#EFEAE0]/62">
                            Open Tuesday – Sunday (closed Mondays)
                          </p>
                        )}
                      </div>

                      {/* Guest stepper */}
                      <div>
                        <span
                          id="res-guests-label"
                          className="block text-[0.875rem] font-medium text-[#EFEAE0]"
                        >
                          Guests
                        </span>
                        <div
                          role="group"
                          aria-labelledby="res-guests-label"
                          className="mt-2 flex min-h-[48px] items-center justify-between rounded-[6px] border border-[#EFEAE0]/20 bg-[#3A0E1C] px-2"
                        >
                          <motion.button
                            type="button"
                            whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                            onClick={() => setGuests((g) => Math.max(1, g - 1))}
                            disabled={guests <= 1}
                            aria-label="Decrease guests"
                            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] text-[#EFEAE0] transition-colors hover:bg-[#511629] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <Minus size={17} />
                          </motion.button>
                          <span
                            aria-live="polite"
                            className="text-[1rem] font-medium tabular-nums text-[#EFEAE0]"
                          >
                            {guests} {guests === 1 ? 'guest' : 'guests'}
                          </span>
                          <motion.button
                            type="button"
                            whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                            onClick={() => setGuests((g) => Math.min(10, g + 1))}
                            disabled={guests >= 10}
                            aria-label="Increase guests"
                            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-[4px] text-[#EFEAE0] transition-colors hover:bg-[#511629] disabled:cursor-not-allowed disabled:opacity-35"
                          >
                            <Plus size={17} />
                          </motion.button>
                        </div>
                        <p className="mt-2 text-[0.8125rem] text-[#EFEAE0]/62">
                          Online bookings for 1 to 10 guests
                        </p>
                      </div>
                    </div>

                    {/* Time-slot chips (Lunch & Dinner) */}
                    <fieldset>
                      <legend className="text-[0.875rem] font-medium text-[#EFEAE0]">
                        Seating time
                      </legend>

                      <div className="mt-3 space-y-4">
                        {/* Lunch row */}
                        <div>
                          <p className="mb-2 text-[0.8125rem] text-[#EFEAE0]/68">Lunch service</p>
                          <div className="flex flex-wrap gap-2.5">
                            {lunchSlots.map((item) => {
                              const isSelected = slot === item.id;
                              return (
                                <motion.button
                                  key={item.id}
                                  type="button"
                                  disabled={!item.available}
                                  aria-pressed={isSelected}
                                  whileTap={
                                    item.available && !prefersReduced ? { scale: 0.96 } : undefined
                                  }
                                  onClick={() => {
                                    setSlot(item.id);
                                    setErrors((prev) => ({ ...prev, slot: undefined }));
                                  }}
                                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[0.875rem] tabular-nums transition-colors duration-150 ${
                                    !item.available
                                      ? 'cursor-not-allowed border-[#EFEAE0]/12 bg-[#3A0E1C]/45 text-[#EFEAE0]/40 line-through'
                                      : isSelected
                                      ? 'cursor-pointer border-[#E8A838] bg-[#E8A838] font-medium text-[#1C1416]'
                                      : 'cursor-pointer border-[#EFEAE0]/22 bg-[#3A0E1C] text-[#EFEAE0] hover:border-[#E8A838]/70'
                                  }`}
                                >
                                  {item.label}
                                  {!item.available && (
                                    <span className="ml-1.5 inline-block no-underline opacity-85">
                                      (Full)
                                    </span>
                                  )}
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Dinner row */}
                        <div>
                          <p className="mb-2 text-[0.8125rem] text-[#EFEAE0]/68">Dinner service</p>
                          <div className="flex flex-wrap gap-2.5">
                            {dinnerSlots.map((item) => {
                              const isSelected = slot === item.id;
                              return (
                                <motion.button
                                  key={item.id}
                                  type="button"
                                  disabled={!item.available}
                                  aria-pressed={isSelected}
                                  whileTap={
                                    item.available && !prefersReduced ? { scale: 0.96 } : undefined
                                  }
                                  onClick={() => {
                                    setSlot(item.id);
                                    setErrors((prev) => ({ ...prev, slot: undefined }));
                                  }}
                                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[0.875rem] tabular-nums transition-colors duration-150 ${
                                    !item.available
                                      ? 'cursor-not-allowed border-[#EFEAE0]/12 bg-[#3A0E1C]/45 text-[#EFEAE0]/40 line-through'
                                      : isSelected
                                      ? 'cursor-pointer border-[#E8A838] bg-[#E8A838] font-medium text-[#1C1416]'
                                      : 'cursor-pointer border-[#EFEAE0]/22 bg-[#3A0E1C] text-[#EFEAE0] hover:border-[#E8A838]/70'
                                  }`}
                                >
                                  {item.label}
                                  {!item.available && (
                                    <span className="ml-1.5 inline-block no-underline opacity-85">
                                      (Full)
                                    </span>
                                  )}
                                </motion.button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {errors.slot && (
                        <p role="alert" className="mt-2 text-[0.875rem] text-[#E8A838]">
                          {errors.slot}
                        </p>
                      )}
                    </fieldset>

                    {/* Name & Phone row */}
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="res-name"
                          className="block text-[0.875rem] font-medium text-[#EFEAE0]"
                        >
                          Full name
                        </label>
                        <input
                          id="res-name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Meera Kulkarni"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'res-name-error' : undefined}
                          className={`mt-2 min-h-[48px] w-full rounded-[6px] border bg-[#3A0E1C] px-3.5 text-[0.9375rem] text-[#EFEAE0] placeholder:text-[#EFEAE0]/40 transition-colors ${
                            errors.name
                              ? 'border-[#E8A838]'
                              : 'border-[#EFEAE0]/20 hover:border-[#EFEAE0]/40'
                          }`}
                        />
                        {errors.name && (
                          <p id="res-name-error" role="alert" className="mt-2 text-[0.875rem] text-[#E8A838]">
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="res-phone"
                          className="block text-[0.875rem] font-medium text-[#EFEAE0]"
                        >
                          Phone number
                        </label>
                        <input
                          id="res-phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel"
                          placeholder="10-digit mobile number"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'res-phone-error' : undefined}
                          className={`mt-2 min-h-[48px] w-full rounded-[6px] border bg-[#3A0E1C] px-3.5 text-[0.9375rem] tabular-nums text-[#EFEAE0] placeholder:text-[#EFEAE0]/40 transition-colors ${
                            errors.phone
                              ? 'border-[#E8A838]'
                              : 'border-[#EFEAE0]/20 hover:border-[#EFEAE0]/40'
                          }`}
                        />
                        {errors.phone && (
                          <p id="res-phone-error" role="alert" className="mt-2 text-[0.875rem] text-[#E8A838]">
                            {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Optional note */}
                    <div>
                      <label
                        htmlFor="res-note"
                        className="block text-[0.875rem] font-medium text-[#EFEAE0]"
                      >
                        Notes for the kitchen{' '}
                        <span className="font-normal text-[#EFEAE0]/58">(optional)</span>
                      </label>
                      <textarea
                        id="res-note"
                        rows={2}
                        placeholder="Allergies, vegetarian-only table, or a quiet corner"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        className="mt-2 w-full rounded-[6px] border border-[#EFEAE0]/20 bg-[#3A0E1C] px-3.5 py-3 text-[0.9375rem] text-[#EFEAE0] placeholder:text-[#EFEAE0]/40 transition-colors hover:border-[#EFEAE0]/40"
                      />
                    </div>

                    {/* Submit button */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center rounded-full bg-[#E8A838] px-7 py-3 text-[0.9375rem] font-medium text-[#1C1416] transition-all duration-200 ease-out hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0 sm:w-auto"
                      >
                        Confirm reservation
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="reservation-confirmed"
                    role="status"
                    aria-live="polite"
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="py-2"
                  >
                    <div className="flex items-center gap-3 text-[#E8A838]">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#3A0E1C] text-[#E8A838]">
                        <Check size={20} strokeWidth={2.2} />
                      </span>
                      <span className="text-[0.875rem] font-medium tabular-nums text-[#EFEAE0]/82">
                        Reference {booking.code}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-[2rem] leading-[1.15] text-[#EFEAE0]">
                      Your table is held, {booking.name}.
                    </h3>
                    <p className="mt-3 max-w-[46ch] text-[0.975rem] text-[#EFEAE0]/78">
                      We look forward to welcoming you at Lane 6, Koregaon Park. If your plans
                      change, please call us a few hours ahead.
                    </p>

                    <dl className="mt-7 grid grid-cols-1 gap-4 border-y border-[#EFEAE0]/15 py-6 text-[0.9375rem] sm:grid-cols-2">
                      <div>
                        <dt className="text-[0.8125rem] text-[#EFEAE0]/60">Date</dt>
                        <dd className="mt-1 font-medium text-[#EFEAE0]">{booking.dateFormatted}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.8125rem] text-[#EFEAE0]/60">Seating</dt>
                        <dd className="mt-1 font-medium tabular-nums text-[#EFEAE0]">
                          {booking.slot} · {booking.guests}{' '}
                          {booking.guests === 1 ? 'guest' : 'guests'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[0.8125rem] text-[#EFEAE0]/60">Guest</dt>
                        <dd className="mt-1 font-medium text-[#EFEAE0]">{booking.name}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.8125rem] text-[#EFEAE0]/60">Contact</dt>
                        <dd className="mt-1 font-medium tabular-nums text-[#EFEAE0]">
                          {booking.phone}
                        </dd>
                      </div>
                      {booking.note && (
                        <div className="sm:col-span-2">
                          <dt className="text-[0.8125rem] text-[#EFEAE0]/60">Note</dt>
                          <dd className="mt-1 text-[#EFEAE0]/90">{booking.note}</dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-full border border-[#EFEAE0]/35 px-6 py-2.5 text-[0.9375rem] font-medium text-[#EFEAE0] transition-colors hover:border-[#E8A838] hover:text-[#E8A838]"
                      >
                        Make another booking
                      </button>
                      <span className="inline-flex items-center gap-2 text-[0.875rem] text-[#EFEAE0]/68">
                        <DruvaStar size={14} className="text-[#E8A838]" />
                        <span>Druva Resto, Pune</span>
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
