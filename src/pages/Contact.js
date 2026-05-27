function Contact(){

return(

<div className="contact-container">

<div className="contact-header">

<h1>

Contact Us

</h1>

<p>

We would love to hear from you

</p>

</div>

<div className="contact-content">

<div className="contact-card">

<h2>

📧 Email

</h2>

<p>

support@smartcart.com

</p>

</div>

<div className="contact-card">

<h2>

📞 Phone

</h2>

<p>

+91 9876543210

</p>

</div>

<div className="contact-card">

<h2>

📍 Address

</h2>

<p>

Bangalore, India

</p>

</div>

</div>

<div className="contact-form">

<h2>

Send Message

</h2>

<input
type="text"
placeholder="Your Name"
/>

<input
type="email"
placeholder="Your Email"
/>

<textarea
placeholder="Your Message"
rows="5"
/>

<button>

Send

</button>

</div>

</div>

)

}

export default Contact;