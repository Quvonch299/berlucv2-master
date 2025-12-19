'use client'
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useApiStore } from "@/store/useApiStore";
import { useTranslation } from "react-i18next";
import Loader from "../Loader";
import Image from "next/image";

export default function Content() {
  const [projects, setProjects] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { i18n } = useTranslation();

  const currentLang = i18n.language || 'uz';

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://ber.firepole.ru/api/projects/');
      const data = await response.json();
      setProjects(data.results || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader />
      </div>
    );
  }

  return (
    <div className="my-20 space-y-18 grid grid-cols-2 max-md:my-26 max-md:space-y-10 max-md:grid-cols-1">
      {projects.map((project) => {
        const projectName = project.translations?.[currentLang]?.name ||
          project.translations?.uz?.name ||
          'Project';

        const shortDescription = project.translations?.[currentLang]?.short_description ||
          project.translations?.uz?.short_description ||
          '';

        const mainImage = project?.images?.[0]?.image ||
          '/placeholder-image.jpg';

        return (
          <Link
            href={`/project-detail/${project.id}`}
            key={project.id}
            className="flex flex-col"
          >
            <div className="relative group">
              <Image
                width={300}
                height={300}
                src={mainImage}
                alt={projectName}
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
            </div>
            <div className="px-6 pt-8 max-md:px-4 max-md:pt-4">
              <h3 className="mb-0 font-semibold text-2xl max-md:text-lg text-black line-clamp-1">
                {projectName}
              </h3>
              <p className="mt-0 line-clamp-2 text-gray-600 h-12">
                {shortDescription}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}