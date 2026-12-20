import FormItself from "@/components/utils/formItself";
export default function ContactMe() {
  return (
    <section className="blockline contact [&_a]:underline-offset-4 [&_a:hover]:underline" id="Contact">
      <div>
        <span className="availability mb-5">Available for hire</span>
        <h2>Let's talk.</h2>
        <p>Open to freelance, contract and full-time work.</p>
        <a href="mailto:orjidominion32@gmail.com">orjidominion32@gmail.com</a>
        <a href="tel:+2347069280208">+234 7069280208</a>
        <a href="https://wa.me/2347069280208">WhatsApp ↗</a>
      </div>
      <FormItself />
    </section>
  );
}
