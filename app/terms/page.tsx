import { pageMetadata } from "@/lib/seo";
import "./terms.css";
export const metadata = pageMetadata({
  title: "Terms and Conditions",
  path: "/terms",
  description:
    "FormGate and RenderKit pricing, service usage, subscriptions, cancellations and refunds.",
});
export default function Terms() {
  return (
    <article className="service-terms">
      <div className="read-intro">
        <span>Effective 25 December 2026</span>
        <h1>Terms and Conditions</h1>
        <p>
          Royal Simpson Pinto operates FormGate and RenderKit. All prices below
          are monthly, in USD.
        </p>
        <nav>
          <a href="#usage">Usage</a> <a href="#billing">Billing</a>{" "}
          <a href="#cancellation">Cancellation</a>{" "}
          <a href="#refunds">Refunds</a>
        </nav>
      </div>
      <div className="read-body legal">
        <section>
          <h2>FormGate</h2>
          <p>
            Collect website form submissions, manage an inbox and forward
            messages by email or webhook.
          </p>
          <p>
            <strong>Free $0 · Starter $5 · Pro $12 · Agency $29</strong>
          </p>
          <p>
            500, 5,000, 25,000 or 100,000 inbox submissions per calendar month
            (UTC), respectively. Spam and attachment restrictions apply.
          </p>
          <nav>
            <a href="https://formgate.royalpinto007.com/pricing">Plans</a>{" "}
            <a href="https://formgate.royalpinto007.com/account">Account</a>{" "}
            <a href="https://formgate.royalpinto007.com/policies#privacy">
              Privacy
            </a>{" "}
            <a href="https://api.formgate.royalpinto007.com/">API</a>
          </nav>
        </section>
        <section>
          <h2>RenderKit</h2>
          <p>
            Create PDFs, screenshots and social preview images from HTML, public
            URLs or text.
          </p>
          <p>
            <strong>Sandbox $0 · Hobby $9 · Growth $29 · Scale $79</strong>
          </p>
          <p>
            Sandbox files are watermarked. Paid plans include 2,500, 15,000 or
            60,000 successful renders per billing period, respectively. Failed
            renders do not count.
          </p>
          <nav>
            <a href="https://renderkit.royalpinto007.com/pricing">Plans</a>{" "}
            <a href="https://renderkit.royalpinto007.com/account">Account</a>{" "}
            <a href="https://renderkit.royalpinto007.com/policies#privacy">
              Privacy
            </a>{" "}
            <a href="https://api.renderkit.royalpinto007.com/">API</a>
          </nav>
        </section>
        <section id="usage">
          <h2>Using the services</h2>
          <p>
            By using these services you agree to these terms. Keep your account
            and API keys secure. Only process material you have permission to
            use. Do not send spam, unlawful content or sensitive personal
            records, bypass limits or interfere with other users. We may suspend
            access for abuse. Keep your own backups.
          </p>
        </section>
        <section id="billing">
          <h2>Subscriptions and billing</h2>
          <p>
            Prices are in USD per month. Free use requires no purchase. Dodo
            Payments processes paid subscriptions as merchant of record.
            Checkout shows applicable taxes and the total before payment. Paid
            access starts after payment confirmation. Your payment method is
            charged monthly until you cancel or the subscription ends. Usage
            stops at the plan limit without automatic overage charges.
          </p>
        </section>
        <section id="cancellation">
          <h2>How to cancel</h2>
          <p>
            Sign in to the product you purchased, open Account, choose Manage
            subscription and cancel in the billing portal before the next
            renewal. Check the effective date shown in the portal. You can also
            contact support if you cannot access your account. Cancellation
            stops future renewals and does not automatically refund earlier
            payments.
          </p>
        </section>
        <section id="refunds">
          <h2>Refunds and support</h2>
          <p>
            For duplicate charges, billing errors or problems with delivery,
            email{" "}
            <a href="mailto:royalpinto007@gmail.com">royalpinto007@gmail.com</a>{" "}
            with your account email, order ID and a description of the issue.
            Never send card details. We review requests individually with Dodo
            Payments. Approved refunds go to the original payment method. Your
            statutory rights remain unaffected.
          </p>
        </section>
      </div>
    </article>
  );
}
