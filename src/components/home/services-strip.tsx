import { services } from "@/lib/sample-data";

export function ServicesStrip() {
  return (
    <section aria-label="Our services" className="container-page section">
      <ul className="grid gap-10 text-center md:grid-cols-3 md:gap-8">
        {services.map((service) => (
          <li key={service.title} className="flex flex-col items-center gap-3">
            <h3 className="text-label">{service.title}</h3>
            <p className="max-w-xs text-sm text-muted">{service.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
