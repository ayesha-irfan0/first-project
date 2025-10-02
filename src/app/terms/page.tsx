export default function TermsPage() {
  return (
    <main className="pt-24 max-w-4xl mx-auto px-6">
      <h1 className="text-4xl font-bold text-pink-600 mb-6">
        Terms & Conditions
      </h1>
      <p className="text-gray-700 mb-6">
        By using our services at Beauty Lounge, you agree to the following
        terms and conditions. Please read them carefully before booking or
        purchasing any services or products.
      </p>

      <div className="space-y-6 text-gray-700">
        <section>
          <h2 className="text-2xl font-semibold mb-2">1. Appointments</h2>
          <p>
            All appointments must be booked in advance. We request at least{" "}
            <strong>24 hours notice</strong> for cancellations or rescheduling.
            Missed appointments without prior notice may be charged a fee.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">2. Payments</h2>
          <p>
            Payments for services and products can be made via cash, card, or
            online payment. All prices are subject to change without prior
            notice. Promotional offers are valid only during the specified
            period.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">3. Refunds</h2>
          <p>
            We do not offer refunds for completed services. If you are unhappy
            with the service, please notify us within{" "}
            <strong>24 hours</strong>, and we will do our best to make it right.
            Refunds for products are only available if the product is unused,
            unopened, and returned within <strong>7 days</strong> of purchase.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">4. Health & Safety</h2>
          <p>
            Clients must inform our staff of any allergies, medical conditions,
            or skin sensitivities before the treatment. Beauty Lounge will not
            be held responsible for any reactions if such information is not
            disclosed.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">
            5. Liability & Damages
          </h2>
          <p>
            Beauty Lounge is not responsible for the loss or damage of personal
            belongings. Clients are advised to take care of their valuables at
            all times within the premises.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">6. Policy Updates</h2>
          <p>
            These terms & conditions may be updated at any time without prior
            notice. Continued use of our services implies acceptance of the most
            recent version.
          </p>
        </section>
      </div>
    </main>
  );
}
