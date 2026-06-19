import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`);
    window.open(`mailto:ahmedtarek10@aucegypt.edu?subject=${subject}&body=${body}`, '_blank');
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="fade-in contact-header">
        <h2 className="section-heading" style={{ textAlign: 'center' }}>
          <span className="red">Get In</span> Touch
        </h2>
        <div className="heading-bar" style={{ margin: '8px auto 20px' }} />
        <p className="contact-intro">
          I'm actively looking for roles in football analytics, data science, and product management.
          If you think there's a fit — I'd love to hear from you.
        </p>
      </div>

      <form className="contact-form fade-in" onSubmit={handleSubmit}>
        <div className="form-field">
          <span className="field-icon">N</span>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field">
          <span className="field-icon">@</span>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-field form-field-textarea">
          <span className="field-icon textarea-icon">M</span>
          <textarea
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
            rows={6}
            required
          />
        </div>
        <button type="submit" className="btn-ghost contact-submit">
          {sent ? 'Opening mail client...' : 'Send Message'}
        </button>
      </form>

      <div className="contact-pills fade-in">
        <a href="mailto:ahmedtarek10@aucegypt.edu" className="contact-pill">
          <span>@</span> ahmedtarek10@aucegypt.edu
        </a>
        <a
          href="https://www.linkedin.com/in/ahmed-tarek-ba56b11b2"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-pill"
        >
          <span>in</span> linkedin.com/in/ahmed-tarek-ba56b11b2
        </a>
        <a
          href="https://github.com/AhmedTarek104"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-pill"
        >
          <span>GH</span> github.com/AhmedTarek104
        </a>
      </div>
    </section>
  );
}
