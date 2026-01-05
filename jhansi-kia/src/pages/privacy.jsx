import Hero from '../components/hero';




const Privacy = () => {
   const heroContent = {
    title: "Privacy",
    subtitle: "Get in touch with our team for inquiries, support, or feedback",
  };

  const breadcrumbsContact = [
    { label: "Home", link: "/" },
    { label: "Privacy Policy" },
  ];

  return (<>
     <Hero heroContetnt={heroContent} breadcrumbs={breadcrumbsContact} />
    <div className="jansi-privacy-page">
      <div className="jansi-privacy-container">
        <header className="jansi-privacy-header">
          <h1 className="jansi-privacy-title">Privacy Policy</h1>
          <p className="jansi-privacy-date">Last updated: {new Date().toLocaleDateString()}</p>
        </header>

        <div className="jansi-privacy-content">
          <section className="jansi-privacy-section">
            <p className="jansi-privacy-intro">
              At Jansi Kiia, we value and respect your privacy. This policy explains how we collect, use, protect, and share your personal information when you use our website and services. By accessing our site, you consent to the practices outlined below.
            </p>
          </section>

          <section className="jansi-privacy-section">
            <h2 className="jansi-privacy-section-title">1. Information Collection</h2>
            <p className="jansi-privacy-section-text">
              We collect information in several ways:
              <ul className="jansi-privacy-list">
                <li><strong>Personal Information:</strong> Name, email, phone number, address, and payment details when you contact us, make purchases, or create an account.</li>
                <li><strong>Technical Data:</strong> Browser type, IP address, device information, pages visited, and interaction patterns through cookies and analytics tools.</li>
                <li><strong>Communication Data:</strong> Information from your emails, messages, and feedback submissions to improve our services.</li>
              </ul>
            </p>
          </section>

          <section className="jansi-privacy-section">
            <h2 className="jansi-privacy-section-title">2. Use of Information</h2>
            <p className="jansi-privacy-section-text">
              We use collected information for legitimate business purposes:
              <ul className="jansi-privacy-list">
                <li>To provide, maintain, and improve our website and services</li>
                <li>To process transactions, orders, and customer requests</li>
                <li>To communicate with you about updates, offers, and promotions (with consent)</li>
                <li>To enhance website security and prevent fraudulent activities</li>
                <li>To analyze usage patterns and optimize user experience</li>
                <li>To comply with legal obligations and enforce our terms</li>
              </ul>
            </p>
          </section>

          <section className="jansi-privacy-section">
            <h2 className="jansi-privacy-section-title">3. Data Protection</h2>
            <p className="jansi-privacy-section-text">
              We implement industry-standard security measures including encryption, firewalls, and secure servers to protect your data from unauthorized access, alteration, or destruction. While we take reasonable precautions, no internet transmission is completely secure. We regularly review and update our security protocols to address emerging threats.
            </p>
          </section>

          <section className="jansi-privacy-section">
            <h2 className="jansi-privacy-section-title">4. Third-Party Sharing</h2>
            <p className="jansi-privacy-section-text">
              We don't sell, rent, or trade your personal information. Limited sharing occurs with:
              <ul className="jansi-privacy-list">
                <li>Trusted service providers for payment processing, hosting, and analytics</li>
                <li>Legal authorities when required by law or to protect our rights</li>
                <li>Business partners during mergers, acquisitions, or restructuring</li>
              </ul>
              All third parties must adhere to strict data protection agreements and use information only for specified purposes.
            </p>
          </section>

          <section className="jansi-privacy-section">
            <h2 className="jansi-privacy-section-title">5. Your Rights</h2>
            <p className="jansi-privacy-section-text">
              Depending on your location, you may have rights including:
              <ul className="jansi-privacy-list">
                <li>Access to your personal data we hold</li>
                <li>Correction of inaccurate or incomplete information</li>
                <li>Deletion of your data under certain conditions</li>
                <li>Restriction or objection to data processing</li>
                <li>Withdrawal of consent where processing is based on consent</li>
                <li>Data portability to receive your information in a structured format</li>
              </ul>
              To exercise these rights, contact us using the information below. We'll respond within 30 days.
            </p>
          </section>

          <section className="jansi-privacy-section">
            <h2 className="jansi-privacy-section-title">6. Cookies</h2>
            <p className="jansi-privacy-section-text">
              We use cookies and similar technologies to enhance functionality, remember preferences, and analyze traffic. Essential cookies are necessary for website operation. Optional cookies improve user experience. You can manage cookie preferences through browser settings, though disabling certain cookies may limit functionality.
            </p>
          </section>

          <section className="jansi-privacy-section">
            <h2 className="jansi-privacy-section-title">7. Policy Updates</h2>
            <p className="jansi-privacy-section-text">
              We may periodically update this policy to reflect changes in practices, technologies, or legal requirements. We'll notify you of significant changes through website notices or email when appropriate. The "Last updated" date at the top indicates when revisions occurred. Continued use after changes constitutes acceptance.
            </p>
          </section>

          {/* <section className="jansi-privacy-section">
            <h2 className="jansi-privacy-section-title">8. Contact Information</h2>
            <p className="jansi-privacy-section-text">
              For privacy-related questions, concerns, or requests:
              <br /><br />
              Email: <span className="jansi-privacy-highlight">[your email address]</span>
              <br />
              Address: <span className="jansi-privacy-highlight">[your physical address]</span>
              <br />
              Phone: <span className="jansi-privacy-highlight">[your contact number]</span>
              <br /><br />
              For data protection officer inquiries, mark correspondence "Attention: DPO." We're committed to addressing privacy concerns promptly and transparently.
            </p>
          </section> */}
        </div>
      </div>

      <style jsx>{`
        .jansi-privacy-page {
          min-height: 100vh;
          background-color: #ffffff;
          color: #000000;
          padding: 40px 20px;
        }

        .jansi-privacy-container {
          max-width: 1000px;
          margin: 0 auto;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
          padding: 0 20px;
        }

        .jansi-privacy-header {
          margin-bottom: 40px;
          border-bottom: 2px solid #f0f0f0;
          padding-bottom: 20px;
        }

        .jansi-privacy-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #000000;
          margin-bottom: 10px;
          letter-spacing: -0.5px;
        }

        .jansi-privacy-date {
          font-size: 0.95rem;
          color: #666;
          font-weight: 400;
        }

        .jansi-privacy-content {
          line-height: 1.8;
        }

        .jansi-privacy-section {
          margin-bottom: 35px;
        }

        .jansi-privacy-intro {
          font-size: 1.1rem;
          color: #333;
          margin-bottom: 35px;
          padding: 22px;
          background-color: #fafafa;
          border-left: 3px solid #dc2626;
          line-height: 1.8;
        }

        .jansi-privacy-section-title {
          font-size: 1.4rem;
          font-weight: 600;
          color: #000000;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 1px solid #e5e5e5;
          position: relative;
        }

        .jansi-privacy-section-title::before {
          content: '';
          position: absolute;
          left: 0;
          bottom: -1px;
          width: 60px;
          height: 2px;
          background-color: #dc2626;
        }

        .jansi-privacy-section-text {
          font-size: 1rem;
          color: #333;
          margin-bottom: 10px;
          line-height: 1.8;
        }

        .jansi-privacy-list {
          margin: 18px 0 18px 20px;
          padding-left: 15px;
        }

        .jansi-privacy-list li {
          margin-bottom: 12px;
          position: relative;
          padding-left: 8px;
          line-height: 1.7;
        }

        .jansi-privacy-list li::before {
          content: '•';
          color: #dc2626;
          font-weight: bold;
          position: absolute;
          left: -15px;
          font-size: 1.2em;
        }

        .jansi-privacy-list li strong {
          color: #000000;
          font-weight: 600;
        }

        .jansi-privacy-highlight {
          color: #dc2626;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .jansi-privacy-page {
            padding: 30px 15px;
          }

          .jansi-privacy-container {
            padding: 0 15px;
          }

          .jansi-privacy-title {
            font-size: 2rem;
          }

          .jansi-privacy-intro {
            font-size: 1rem;
            padding: 18px;
            line-height: 1.7;
          }

          .jansi-privacy-section-title {
            font-size: 1.2rem;
          }

          .jansi-privacy-section-text {
            font-size: 0.95rem;
            line-height: 1.7;
          }

          .jansi-privacy-list {
            margin-left: 15px;
            padding-left: 10px;
          }
        }

        @media (max-width: 480px) {
          .jansi-privacy-page {
            padding: 25px 10px;
          }

          .jansi-privacy-container {
            padding: 0 10px;
          }

          .jansi-privacy-title {
            font-size: 1.75rem;
          }

          .jansi-privacy-date {
            font-size: 0.9rem;
          }

          .jansi-privacy-section-title {
            font-size: 1.1rem;
          }

          .jansi-privacy-section-text {
            font-size: 0.9rem;
            line-height: 1.6;
          }

          .jansi-privacy-list li {
            margin-bottom: 10px;
          }
          
          .jansi-privacy-intro {
            padding: 15px;
          }
        }

        @media print {
          .jansi-privacy-page {
            padding: 0;
          }
          
          .jansi-privacy-title {
            color: #000000;
          }
          
          .jansi-privacy-list li::before {
            color: #000000;
          }
        }
      `}</style>
    </div>
  </>);
};

export default Privacy;