import { useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function ContactForm() {
  const [params] = useSearchParams();
  const startType = params.get("type") === "appointment" ? "appointment" : "general";

  const [values, setValues] = useState({
    type: startType,
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setValues({ ...values, [e.target.name]: e.target.value });
    setSent(false);
  }

  function validate() {
    const newErrors = {};

    if (values.name.trim().length < 2) {
      newErrors.name = "Enter your name.";
    }
    if (!values.email.includes("@") || !values.email.includes(".")) {
      newErrors.email = "Enter a valid email.";
    }
    if (!/^[6-9]\d{9}$/.test(values.phone)) {
      newErrors.phone = "Enter a 10-digit mobile number.";
    }
    if (values.message.trim().length < 10) {
      newErrors.message = "Write at least 10 characters.";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);
    setSent(false);

    if (Object.keys(newErrors).length === 0) {
      setSent(true);
      setValues({ type: values.type, name: "", email: "", phone: "", message: "" });
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="type">Enquiry type</label>
      <select id="type" name="type" value={values.type} onChange={handleChange}>
        <option value="general">General enquiry</option>
        <option value="appointment">Appointment request</option>
      </select>

      <div>
        <label htmlFor="name">Name</label>
        <input id="name" name="name" type="text" value={values.name} onChange={handleChange} />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" value={values.email} onChange={handleChange} />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="phone">Phone number</label>
        <input id="phone" name="phone" type="tel" value={values.phone} onChange={handleChange} />
        {errors.phone && <p className="error">{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" rows="4" value={values.message} onChange={handleChange} />
        {errors.message && <p className="error">{errors.message}</p>}
      </div>

      <button type="submit" className="btn btn-primary">Send</button>
      {sent && <p className="success">Form checked successfully. This is a demo, so nothing was sent.</p>}
    </form>
  );
}