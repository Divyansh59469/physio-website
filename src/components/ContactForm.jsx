import { useState } from "react";
import { useSearchParams } from "react-router-dom";

const fields = [
  { name: "name", label: "Name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone number", type: "tel" },
  { name: "message", label: "Message", type: "textarea" },
];

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Enter a valid email.";
  if (!/^[6-9]\d{9}$/.test(values.phone)) errors.phone = "Enter a 10-digit mobile number.";
  if (values.message.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

const empty = { name: "", email: "", phone: "", message: "" };

export default function ContactForm() {
  const [params] = useSearchParams();
  const [values, setValues] = useState({
    ...empty,
    type: params.get("type") === "appointment" ? "appointment" : "general",
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent(true);
      setValues({ ...empty, type: values.type });
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="type">Enquiry type</label>
      <select id="type" name="type" value={values.type} onChange={handleChange}>
        <option value="general">General enquiry</option>
        <option value="appointment">Appointment request</option>
      </select>

      {fields.map(({ name, label, type }) => {
        const Field = type === "textarea" ? "textarea" : "input";
        return (
          <div key={name}>
            <label htmlFor={name}>{label}</label>
            <Field
              id={name}
              name={name}
              type={type === "textarea" ? undefined : type}
              rows={type === "textarea" ? 4 : undefined}
              value={values[name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[name])}
            />
            {errors[name] && <p className="error" role="alert">{errors[name]}</p>}
          </div>
        );
      })}

      <button type="submit" className="btn btn-primary">Send</button>
      {sent && (
        <p className="success" role="status">
          Form checked successfully. This is a demo, so nothing was sent.
        </p>
      )}
    </form>
  );
}