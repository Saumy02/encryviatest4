import React from 'react';
import SEO from '../SEO';
import { LAST_REVIEWED_DATE, buildBreadcrumbSchema } from '../../data/siteSchema';

const privacySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://encryvia.com/privacy-policy-and-terms#webpage",
      "url": "https://encryvia.com/privacy-policy-and-terms",
      "name": "Privacy Policy and Terms of Use | EncryVia",
      "description": "Read how EncryVia collects, uses and protects your information, and the terms for using our website.",
      "inLanguage": "en-IN",
      "isPartOf": { "@id": "https://encryvia.com/#website" },
      "about": { "@id": "https://encryvia.com/#organization" },
      "dateModified": LAST_REVIEWED_DATE,
      "breadcrumb": { "@id": "https://encryvia.com/privacy-policy-and-terms#breadcrumb" }
    },
    buildBreadcrumbSchema("https://encryvia.com/privacy-policy-and-terms#breadcrumb", [
      { name: "Home", url: "https://encryvia.com/" },
      { name: "Privacy Policy and Terms", url: "https://encryvia.com/privacy-policy-and-terms" }
    ])
  ]
};

const EncryViaPrivacyPolicy = () => {
  return (
    <>
      <SEO
        title="Privacy Policy and Terms of Use | EncryVia"
        description="Read how EncryVia collects, uses and protects your information, and the terms for using our website."
        keywords="privacy policy India, data protection terms, terms of use, EncryVia privacy policy, user privacy rights"
        ogUrl="https://encryvia.com/privacy-policy-and-terms"
        schema={privacySchema}
      />

      <div className="max-w-4xl mx-auto px-4 py-12 text-gray-100">
        <h1 className="text-4xl font-bold mb-6 text-indigo-400">Privacy Policy and Terms of Use</h1>

        <p className="mb-4 text-lg">
          <strong>Last Reviewed:</strong> December 6, 2026
        </p>

        <p className="mb-6">
          This page explains what information EncryVia collects through its website, how it uses the information and how to request access, correction or deletion by emailing{' '}
          <a href="mailto:info@encryvia.com" className="text-blue-400 underline">info@encryvia.com</a>.
        </p>

        <div className="bg-gray-800 p-4 rounded-lg mb-8">
          <p className="text-yellow-300">
            <strong>Important:</strong> By visiting encryvia.com or using our services, you agree to these terms.
          </p>
        </div>

        {/* Part A: Privacy Policy */}
        <h2 className="text-3xl font-bold mt-8 mb-4 text-indigo-300">Part A: Privacy Policy</h2>

        <h3 className="text-2xl font-semibold mt-6 mb-2 text-white">1. What This Covers</h3>
        <p className="mb-4">
          This policy explains how EncryVia handles information collected through encryvia.com.
        </p>

        <h3 className="text-2xl font-semibold mt-6 mb-2 text-white">2. Information We Collect</h3>
        <ul className="list-disc list-inside mb-4 ml-4 space-y-2">
          <li><strong>Information you give us:</strong> your name, email address, phone number, company name and the message you send through our forms.</li>
          <li><strong>Information collected automatically:</strong> browser type, device, pages visited and similar usage data, gathered through cookies and analytics tools.</li>
        </ul>

        <h3 className="text-2xl font-semibold mt-6 mb-2 text-white">3. How We Use It</h3>
        <ul className="list-disc list-inside mb-4 ml-4 space-y-1">
          <li>To reply to your enquiry and prepare proposals.</li>
          <li>To run, secure and improve our website.</li>
          <li>To send you articles or updates, only if you ask for them.</li>
        </ul>

        <h3 className="text-2xl font-semibold mt-6 mb-2 text-white">4. Sharing</h3>
        <p className="mb-4">
          We do not sell your personal information. We share it only with service providers who help us run our website and communications, and when the law requires it.
        </p>

        <h3 className="text-2xl font-semibold mt-6 mb-2 text-white">5. Cookies</h3>
        <p className="mb-4">
          We use cookies to keep the site working and to understand how visitors use it. You choose to accept or decline non-essential cookies through your browser settings or our cookie banner.
        </p>

        <h3 className="text-2xl font-semibold mt-6 mb-2 text-white">6. How Long We Keep It</h3>
        <p className="mb-4">
          We keep enquiry information for as long as we need it to respond and to manage a working relationship, and for any period the law requires.
        </p>

        <h3 className="text-2xl font-semibold mt-6 mb-2 text-white">7. Your Choices</h3>
        <p className="mb-4">
          You ask us to access, correct or delete your personal information by emailing{' '}
          <a href="mailto:info@encryvia.com" className="text-blue-400 underline">info@encryvia.com</a>. We respond according to applicable law.
        </p>

        <h3 className="text-2xl font-semibold mt-6 mb-2 text-white">8. Security</h3>
        <p className="mb-4">
          We use reasonable technical and organizational measures to protect information. No online system is completely risk-free.
        </p>

        <h3 className="text-2xl font-semibold mt-6 mb-2 text-white">9. Third-Party Links</h3>
        <p className="mb-6">
          Our site links to other websites. We are not responsible for their content or privacy practices.
        </p>

        {/* Part B: Terms of Use */}
        <hr className="border-gray-600 my-10" />
        <h2 className="text-3xl font-bold mt-8 mb-4 text-indigo-300">Part B: Terms of Use</h2>

        <ul className="list-disc list-inside mb-6 ml-4 space-y-3">
          <li><strong>Use of the site:</strong> Use this website for lawful purposes only. Do not attempt to disrupt, scan or attack it without written permission.</li>
          <li><strong>Our content:</strong> Text, design, logos and code on this site belong to EncryVia or its licensors. Do not copy or republish them without permission.</li>
          <li><strong>Information only:</strong> Articles and service descriptions are general information. They are not legal, financial or security advice for your specific situation, and results vary by project.</li>
          <li><strong>Services:</strong> Work for clients is covered by a separate written agreement or proposal.</li>
          <li><strong>Liability:</strong> We take care to keep information accurate and the site available, but we provide the site as it is.</li>
          <li><strong>Governing law:</strong> These terms are governed by the laws of India, and any disputes will be handled by the courts of Gurugram, Haryana, India.</li>
          <li><strong>Changes:</strong> We update this page from time to time. The date at the top shows the latest version.</li>
        </ul>

        {/* Contact Information */}
        <h2 className="text-2xl font-semibold mt-8 mb-2 text-white">Contact</h2>
        <p className="mb-4">
          Questions about privacy or these terms:
        </p>
        <div className="bg-gray-800 p-4 rounded-lg mb-8">
          <p className="mb-2">📧 Email: <a href="mailto:info@encryvia.com" className="text-blue-400 underline">info@encryvia.com</a></p>
          <p className="mb-2">🌐 Website: <a href="https://encryvia.com" className="text-blue-400 underline">https://encryvia.com</a></p>
          <p>📍 Address: 39/B Dwarka Expressway, Royal Oak International School, New Palam Vihar Phase 1, Gurugram, Haryana 122017, India</p>
        </div>

        {/* FAQ Section */}
        <hr className="border-gray-600 my-12" />

        <h2 className="text-3xl font-bold mb-6 text-indigo-400">Frequently Asked Questions – Privacy & Terms</h2>

        <div className="space-y-6">
          <div className="bg-gray-800 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 text-white">1. Why do you collect my personal information?</h3>
            <p className="text-gray-300">We collect only the information needed to reply to your enquiry, prepare proposals, secure and improve the website, and send updates if you ask for them. We do not sell your personal information.</p>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 text-white">2. Do you share my data with third parties?</h3>
            <p className="text-gray-300">We share personal information only with service providers who help us run our website and communications, and when required by law.</p>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 text-white">3. How secure is my data with EncryVia?</h3>
            <p className="text-gray-300">We use reasonable technical and organizational measures to protect information, though no online system is completely risk-free.</p>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg">
            <h3 className="text-lg font-semibold mb-2 text-white">4. How can I request access, correction or deletion of my data?</h3>
            <p className="text-gray-300">Email <a href="mailto:info@encryvia.com" className="text-blue-400 underline">info@encryvia.com</a> and we will respond according to applicable law.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default EncryViaPrivacyPolicy;
