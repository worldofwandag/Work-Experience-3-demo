import ContactForm from '@/components/forms/ContactForm'

export default function ContactPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Let&rsquo;s set your first goal</h1>
          <p className="lead">
            Tell us a little about your business and we&rsquo;ll book a free 45-minute goal-setting session. Questions
            about your account are welcome too.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-layout">
          <ContactForm />
          <aside className="panel">
            <h3>Email</h3>
            <p>hello@calicomedia.co</p>
            <h3>Phone</h3>
            <p>0117 496 0382, Monday to Friday, 9am to 5:30pm</p>
            <h3>Office</h3>
            <p>Calico Media Ltd, 4 Cheese Lane, Bristol BS2 0JJ</p>
          </aside>
        </div>
      </section>
    </>
  )
}
