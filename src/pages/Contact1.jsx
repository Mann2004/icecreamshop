import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Footer from "../component/Footer";
import Header from "../component/Header";
import Navbar from "../component/Navbar";
import Pagetitle from "../component/Pagetitle";

// Initialize EmailJS with your User ID
emailjs.init('qxBSY9oSbFIRBw2Wc');

function Contact1() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone_number: '',
    msg_subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendConfirmationEmail = (data) => {
    const templateParams = {
      to_name: data.name,
      to_email: data.email,
      subject: data.msg_subject,
      message: data.message,
      phone: data.phone_number
    };

    return emailjs.send(
      'service_ovap0j8', // Your EmailJS Service ID
      'template_3l8sr4n', // Your EmailJS Template ID
      templateParams
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // First submit to getform.io
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch('https://getform.io/f/bxooppva', {
        method: 'POST',
        body: formDataToSend,
      });

      if (response.ok) {
        // Then send confirmation email
        await sendConfirmationEmail(formData);
        
        // Reset form on successful submission
        setFormData({
          name: '',
          email: '',
          phone_number: '',
          msg_subject: '',
          message: ''
        });
        setSubmitStatus('success');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div>
        <Header/>
        <Navbar/>
        <Pagetitle title="Contact"/>
        
        <section className="contact-info-area ptb-70">
          <div className="container">
            <div className="row">
              <div className="col-lg-4 col-sm-6">
                <div className="single-contact-info">
                  <i className="bx bx-envelope" />
                  <h3>Email Us:</h3>
                  <a href="mailto:hello@example.com">support@ultrontechnologies.in</a>
                  <a href="mailto:info@example.com">support@venomtechnologies.in</a>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6">
                <div className="single-contact-info">
                  <i className="bx bx-phone-call" />
                  <h3>Call Us:</h3>
                  <a href="tel:+91 79904 56948">+91 79904 56948</a>
                  <a href="tel:+91 94090 68987">+91 94090 68987</a>
                </div>
              </div>
              <div className="col-lg-4 col-sm-6 offset-sm-3 offset-lg-0">
                <div className="single-contact-info">
                  <i className="bx bx-location-plus" />
                  <h3>Address:</h3>
                  <a href="#">202,Radhaswami Swamipia, Above Poptos</a>
                  <a href="#"> VV Nagar, Gujarat 388120</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-area pb-70">
          <div className="container">
            <div className="contact-wrap">
              <div className="section-title">
                <h2>Drop Us A Message For Any Query</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.</p>
              </div>
              
              {submitStatus === 'success' && (
                <div className="alert alert-success">
                  Message sent successfully! A confirmation has been sent to your email.
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="alert alert-danger">
                  Failed to send message. Please try again.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-lg-6 col-sm-6">
                    <div className="form-group">
                      <input 
                        type="text" 
                        name="name" 
                        value={formData.name}
                        onChange={handleChange}
                        className="form-control" 
                        required 
                        placeholder="Your Name" 
                      />
                      <div className="help-block with-errors" />
                    </div>
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <div className="form-group">
                      <input 
                        type="email" 
                        name="email" 
                        value={formData.email}
                        onChange={handleChange}
                        className="form-control" 
                        required 
                        placeholder="Your Email" 
                      />
                      <div className="help-block with-errors" />
                    </div>
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <div className="form-group">
                      <input 
                        type="text" 
                        name="phone_number" 
                        value={formData.phone_number}
                        onChange={handleChange}
                        className="form-control" 
                        required 
                        placeholder="Your Phone" 
                      />
                      <div className="help-block with-errors" />
                    </div>
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <div className="form-group">
                      <input 
                        type="text" 
                        name="msg_subject" 
                        value={formData.msg_subject}
                        onChange={handleChange}
                        className="form-control" 
                        required 
                        placeholder="Your Subject" 
                      />
                      <div className="help-block with-errors" />
                    </div>
                  </div>
                  <div className="col-lg-12 col-md-12">
                    <div className="form-group">
                      <textarea 
                        name="message" 
                        className="form-control" 
                        value={formData.message}
                        onChange={handleChange}
                        cols={30} 
                        rows={8} 
                        required 
                        placeholder="Your Message"
                      />
                      <div className="help-block with-errors" />
                    </div>
                  </div>
                  <div className="col-lg-12 col-md-12">
                    <button 
                      type="submit" 
                      className="default-btn four"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                    <div id="msgSubmit" className="h3 text-center hidden" />
                    <div className="clearfix" />
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>

        <div className="map-area pb-70">
          <div className="container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.81419667722!2d72.92176257475644!3d22.548631933849464!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e4f9b4f29c001%3A0x6f36f98b301bc841!2sUltron%20Technologies%20-%20Final%20Year%20Internship%20%7C%20Live%20Project%20Training!5e0!3m2!1sen!2sin!4v1736229718109!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Company Location"
            ></iframe>
          </div>
        </div>

        <section className="subscribe-area">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <h2>Subscribe Now</h2>
                <p>Subscribe for getting our latest items update regularly</p>
              </div>
              <div className="col-lg-6">
                <form className="newsletter-form" method="post">
                  <input 
                    type="email" 
                    className="form-control" 
                    placeholder="Enter Your Email" 
                    name="EMAIL" 
                    required 
                    autoComplete="off" 
                  />
                  <button className="default-btn" type="submit">
                    Subscribe
                  </button>
                  <div id="validator-newsletter" className="form-result" />
                </form>
              </div>
            </div>
          </div>
        </section>
        
        <Footer/>
        
        <div className="go-top">
          <i className="bx bx-chevrons-up" />
        </div>
      </div>
    </>
  );
}

export default Contact1;