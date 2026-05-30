import React, { useState, useEffect } from 'react';
import { X, Send } from 'lucide-react';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProductInterest?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ isOpen, onClose, defaultProductInterest = '' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: 'General Enquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Set the default product interest if the modal is opened with one
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        interest: defaultProductInterest || 'General Enquiry'
      }));
      setIsSuccess(false);
      // Prevent body scrolling when modal is open
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, defaultProductInterest]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          interest: 'General Enquiry',
          message: ''
        });
        onClose();
      }, 1500);
    }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h3 className="modal-title">Send an Enquiry</h3>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {isSuccess ? (
          <div className="modal-success-state">
            <div className="success-icon-ring">
              <Send className="success-send-icon" />
            </div>
            <h4 className="success-heading">Enquiry Sent Successfully!</h4>
            <p className="success-message">
              Thank you for contacting Jeelani Marine. Our sales team will get back to you shortly.
            </p>
          </div>
        ) : (
          /* Form */
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="modal-name" className="form-label">Full Name *</label>
                <input
                  type="text"
                  id="modal-name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label htmlFor="modal-email" className="form-label">Email Address *</label>
                <input
                  type="email"
                  id="modal-email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="john@company.com"
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="modal-phone" className="form-label">Phone Number *</label>
                <input
                  type="tel"
                  id="modal-phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="modal-company" className="form-label">Company Name</label>
                <input
                  type="text"
                  id="modal-company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Seafood Importers Inc."
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="modal-interest" className="form-label">Product / Subject Interest *</label>
              <select
                id="modal-interest"
                name="interest"
                required
                value={formData.interest}
                onChange={handleChange}
                className="form-select"
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="Crustaceans">Crustaceans (Shrimps, Prawns)</option>
                <option value="Cephalopods">Cephalopods (Squid, Octopus)</option>
                <option value="Fish">Fish (Pomfret, Surmai)</option>
                <option value="QC Inspection Services">QC Inspection Services</option>
                <option value="Careers Inquiry">Careers Inquiry</option>
                <option value="Cold Chain / Logistics">Cold Chain & Logistics</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="modal-message" className="form-label">Message *</label>
              <textarea
                id="modal-message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="form-textarea"
                placeholder="Describe your requirements (volumes, destination port, packaging, specifications)..."
              />
            </div>

            <button type="submit" className="btn btn-gold modal-submit-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <span className="spinner" />
              ) : (
                <>
                  Send Enquiry
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
