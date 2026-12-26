import { services } from "@/lib/content";

export function ServicesList() {
  return (
    <div>
      {services.map((service, index) => (
        <details key={service.title} open={index === 0}>
          <summary>{service.title}</summary>
          <p>{service.body}</p>
        </details>
      ))}
    </div>
  );
}
