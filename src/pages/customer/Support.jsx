import { HelpCircle, MessageSquare, Phone, Book } from 'lucide-react';

export default function Support() {
  const faqs = [
    { q: 'How do I schedule a service?', a: 'Navigate to the Service Hub or Maintenance Schedule and click "Schedule Now".' },
    { q: 'Where can I find my vehicle financing?', a: 'Financing details are typically stored in your Digital Glovebox or available via the Deal Desk (Admin only).' },
    { q: 'How do I update my profile?', a: 'Visit the My Profile page under Ownership to edit your contact information.' },
  ];

  return (
    <div className="animate-in">
      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Common Questions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {faqs.map(faq => (
              <div key={faq.q} style={{ borderBottom: '1px solid var(--border)', paddingBottom: 16 }}>
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: 6, display: 'flex', gap: 8 }}>
                  <HelpCircle size={16} color="var(--accent-primary)" />
                  {faq.q}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{faq.a}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Contact Dealer Support</div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 24 }}>
            Our concierge team is available Mon-Fri, 8 AM - 7 PM CST to assist with any technical or vehicle-related inquiries.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'flex-start' }}>
              <MessageSquare size={18} /> Live Web Chat
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }}>
              <Phone size={18} /> (800) 555-0199
            </button>
            <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start' }}>
              <Book size={18} /> Knowledge Base
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}


