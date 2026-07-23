import { contact } from "../data";

export default function Contact() {
  return (
    <section id="contact">
      <h2>
        <span className="material-symbols-outlined section-icon">mail</span>{" "}
        Contact
      </h2>
      <p>Email: {contact.email}</p>
      <p>GitHub: {contact.github}</p>
      <p>Address: {contact.address}</p>
      <p>Phone No. : {contact.phone}</p>
    </section>
  );
}
