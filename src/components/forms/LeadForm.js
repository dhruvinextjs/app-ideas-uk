'use client';
import { useEffect, useId, useRef, useState } from 'react';
import { Icon } from '@/lib/icons';
import styles from './LeadForm.module.css';
import { submitLead } from '@/lib/leads';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: '', email: '', country: '', phone: '', requirement: '', website: '' };

export default function LeadForm({ data, source }) {
  const uid = useId();
  const formRef = useRef(null);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [answer, setAnswer] = useState('');
  const [captcha, setCaptcha] = useState({ a: data.captcha.a, b: data.captcha.b });
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const newCaptcha = () =>
    setCaptcha({ a: 10 + Math.floor(Math.random() * 10), b: 10 + Math.floor(Math.random() * 10) });

  // randomise after hydration so server and browser HTML match
  useEffect(() => {
    newCaptcha();
  }, []);

  const setValue = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  function validate() {
    const e = {};
    data.fields.forEach((f) => {
      const v = values[f.name].trim();
      if (f.required && !v) e[f.name] = `${f.label} is required`;
      else if (f.name === 'email' && !emailRe.test(v)) e.email = 'Enter a valid email address';
      else if (f.name === 'phone' && v.replace(/\D/g, '').length < 7) e.phone = 'Enter a valid phone number';
    });
    if (Number(answer) !== captcha.a * captcha.b) e.captcha = 'Wrong answer, please try again';
    return e;
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    if (status.type === 'sending') return;

    const e = validate();
    setErrors(e);
    const firstKey = Object.keys(e)[0];
    if (firstKey) {
      formRef.current?.querySelector(`[data-field="${firstKey}"]`)?.focus();
      return;
    }

        setStatus({ type: 'sending', message: '' });
    try {
      await submitLead({ ...values, source });
      setStatus({ type: 'success', message: data.successMessage });
      setValues(EMPTY);
      setAnswer('');
      newCaptcha();
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  }

  const sending = status.type === 'sending';

  return (
    <form
      ref={formRef}
      className={styles.card}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${uid}-title`}
    >
      <h2 id={`${uid}-title`} className={styles.title}>{data.title}</h2>

      <div className={styles.fields}>
        {data.fields.map((f) => {
          const id = `${uid}-${f.name}`;
          const err = errors[f.name];
          const isArea = f.type === 'textarea';
          const Tag = isArea ? 'textarea' : 'input';
          return (
            <div key={f.name} className={`${styles.field} ${f.width === 'half' ? styles.half : styles.full}`}>
              <label htmlFor={id} className="sr-only">{f.label}</label>
              <Tag
                id={id}
                name={f.name}
                data-field={f.name}
                type={isArea ? undefined : f.type}
                rows={isArea ? 3 : undefined}
                className={`${styles.input} ${isArea ? styles.textarea : ''}`}
                placeholder={f.placeholder}
                autoComplete={f.autoComplete}
                value={values[f.name]}
                onChange={(ev) => setValue(f.name, ev.target.value)}
                required={f.required}
                aria-invalid={err ? 'true' : 'false'}
                aria-describedby={err ? `${id}-error` : undefined}
              />
              {err && <p id={`${id}-error`} className={styles.error}>{err}</p>}
            </div>
          );
        })}
      </div>

      {/* honeypot: hidden from humans, bots fill it */}
      <div className={styles.hp} aria-hidden="true">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(ev) => setValue('website', ev.target.value)}
        />
      </div>

      {/* dark wavy bottom: captcha + submit */}
      <div className={styles.bottom}>
        <svg className={styles.wave} viewBox="0 0 986 333" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id="leadWaveGrad" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0" stopColor="#221a54" />
              <stop offset="0.6" stopColor="#2b1245" />
              <stop offset="1" stopColor="#38103e" />
            </linearGradient>
          </defs>
          <path
            fill="url(#leadWaveGrad)"
            d="M0 22C60 0 110 0 170 22C230 44 290 70 360 60C430 50 500 35 560 48C620 61 660 100 740 100C800 100 840 82 880 88C920 94 960 115 986 123V333H0Z"
          />
        </svg>

        <div className={styles.bottomContent}>
          <label htmlFor={`${uid}-captcha`} className={styles.captchaLabel}>{data.captchaLabel}</label>
          <div className={styles.captchaRow}>
            <span className={styles.captchaQ}>{captcha.a}*{captcha.b} =</span>
            <input
              id={`${uid}-captcha`}
              data-field="captcha"
              className={styles.captchaInput}
              inputMode="numeric"
              autoComplete="off"
              value={answer}
              onChange={(ev) => {
                setAnswer(ev.target.value);
                if (errors.captcha) setErrors((e) => ({ ...e, captcha: undefined }));
              }}
              aria-label={`Captcha: what is ${captcha.a} multiplied by ${captcha.b}?`}
              aria-invalid={errors.captcha ? 'true' : 'false'}
              aria-describedby={errors.captcha ? `${uid}-captcha-error` : undefined}
            />
          </div>
          {errors.captcha && <p id={`${uid}-captcha-error`} className={styles.errorLight}>{errors.captcha}</p>}

          <button type="submit" className={styles.cta} disabled={sending}>
            <span>{sending ? data.sendingLabel : data.submitLabel}</span>
            <Icon name="ArrowRight" size={22} strokeWidth={2.2} />
          </button>

          <p
            role="status"
            aria-live="polite"
            className={`${styles.status} ${status.type === 'success' ? styles.success : ''} ${status.type === 'error' ? styles.fail : ''}`}
          >
            {status.message}
          </p>
        </div>
      </div>
    </form>
  );
}