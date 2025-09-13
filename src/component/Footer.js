
import { useState } from 'react';
import '../Style/Footer.css'

export default function Footer() {

  const [loading,setLoading]=useState(false)
  const [message,setmessage]=useState("");
  const [messageType,setmessageType]=useState("")

  const [formData, setFormData] = useState({
      name: "",
      phone:"",
      email: "",
      product:"",
      message: "",
    });

    const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

const url = process.env.REACT_APP_API_URL;

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch(`${url}/api/user/form`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (data.success) {
      setmessage(data.message+" Our team will call you soon.Thank you");
      setmessageType("success")
      setFormData({ name: "", phone: "", email: "", message: "" });
    } else {
      alert("Something went wrong. Please try again.");
    }
  } catch (error) {
    console.error("Error submitting form:", error);
    setmessage("Server error. Please try later.");
    setmessageType("error")
  }finally{
    setLoading(false)
  }
};


  return (
    <footer className="footer">
      <h1 className="footer-title">Contact Us</h1>

      <div className="footer-box">
        {/* Left side */}
        <div className="footer-info">
          <h2>Get In Touch</h2>
          <p><strong>Our Location:</strong></p>
          <p>Dhaka, Uttara Sector-17, Road-4, House-402</p>
          <p><strong>Email:</strong> raikikhan@gmail.com</p>
          <p><strong>Phone:</strong> 018-505-111-58</p>
           <a href="https://www.facebook.com/profile.php?id=61580370548112" target='blank'>
           <h1>Facebook</h1>
           </a>
          <a href="https://www.youtube.com/channel/UCJREIgcwZvdzjfm4hzHJuwQ" target='blank'>
          <h1>YouTube</h1>
           </a>
        </div>

        {/* Right side */}
        <div className="footer-form-box">
          <form className="footer-form" onSubmit={handleSubmit}>
            {/** Show Message */}
            <p>{message && (<p className={`form-message ${messageType}`}>{message}</p>)}</p>
            <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="phone"
            placeholder="Enter Your Phone Nunber"
            value={formData.phone}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
           <label htmlFor="product">Select Product:</label>
        <select
          id="product"
          name="product"
          value={formData.product}
          onChange={handleChange}
          required
        >
          <option value="">-- Choose a product --</option>
          <option value="Portfolio Website">Portfolio Website</option>
          <option value="Business Website">Business Website</option>
          <option value="E-Commerce Website">E-Commerce Website</option>
          <option value="Custom Web App">Custom Web App</option>
        </select>
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />
          <p className='privacy'>We respect your privacy. We’ll only use this information to respond to your request. We will never sell your data. By submitting, you agree to our Privacy Policy.<a href='/policy'>See Policy</a></p>
            <button type="submit"  disabled={loading}>{loading?(<><span className='spinner'></span> Loading...</>):("Send Message")}</button>
          </form>
        </div>
      </div>
    </footer>
  );
}
