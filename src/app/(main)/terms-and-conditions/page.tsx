import Link from "next/link";
import styles from "./page.module.css";

export default function TermsAndConditionsPage() {
  return (
    <div className={styles.page}>
      {/* TODO: Add FAQ page */}
      <div className={styles.banner}>
        <h1>Terms & Conditions</h1>
        <h2>GYM Purpose</h2>
      </div>
      <div className={styles.content}>
        <div>
          <ul className={styles.validity}>
            <li>
              Last Updated: <span>{new Date().toDateString()}</span>
            </li>
            <li>
              Effective Date: <span>{new Date().toDateString()}</span>
            </li>
            <li>
              Company Name: <span>GYM Purpose</span>
            </li>
            <li>
              Operating Country: <span>Ghana</span>
            </li>
            <li>
              Website:{" "}
              <Link href="https://gym-purpose.kencoding.dev">
                https://gym-purpose.kencoding.dev
              </Link>
            </li>
            <li>
              Registered Address: <span>F1549 Djaba, Rd., Somanya</span>
            </li>
          </ul>
          <br />
          <p>
            Welcome to GYM Purpose. These Terms and Conditions govern your use
            of our website, services, and online store. By accessing or using
            our platform, you agree to be bound by these Terms. If you do not
            agree, please discontinue use of the site immediately.
          </p>
          <br />
          <hr />
          <br />
          <ul className={styles.terms}>
            <li>
              <h2>Eligibility</h2>
              <p>
                Our website is open to all users. However, by creating an
                account or making a purchase, you confirm that:
              </p>
              <ul>
                <li>
                  You are at least 18 years old, or you have the
                  permission/supervision of a parent or guardian.
                </li>
                <li>
                  You have the legal capacity to enter into a binding agreement.
                </li>
                <li>You are using the platform only for lawful purposes</li>
              </ul>
            </li>
            <br />
            <li>
              <h2>Account Registration</h2>
              <p>
                To access certain features, users must create an account. You
                agree to:
              </p>
              <ul>
                <li>Provide accurate and complete information</li>
                <li>Keep your login details secure</li>
                <li>Notify us immediately of any unauthorized use.</li>
              </ul>
              <p>
                We reserve the right to suspend or terminate accounts for
                suspicious activity or violation of these Terms
              </p>
            </li>
            <br />
            <li>
              <h2>Products & Availability</h2>
              <p>
                GYM Purpose sells gym wear, fitness apparel, and related
                accessories. We make every effort to ensure product information
                is accurate; however:
              </p>
              <ul>
                <li>
                  Colours may vary slightly due to device display settings
                </li>
                <li>Stock availability is not guaranteed</li>
                <li>
                  We reserve the right to modify, update, or discontinue
                  products at any time
                </li>
              </ul>
            </li>
            <br />
            <li>
              <h2>Pricing & Payments</h2>
              <p>
                All prices displayed include applicable taxes unless otherwise
                stated. We accept the following payment methods:
              </p>
              <ul>
                <li>Mobile Money (MTN, Vodafone, AirtelTigo)</li>
                <li>Debit/Credit Card Payments</li>
              </ul>
              <p>
                By placing an order, you authorize us or our payment partners to
                charge the provided payment method.
              </p>
              <p>
                <strong>NOTE</strong> <br />
                We do not store full payment details. All transactions are
                processed securely through trusted third-party payment
                providers.
              </p>
            </li>
            <br />
            <li>
              <h2>Order Processing & Delivery</h2>
              <p>Orders are processed once payment is confirmed</p>
              <h3>Delivery</h3>
              <ul>
                <li>Delivery is currently available within Ghana only.</li>
                <li>
                  Delivery fees, timelines, and options will be communicated
                  during checkout or after the order is placed based on your
                  delivery destination.
                </li>
                <li>
                  Delays caused by courier services, public holidays, or
                  unforeseen circumstances are not the responsibility of GYM
                  Purpose.
                </li>
              </ul>
            </li>
            <br />
            <li>
              <h2>Returns, Exchanges & Refunds</h2>

              <p>We want you to be satisfied with your purchase.</p>
              <br />
              <h3>Eligibility for Refund/Exchange</h3>
              <p>Refunds or exchanges may be approved if</p>
              <ul>
                <li>The item is not damaged</li>
                <li>The item is unused and in original packaging</li>
                <li>A request is made within 7 days of delivery.</li>
              </ul>
              <p>We do not offer refunds for:</p>
              <ul>
                <li>Items damaged due to customer negligence</li>
                <li>Clearance or discounted items unless defective.</li>
              </ul>
              <p>
                Customers are responsible for return shipping fees unless the
                error is from our end.
              </p>
            </li>
            <br />
            <li>
              <h2>Intellectual Property</h2>
              <p>
                All content on this website—including logos, images, designs,
                graphics, text, and branding—is the intellectual property of GYM
                Purpose.
              </p>
              <p>
                You may not copy, reproduce, distribute, or use any material
                without written permission.
              </p>
            </li>
            <br />
            <li>
              <h2>User Conduct</h2>
              <p>Users agree not to:</p>
              <ul>
                <li>Engage in fraudulent transactions</li>
                <li>Interfere with website functionality</li>
                <li>Upload harmful files, malicious code, or spam</li>
                <li>Harass staff or other users</li>
              </ul>
              <p>
                Violation of this section may lead to account suspension or
                legal action.
              </p>
            </li>
            <br />
            <li>
              <h2>Third-Party Services</h2>
              <p>
                Our website may integrate third-party services (e.g., Paystack,
                delivery partners). We are not responsible for the content,
                policies, or actions of these third parties.
              </p>
            </li>
            <br />
            <li>
              <h2>Limitation of Liability</h2>
              <p>GYM Purpose is not liable for:</p>
              <ul>
                <li>Any indirect, incidental, or consequential damages</li>
                <li>
                  Losses arising from delayed delivery, payment delays, or
                  product availability
                </li>
                <li>Any misuse of purchased products.</li>
              </ul>
              <p>
                Our maximum liability is limited to the amount paid for the
                specific product purchased.
              </p>
            </li>
            <br />
            <li>
              <h2>Privacy Policy</h2>
              <p>
                Your personal information is handled in accordance with our
                Privacy Policy, available on the website
              </p>
              <p>
                By using our platform, you consent to the collection and
                processing of data as outlined there.
              </p>
            </li>
            <br />
            <li>
              <h2>Modifications to Terms</h2>
              <p>
                We may update these Terms from time to time. Changes will be
                posted on this page with a revised effective date. Continued use
                of the website constitutes acceptance of any updates.
              </p>
            </li>
            <br />
            <li>
              <h2>Governing Law</h2>
              <p>These Terms are governed by the laws of Ghana</p>
              <p>
                Any disputes shall be resolved through negotiation or, if
                necessary, in the appropriate Ghanaian courts
              </p>
            </li>
            <br />
            <li>
              <h2>Contact Information</h2>
              <p>For questions, concerns, or support, contact us:</p>
              <br />
              <ul>
                <li>
                  Email: <span>contact@kencoding.dev</span>
                </li>
                <li>
                  Phone: <span>+233 545 744 331</span>
                </li>
                <li>
                  Address: <span>F1549 Djaba Rd., Somanya</span>
                </li>
              </ul>
            </li>
          </ul>
          <br />
        </div>
        <div>
          <div className={styles.secondary}>
            <div className={styles.questions}>
              <h2>Have a Question for GYM Purpose?</h2>
              <h4>Visit our FAQ page for information regarding</h4>
              <ul>
                <li>Products</li>
                <li>Orders</li>
                <li>Delivery</li>
                <li>Discounts and more</li>
              </ul>
            </div>
            <br />
            <h2>Featured Products</h2>

            <div>
              <img src="/img/tnc.jpg" alt="featured products" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
