import Image from "next/image";

export function ServicesSection() {
  const services = [
    {
      icon: (       
        <Image
          src="/images/Frame-1.svg"
          alt="Modern interior design"
          width={35}
          height={35}
          style={{ objectFit: "contain" }}
        />
      ),
      title: "Residential Design",
      description:
        "Complete home interior design from concept to completion, creating spaces that reflect your lifestyle.",
    },
    {
      icon: (        
         <Image
          src="/images/Frame-3.svg"
          alt="Modern interior design"
          width={35}
          height={35}
          style={{ objectFit: "contain" }}
        />
      ),
      title: "Commercial Spaces",
      description:
        "Professional office and retail interior design that enhances productivity and brand image.",
    },
    {
      icon: (       
         <Image
          src="/images/Frame-5.svg"
          alt="Modern interior design"
          width={35}
          height={35}
          style={{ objectFit: "contain" }}
        />
      ),
      title: "Space Planning",
      description:
        "Optimal space utilization and layout design to maximize functionality and flow.",
    },
    {
      icon: (        
         <Image
          src="/images/Frame-2.svg"
          alt="Modern interior design"
          width={35}
          height={35}
          style={{ objectFit: "contain" }}
        />
      ),
      title: "Color Consultation",
      description:
        "Expert advice on color schemes to create the perfect ambiance for your space.",
    },
    {
      icon: (       
         <Image
          src="/images/Frame-4.svg"
          alt="Modern interior design"
          width={35}
          height={35}
          style={{ objectFit: "contain" }}
        />
      ),
      title: "Furniture Selection",
      description:
        "Curated furniture choices that blend style and comfort to enhance your interiors.",
    },
    {
      icon: (        
         <Image        
          src="/images/Frame-6.svg"
          alt="Modern interior design"
          width={35}
          height={35}
          style={{ objectFit: "contain" }}
        />
      ),
      title: "Lighting Design",
      description:
        "Innovative lighting solutions to enhance mood and functionality in every room.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer comprehensive interior design services to transform your
            space into something extraordinary
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className=" p-8 rounded-2xl bg-white hover:shadow-lg transition-shadow"
            >
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center  mb-6 shadow-sm">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
