import Link from "next/link";
import styles from "./page.module.css";

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <h1>Privacy Policy</h1>
        <h2>GYM Purpose</h2>
      </div>
      <div className={styles.content}>
        <ul className={styles.validity}>
          <li>
            Last Updated: <span>{new Date().toDateString()}</span>
          </li>
          <li>
            Company Name: <span>GYM Purpose</span>
          </li>
          <li>
            Operating <span>Country: Ghana</span>
          </li>
          <li>
            Website:{" "}
            <Link href="https://gym-purpose.kencoding.dev">
              https://gym-purpose.kencoding.dev
            </Link>
          </li>
          <li>
            Registered Address: <span>F1549 Djaba Rd., Somanya</span>
          </li>
        </ul>
        <br />
        <p>
          GYM Purpose (“we”, “us”, “our”) is committed to protecting your
          privacy. This Privacy Policy explains how we collect, use, disclose,
          and protect your personal information when you visit our website or
          use our services.
          <br />
          <br />
          By accessing or using our platform, you agree to the practices
          described in this Privacy Policy.
        </p>
        <br />
        <hr />
        <br />
        <ol className={styles.policies}>
          <li>
            <h2>Information We Collect</h2>
            <p>
              We collect information that helps us provide and improve our
              services
            </p>
            <br />
            <h3>Information You Provide to Us</h3>
            <ul>
              <li>
                <span>Account Information:</span> name, email address, phone
                number, password.
              </li>
              <li>
                <span>Order Details:</span> items purchased, delivery address,
                billing address
              </li>
              <li>
                <span>Payment Information:</span> mobile money, debit/credit
                card, Paystack details (processed securely by third-party
                providers; we do not store full payment details)
              </li>
              <li>
                <span>Customer Support:</span> messages, inquiries, and any
                information you send to us.
              </li>
            </ul>
            <br />
            <h3>Information Automatically Collected</h3>
            <p>When you visit our website, we may automatically collect:</p>
            <ul>
              <li>
                Device information (browser type, IP address, device model)
              </li>
              <li>Log data (pages visited, duration, click events)</li>
              <li>
                Cookies and tracking technologies for personalization and
                analytics
              </li>
            </ul>
            <br />
            <h3>Third-Party Data</h3>
            <p>We may receive information from:</p>
            <ul>
              <li>Payment processors (Paystack)</li>
              <li>Delivery partners</li>
              <li>Analytics providers (e.g., Google Analytics)</li>
            </ul>
            <p>
              This information is used to complete transactions and improve
              service delivery
            </p>
          </li>
          <br />
          <li>
            <h2>How We Use Your Information</h2>
            <p>We use your personal information to:</p>
            <ul>
              <li>Process and deliver orders</li>
              <li>Manage user accounts</li>
              <li>
                Communicate with you regarding purchases, updates, and
                promotions
              </li>
              <li>Improve the website's performance and user experience</li>
              <li>Detect and prevent fraud</li>
              <li>Comply with legal obligations</li>
              <li>Personalize marketing campaigns (only when you opt-in)</li>
            </ul>
          </li>
          <br />
          <li>
            <h2>
              Legal Basis for Processing (Ghana & International Standards)
            </h2>
            <p>We process your data based on:</p>
            <ul>
              <li>Your consent (e.g., for marketing communications)</li>
              <li>Contractual necessity (e.g., processing your order)</li>
              <li>Legal compliance</li>
              <li>
                Legitimate business interests, such as preventing fraud and
                improving services
              </li>
            </ul>
          </li>
          <br />
          <li>
            <h2>Sharing of Personal Information</h2>
            <p>
              We do not sell your personal data. <br />
              However, we may share information with trusted partners only when
              necessary:
            </p>
            <ul>
              <li>Payment processors (e.g., Paystack)</li>
              <li>Mobile Money service providers</li>
              <li>Delivery companies</li>
              <li>IT service providers (hosting, analytics, email services)</li>
              <li>Legal authorities, if required by law</li>
            </ul>
            <p>All partners are required to protect your information.</p>
          </li>
          <br />
          <li>
            <h2>Payment Information</h2>
            <p>
              GYM Purpose uses secure third-party payment partners.
              <br />
              <strong>
                We do not store your card or Mobile Money account numbers.
              </strong>
              <br />
              <br />
              Payments are handled through:
            </p>
            <ul>
              <li>Paystack</li>
              <li>Mobile Money operators</li>
              <li>Banking and card networks</li>
            </ul>
            <p>These partners use strong encryption and security protocols.</p>
          </li>
          <br />
          <li>
            <h2>Cookies & Tracking</h2>
            <p>We use cookies to:</p>
            <ul>
              <li>Remember your preferences</li>
              <li>Enhance user experience</li>
              <li>Track analytics and traffic patterns</li>
              <li>Support advertising and remarketing (where enabled)</li>
            </ul>
            <p>
              You can disable cookies in your browser, but some features may not
              work properly.
            </p>
          </li>
          <br />
          <li>
            <h2>Data Retention</h2>
            <p>We retain your information only as long as necessary for:</p>
            <ul>
              <li>Completing transactions</li>
              <li>Accounting and tax purposes</li>
              <li>Maintaining account history</li>
              <li>Legal compliance</li>
            </ul>
            <p>
              You may request deletion of your account or personal data at any
              time (see Section 10).
            </p>
          </li>
          <br />
          <li>
            <h2>Data Security</h2>
            <p>
              We use appropriate security measures to protect your data,
              including:
            </p>
            <ul>
              <li>Encrypted connections (HTTPS)</li>
              <li>Secure servers</li>
              <li>Limited access controls</li>
              <li>Fraud monitoring tools</li>
            </ul>
            <p>
              However, no online system is 100% secure. You share information at
              your own risk.
            </p>
          </li>
          <br />
          <li>
            <h2>Children's Privacy</h2>
            <p>
              Our website is not directed toward children under 13.
              <br />
              We do not knowingly collect information from minors without
              parental consent.
            </p>
          </li>
          <br />
          <li>
            <h2>Your Rights</h2>
            <p>
              Depending on local and international privacy laws, you may have
              the right to:
            </p>
            <ul>
              <li>Access the personal data we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your data</li>
              <li>Opt out of marketing communications</li>
              <li>Withdraw consent at any time</li>
              <li>Request a copy of your data</li>
              <li>
                Lodge a complaint with Ghanaian data protection authorities
              </li>
            </ul>
            <p>
              To exercise any rights, contact us at: contact@kencoding.dev
              <br />
              Email: support@kencoding.dev
            </p>
          </li>
          <br />
          <li>
            <h2>Third-Party Links</h2>
            <p>
              Our website may contain links to external sites.
              <br />
              We are not responsible for the privacy practices of such sites.
            </p>
          </li>
          <br />
          <li>
            <h2>Updates to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time.
              <br />
              We will post the updated version on this page with a new "Last
              Updated" date.
              <br />
              <br />
              Continued use of our website after changes means you accept the
              updated policy.
            </p>
          </li>
          <br />
          <li>
            <h2>Contact Us</h2>
            <p>If you have questions about this Privacy Policy, contact us:</p>
            <br />
            <h3>GYM Purpose</h3>
            <ul>
              <li>Email: support@kencoding.dev</li>
              <li>Phone: +233 545 744 331</li>
              <li>Address: F1549 Djaba Rd., Somanya</li>
            </ul>
          </li>
        </ol>
        <br />
        <br />
      </div>
    </div>
  );
}
