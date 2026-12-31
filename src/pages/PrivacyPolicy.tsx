export default function PrivacyPolicy() {
  return (
    <section className="section-pad bg-brand-black pt-32 sm:pt-40">
      <div className="container-x mx-auto max-w-3xl">
        <span className="accent-bar" />
        <h1 className="heading-lg mt-5">Privacy Policy</h1>
        <p className="mt-3 text-sm text-white/50">Last updated: January 2026</p>

        <div className="mt-10 space-y-8 text-white/75">
          <section>
            <h2 className="text-xl font-bold text-white">Information We Collect</h2>
            <p className="mt-3">
              When you contact 254 Junk Removal or submit a quote request through this website, we
              collect the information you provide, such as your name, phone number, email address,
              property location, and details about the items or services you need.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">How We Use Your Information</h2>
            <p className="mt-3">
              We use the information you provide to respond to your inquiry, prepare quotes, schedule
              services, and communicate with you about your project. We do not sell or share your
              personal information with third parties for their own marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">Cookies &amp; Analytics</h2>
            <p className="mt-3">
              This website may use standard analytics tools to understand how visitors use the site,
              such as which pages are viewed. This information is aggregated and does not identify you
              personally.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">Data Retention</h2>
            <p className="mt-3">
              We keep quote requests and related communications only as long as needed to provide our
              services and for reasonable record-keeping purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">Your Choices</h2>
            <p className="mt-3">
              You may contact us at any time to ask what information we hold about you, request a
              correction, or ask us to delete your information, subject to applicable record-keeping
              requirements.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white">Contact Us</h2>
            <p className="mt-3">
              Questions about this policy? Call us at{' '}
              <a href="tel:+13528746528" className="font-bold text-brand-orange hover:underline">
                (352) 874-6528
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
