"use client";

import Image from "next/image";
import img1 from "@/public/img1.png";
import img2 from "@/public/img2.png";
import img3 from "@/public/img3.png";
import img4 from "@/public/img4.png";
import img5 from "@/public/img5.png";
import img6 from "@/public/img6.png";
import img10 from "@/public/img10.png";
import img8 from "@/public/img8.png";
import img9 from "@/public/img9.png";
import { ArrowRight } from "lucide-react";

export function FeaturedProjects() {
  const projects = [
    {
      id: 1,
      image: img1,
      title: "Modern Living Room",
      category: "Residential",
    },
    {
      id: 2,
      image: img2,
      title: "Scandinavian Apartment",
      category: "Residential",
    },
    {
      id: 3,
      image: img3,
      title: "Minimalist Living Room",
      category: "Residential",
    },
    {
      id: 4,
      image: img4,
      title: "Modern Art Gallery",
      category: "Cultural / Exhibition",
    },
    { id: 5, image: img5, title: "Contemporary Bathroom", category: "Residential" },
    { id: 6, image: img6, title: "Coastal Retreat", category: "Residential" },
    { id: 7, image: img10, title: "Rustic Living Space", category: "Residential" },
    { id: 8, image: img8, title: "Elegant Dining Room", category: "Commercial" },
    { id: 9, image: img9, title: "Collaborative Workspace", category: "Commercial" },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our portfolio of exceptional interior design projects that
            showcase our creativity and attention to detail
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={
                    typeof project.image === "string"
                      ? project.image
                      : project.image.src
                  }
                  alt={`Interior design project ${project.id}`}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  width={400}
                  height={320}
                />
                {/* Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  {/* Title and Category */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center z-10">
                    <h3 className="text-white text-2xl font-bold mb-2 drop-shadow-lg">
                      {project.title}
                    </h3>
                    <p className="text-orange-500 text-lg font-semibold mb-6 drop-shadow-lg">
                      {project.category}
                    </p>
                  </div>
                  {/* Blurred Circle with Arrow */}
                    <div className="absolute left-1/2 top-2/3 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <div className="w-16 h-16 rounded-full bg-white/40 backdrop-blur-md flex items-center justify-center">
                      <ArrowRight className="w-6 h-6 text-white" />
                    </div>
                    </div>
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-transparent group-hover:bg-black/70 transition-all duration-300 pointer-events-none" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
