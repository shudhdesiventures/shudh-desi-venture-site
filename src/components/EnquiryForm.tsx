import React, { useState } from 'react';
import { site } from '../data/site';

export default function EnquiryForm() {
  const [message, setMessage] = useState('');
  const [emailDraft, setEmailDraft] = useState('');

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lines = [
      'Hello Shudh Desi Venture, I have a corporate gifting enquiry.',
      `Name: ${form.get('name')}`,
      `Company: ${form.get('company') || 'Not specified'}`,
      `Email: ${form.get('email') || 'Not specified'}`,
      `Occasion: ${form.get('occasion') || 'Not specified'}`,
      `Approx. quantity: ${form.get('quantity') || 'Not specified'}`,
      `Brief: ${form.get('brief') || 'I’d like to discuss options.'}`,
    ];
    const body = lines.join('\n');
    const encoded = encodeURIComponent(body);
    setMessage(body);
    setEmailDraft(`mailto:${site.email}?subject=${encodeURIComponent('Corporate gifting enquiry')}&body=${encoded}`);
  }

  return (
    <div className={message ? 'enquiry-form-wrap has-result' : 'enquiry-form-wrap'}>
      <form className="enquiry-form" onSubmit={handleSubmit}>
        <label>
          <span>Your name <b>*</b></span>
          <input name="name" autoComplete="name" required placeholder="Name" />
        </label>
        <label>
          <span>Company</span>
          <input name="company" autoComplete="organization" placeholder="Company or team" />
        </label>
        <label>
          <span>Your email</span>
          <input name="email" type="email" autoComplete="email" placeholder="name@company.com" />
        </label>
        <div className="form-row">
          <label>
            <span>Occasion</span>
            <select name="occasion" defaultValue="">
              <option value="">Choose an occasion</option>
              <option>Diwali</option>
              <option>Christmas</option>
              <option>Holi</option>
              <option>Employee welcome</option>
              <option>Client appreciation</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            <span>Approx. quantity</span>
            <select name="quantity" defaultValue="">
              <option value="">Select a range</option>
              <option>1–25</option>
              <option>26–100</option>
              <option>101–500</option>
              <option>500+</option>
              <option>Not sure yet</option>
            </select>
          </label>
        </div>
        <label>
          <span>Tell us a little about it</span>
          <textarea name="brief" rows={3} placeholder="Who are you gifting, and what would make it feel special?" />
        </label>
        <button type="submit" className="button">Prepare my enquiry <span className="button-arrow" aria-hidden="true">↗</span></button>
        <p className="form-note">Your details stay in this page until you choose a contact option below.</p>
      </form>
      {message && (
        <div className="form-result" role="status" aria-live="polite">
          <span className="eyebrow">Your message is ready</span>
          <p>Choose how you’d like to send your enquiry. Review the draft and press Send in the app that opens.</p>
          <div className="form-result-actions">
            <a className="button" href={`https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">Continue in WhatsApp <span aria-hidden="true">↗</span></a>
            <a className="email-action" href={emailDraft}>Continue in email <span aria-hidden="true">↗</span></a>
          </div>
          <small>Email enquiry will be addressed to {site.email}.</small>
        </div>
      )}
      <style>{`
        .enquiry-form-wrap { display: grid; grid-template-columns: minmax(0,1fr); gap: 28px; align-items: start; }
        .enquiry-form-wrap.has-result { grid-template-columns: minmax(0,1fr) minmax(230px,.7fr); }
        .enquiry-form { display: grid; gap: 17px; }
        .enquiry-form label { display: grid; gap: 8px; color: #465149; font-size: .73rem; font-weight: 650; }
        .enquiry-form label b { color: #a46f58; }
        .enquiry-form input, .enquiry-form select, .enquiry-form textarea { width: 100%; min-height: 46px; padding: 11px 13px; border: 1px solid rgba(24,33,29,.2); border-radius: 2px; background: #fffefa; color: #18211d; font: 400 .8rem/1.5 ui-sans-serif,system-ui,sans-serif; }
        .enquiry-form textarea { resize: vertical; }
        .enquiry-form input:focus, .enquiry-form select:focus, .enquiry-form textarea:focus { outline: 2px solid #24583f; outline-offset: 2px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .enquiry-form .button { width: fit-content; cursor: pointer; }
        .form-note { margin: -7px 0 0; color: #70776f; font-size: .68rem; line-height: 1.5; }
        .form-result { position: sticky; top: 22px; padding: 25px; border: 1px solid rgba(36,88,63,.2); background: #e9eee5; }
        .form-result p { margin: 16px 0; color: #566057; font-size: .8rem; line-height: 1.65; }
        .form-result-actions { display: grid; gap: 11px; justify-items: start; }
        .form-result .button { min-height: 46px; padding-inline: 15px; font-size: .74rem; }
        .email-action { color: #24583f; font-size: .75rem; font-weight: 700; text-decoration: none; }
        .email-action:hover { text-decoration: underline; text-underline-offset: 4px; }
        .form-result small { display: block; margin-top: 20px; color: #74776e; font-size: .63rem; line-height: 1.5; }
        @media (max-width: 760px) { .enquiry-form-wrap.has-result { grid-template-columns: 1fr; } .form-result { position: static; } }
        @media (max-width: 480px) { .form-row { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
