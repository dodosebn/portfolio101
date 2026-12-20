const services = [
  [
    "Frontend development",
    "Responsive interfaces for desktop and mobile browsers.",
  ],
  ["Backend development", "Server logic, database design and queries."],
  ["Mobile development", "Applications for iOS and Android."],
  ["Agents and automation", "WhatsApp bots and automated workflows."],
  [
    "Website management",
    "Ongoing updates, maintenance and performance improvements.",
  ],
  [
    "Advertising and marketing",
    "Campaigns to bring visitors to your site and turn interest into sales.",
  ],
];
export default function ServiceMain() {
  return (
    <section className="blockline" id="services">
      <h2>Services</h2>
      <div className="services">
        {services.map(([name, desc]) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
