import Hero from '../components/hero';



const Terms = () => {
  const heroContent = {
    title: "Terms",
    subtitle: "Get in touch with our team for inquiries, support, or feedback",
  };

  const breadcrumbsContact = [
    { label: "Home", link: "/" },
    { label: "Terms and Conditions" },
  ];

  return (<>
  <Hero heroContetnt={heroContent} breadcrumbs={breadcrumbsContact} />
    <div className="jansi-terms-page">
      <div className="jansi-terms-container">
        <header className="jansi-terms-header">
          <h1 className="jansi-terms-title">Terms & Conditions</h1>
          <p className="jansi-terms-date">Last updated: {new Date().toLocaleDateString()}</p>
        </header>

        <div className="jansi-terms-content">
          <section className="jansi-terms-section">
            <p className="jansi-terms-intro">
              Welcome to Jansi Kiia. By accessing or using this website, you agree to be bound by these Terms and Conditions, which govern our relationship with you regarding this site. If you disagree with any part of these terms, please discontinue use immediately.
            </p>
          </section>

          <section className="jansi-terms-section">
            <h2 className="jansi-section-title">1. Use of the Website</h2>
            <p className="jansi-section-text">
              You agree to use this website only for lawful purposes and in a manner that doesn't infringe others' rights or restrict their use. Prohibited activities include harassment, transmitting offensive content, disrupting website operations, or attempting unauthorized access. We reserve the right to terminate or restrict access for violations.
            </p>
          </section>

          <section className="jansi-terms-section">
            <h2 className="jansi-section-title">2. Intellectual Property</h2>
            <p className="jansi-section-text">
              All content on this website is the exclusive property of Jansi Kiia or its content suppliers, protected by copyright, trademark, and other intellectual property laws. You may not copy, reproduce, modify, distribute, or commercially exploit any content without our express written permission. Limited personal, non-commercial use is permitted if copyright notices remain intact.
            </p>
          </section>

          <section className="jansi-terms-section">
            <h2 className="jansi-section-title">3. Products & Services</h2>
            <p className="jansi-section-text">
              Product descriptions are provided for informational purposes only. While we strive for accuracy, we cannot guarantee exact color or specification matches across all devices. Prices are subject to change without notice. All products are subject to availability, and we reserve the right to limit quantities, discontinue items, or modify specifications.
            </p>
          </section>

          <section className="jansi-terms-section">
            <h2 className="jansi-section-title">4. User Content</h2>
            <p className="jansi-section-text">
              When you submit content, you grant Jansi Kiia a non-exclusive, worldwide license to use, reproduce, and display it. You represent that you own or have permission for submitted content. We reserve the right to remove inappropriate content without notice. You're solely responsible for your submissions and their accuracy.
            </p>
          </section>

          <section className="jansi-terms-section">
            <h2 className="jansi-section-title">5. Limitation of Liability</h2>
            <p className="jansi-section-text">
              Jansi Kiia isn't liable for direct, indirect, incidental, or consequential damages resulting from website use, including but not limited to data loss, service interruptions, or unauthorized access. This limitation applies to the fullest extent permitted by law. Some jurisdictions don't allow these limitations, so they may not apply to you.
            </p>
          </section>

          <section className="jansi-terms-section">
            <h2 className="jansi-section-title">6. External Links</h2>
            <p className="jansi-section-text">
              Our website may contain links to third-party sites. We don't control these sites and aren't responsible for their content, privacy policies, security, or practices. Accessing third-party links is at your own risk. We advise reviewing their terms before engaging. Link inclusion doesn't imply endorsement or partnership.
            </p>
          </section>

          <section className="jansi-terms-section">
            <h2 className="jansi-section-title">7. Changes to Terms</h2>
            <p className="jansi-section-text">
              We reserve the right to update these Terms periodically to reflect changes in our practices or legal requirements. Significant changes will be communicated via website notice or email when possible. Continued website use after changes constitutes acceptance. Review these Terms regularly to stay informed of updates.
            </p>
          </section>

          <section className="jansi-terms-section">
            <h2 className="jansi-section-title">8. Governing Law</h2>
            <p className="jansi-section-text">
              These Terms are governed by and construed in accordance with the laws of [Your Country/State], without regard to conflict of law principles. Any disputes shall be subject to the exclusive jurisdiction of courts in [Your City/Region]. If any provision is deemed invalid, the remaining provisions remain in full effect.
            </p>
          </section>

          {/* <section className="jansi-terms-section">
            <h2 className="jansi-section-title">9. Contact</h2>
            <p className="jansi-section-text">
              For questions, concerns, or clarifications about these Terms, please contact us:
              <br /><br />
              Email: <span className="jansi-highlight-text">[your email address]</span>
              <br />
              Address: <span className="jansi-highlight-text">[your physical address]</span>
              <br />
              Phone: <span className="jansi-highlight-text">[your contact number]</span>
              <br /><br />
              We aim to respond to all inquiries within 2 business days. For urgent matters, please call during business hours.
            </p>
          </section> */}
        </div>
      </div>

      <style jsx>{`
        .jansi-terms-page {
          min-height: 100vh;
          background-color: #ffffff;
          color: #000000;
          padding: 40px 20px;
        }

        .jansi-terms-container {
          max-width: 1000px;
          margin: 0 auto;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
          padding: 0 20px;
        }

        .jansi-terms-header {
          margin-bottom: 40px;
          border-bottom: 2px solid #f0f0f0;
          padding-bottom: 20px;
        }

        .jansi-terms-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #000000;
          margin-bottom: 10px;
          letter-spacing: -0.5px;
        }

        .jansi-terms-date {
          font-size: 0.95rem;
          color: #666;
          font-weight: 400;
        }

        .jansi-terms-content {
          line-height: 1.8;
        }

        .jansi-terms-section {
          margin-bottom: 35px;
        }

        .jansi-terms-intro {
          font-size: 1.1rem;
          color: #333;
          margin-bottom: 35px;
          padding: 22px;
          background-color: #fafafa;
          border-left: 3px solid #dc2626;
          line-height: 1.8;
        }

        .jansi-section-title {
          font-size: 1.4rem;
          font-weight: 600;
          color: #000000;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 1px solid #e5e5e5;
          position: relative;
        }

        .jansi-section-title::before {
          content: '';
          position: absolute;
          left: 0;
          bottom: -1px;
          width: 60px;
          height: 2px;
          background-color: #dc2626;
        }

        .jansi-section-text {
          font-size: 1rem;
          color: #333;
          margin-bottom: 10px;
          line-height: 1.8;
        }

        .jansi-highlight-text {
          color: #dc2626;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .jansi-terms-page {
            padding: 30px 15px;
          }

          .jansi-terms-container {
            padding: 0 15px;
          }

          .jansi-terms-title {
            font-size: 2rem;
          }

          .jansi-terms-intro {
            font-size: 1rem;
            padding: 18px;
            line-height: 1.7;
          }

          .jansi-section-title {
            font-size: 1.2rem;
          }

          .jansi-section-text {
            font-size: 0.95rem;
            line-height: 1.7;
          }
        }

        @media (max-width: 480px) {
          .jansi-terms-page {
            padding: 25px 10px;
          }

          .jansi-terms-container {
            padding: 0 10px;
          }

          .jansi-terms-title {
            font-size: 1.75rem;
          }

          .jansi-terms-date {
            font-size: 0.9rem;
          }

          .jansi-section-title {
            font-size: 1.1rem;
          }

          .jansi-section-text {
            font-size: 0.9rem;
            line-height: 1.6;
          }
          
          .jansi-terms-intro {
            padding: 15px;
          }
        }

        @media print {
          .jansi-terms-page {
            padding: 0;
          }
          
          .jansi-terms-title {
            color: #000000;
          }
        }
      `}</style>
    </div>
  </>);
};

export default Terms;