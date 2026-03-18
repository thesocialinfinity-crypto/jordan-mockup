import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="page-shell">
      <Navbar />

      <main>
        <section className="section section-dark">
          <div className="container">
            <div className="section-head">
              <div className="kicker-line">
                <span className="eyebrow">Contact Page</span>
              </div>
              <h1>Let’s build something readers remember</h1>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
            </div>

            <div className="contact-grid">
              <div className="card">
                <div className="card-inner">
                  <h3>Contact Form Mockup</h3>
                  <p style={{ marginBottom: "1rem" }}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </p>

                  <div className="form-mock">
                    <div className="input-mock">Name</div>
                    <div className="input-mock">Email</div>
                    <div className="input-mock">Subject</div>
                    <div className="textarea-mock">Message</div>
                    <div>
                      <span className="btn btn-primary">Send Message</span>
                    </div>
                  </div>
                </div>
              </div>

              <aside className="card">
                <div className="card-inner">
                  <h3>Contact Details</h3>

                  <div className="contact-list">
                    <div className="contact-item">
                      <strong>Email</strong>
                      baddguyent@gmail.com
                    </div>

                    <div className="contact-item">
                      <strong>Phone</strong>
                      (515) 729-0885
                    </div>

                    <div className="contact-item">
                      <strong>Location</strong>
                      Iowa
                    </div>

                    <div className="contact-item">
                      <strong>Social</strong>
                      TikTok: @Baddguyentertainment
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}