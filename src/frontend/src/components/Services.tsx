import { Clock } from "lucide-react";
import { useGetServices } from "../hooks/useQueries";

export default function Services() {
  const { data: services = [] } = useGetServices();

  return (
    <section id="services" className="bg-sand py-16 md:py-24">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-serif text-4xl font-medium tracking-tight">
            Services & prices
          </h2>
          <p className="mt-4 text-lg text-cocoa">
            Every visit starts with a quick consultation, so you always know
            what you're getting and what it costs.
          </p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li
              key={service.id.toString()}
              className="flex flex-col rounded-2xl bg-cream p-6 shadow-sm"
            >
              <h3 className="font-serif text-xl font-medium">{service.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-cocoa">
                {service.description}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-espresso/10 pt-4">
                <span className="flex items-center gap-1.5 text-sm text-cocoa">
                  <Clock className="h-4 w-4 text-clay" />
                  {service.duration}
                </span>
                <span className="font-serif text-lg font-semibold text-clay-dark">
                  {service.price}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
