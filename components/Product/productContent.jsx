'use client'
import { useApiStore } from "@/store/useApiStore";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Loader from "../Loader";
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from "react-i18next";
import { FiSearch, FiX } from "react-icons/fi";
import Image from "next/image";
import BreadcrumbNav from "../BreadcrumbNav";

export default function ProductContent() {
  const [activeTab, setActiveTab] = useState("Все проекты");
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoadingProjects, setIsLoadingProjects] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const { t, i18n } = useTranslation();
  const { data: categories, loading, error, getData } = useApiStore();

  const currentLang = i18n.language || 'uz';

  useEffect(() => {
    getData('categories/');
    fetchProjects();
  }, []);

  useEffect(() => {
    if (activeTab !== "Все проекты") {
      const category = categories?.results?.find(cat => {
        const name = cat.translations?.[currentLang]?.name || cat.translations?.uz?.name;
        return name === activeTab;
      });
      setSelectedCategory(category?.id || null);
    } else {
      setSelectedCategory(null);
    }
  }, [activeTab, categories, currentLang]);

  useEffect(() => {
    filterProjects();
  }, [projects, searchQuery, selectedCategory]);

  const fetchProjects = async () => {
    setIsLoadingProjects(true);
    try {
      const response = await fetch('https://ber.firepole.ru/api/projects/');
      const data = await response.json();
      setProjects(data.results || []);
      setFilteredProjects(data.results || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setIsLoadingProjects(false);
    }
  };

  const filterProjects = () => {
    let filtered = [...projects];

    if (searchQuery) {
      filtered = filtered.filter(project => {
        const name = project.translations?.[currentLang]?.name ||
          project.translations?.uz?.name ||
          '';
        const description = project.translations?.[currentLang]?.short_description ||
          project.translations?.uz?.short_description ||
          '';

        return name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          description.toLowerCase().includes(searchQuery.toLowerCase());
      });
    }

    if (selectedCategory) {
      filtered = filtered.filter(project =>
        project.category?.id === selectedCategory
      );
    }

    setFilteredProjects(filtered);
  };

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory(null);
    setActiveTab("Все проекты");
    setSearchExpanded(false);
  };

  const toggleSearch = () => {
    if (searchExpanded && searchQuery) {
      setSearchQuery("");
    }
    setSearchExpanded(!searchExpanded);
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div className="text-center py-12 text-red-500">Error: {error}</div>;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <>
      <BreadcrumbNav
        items={[{ label: t('Welcome to React'), path: "/" }, { label: t('Projects') }]}
      />
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4 md:py-12">

          {/* Header Section with Search */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex md:items-center justify-between gap-6 mb-4 max-md:flex-col-reverse ">
              <h1 className="text-3xl md:text-6xl font-bold bg-gradient-to-r from-black via-zinc-800 to-neutral-600 bg-clip-text text-transparent tracking-tight">
                {t('our_projects')}
              </h1>

              {/* Search Icon/Bar */}
              <div className="relative flex items-center max-md:items-end">
                <AnimatePresence mode="wait">
                  {searchExpanded ? (
                    <motion.div
                      key="expanded"
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 400, opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="relative overflow-hidden"
                    >
                      <div className="relative group">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-zinc-200 to-stone-200 opacity-50 blur-xl"></div>
                        <div className="relative bg-gradient-to-r from-gray-50 via-zinc-50 to-stone-50 border-2 border-gray-900 overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/40 to-transparent -skew-x-12 group-hover:translate-x-full transition-transform duration-1000"></div>
                          <input
                            type="text"
                            placeholder={t('search_projects')}
                            value={searchQuery}
                            onChange={handleSearch}
                            autoFocus
                            className="w-full px-4 py-3 bg-transparent text-black placeholder-gray-500 focus:outline-none text-base relative z-10"
                          />
                          <button
                            onClick={toggleSearch}
                            className="absolute right-2 top-1/2 transform -translate-y-1/2 z-20 p-1.5 hover:bg-gray-200 transition-colors"
                          >
                            <FiX className="text-gray-700 hover:text-black w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="collapsed"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.9, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      onClick={toggleSearch}
                      className="relative group overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-zinc-200 to-stone-200 opacity-50 blur-xl"></div>
                      <div className=" relative bg-gradient-to-r from-gray-50 via-zinc-50 to-stone-50 border-2 border-gray-900 p-3 hover:border-black transition-all duration-300">
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/40 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                        <FiSearch className="text-gray-700 group-hover:text-black w-6 h-6 relative z-10 transition-colors max-md:w-4 max-md:h-4" />
                      </div>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>
            <p className="text-gray-600 text-lg max-md:text-base">
              {t('projects_description')}
            </p>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-12"
          >
            <div className="flex md:flex-wrap gap-3 pb-4 border-b-2 border-gray-900 
                  max-md:overflow-x-auto max-md:pb-3 max-md:gap-2">
              {/* All Projects Button */}
              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`
        text-nowrap px-6 py-3 font-medium cursor-pointer 
        transition-all duration-300 relative overflow-hidden group
        max-md:px-4 max-md:py-2 max-md:text-sm max-md:min-w-max
        ${activeTab === "Все проекты"
                    ? "bg-gradient-to-r from-black via-zinc-800 to-neutral-900 text-white"
                    : "bg-gradient-to-r from-gray-50 via-zinc-50 to-stone-50 text-gray-700 border-2 border-gray-900 hover:border-black hover:text-black"
                  }
      `}
                onClick={() => handleTabClick("Все проекты")}
              >
                <span className="relative z-10">{t('all_projects')}</span>
                {activeTab !== "Все проекты" && (
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/40 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                )}
              </motion.button>

              {/* Category Buttons */}
              {categories?.results?.map((category) => {
                const categoryName = category.translations?.[currentLang]?.name ||
                  category.translations?.uz?.name ||
                  `Category ${category.id}`;

                return (
                  <motion.button
                    key={category.id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`
            px-6 py-3 font-medium cursor-pointer 
            transition-all duration-300 relative overflow-hidden group
            max-md:px-4 max-md:py-2 max-md:text-sm max-md:min-w-max
            ${activeTab === categoryName
                        ? "bg-gradient-to-r from-black via-zinc-800 to-neutral-900 text-white"
                        : "bg-gradient-to-r from-gray-50 via-zinc-50 to-stone-50 text-gray-700 border-2 border-gray-900 hover:border-black hover:text-black"
                      }
          `}
                    onClick={() => handleTabClick(categoryName)}
                  >
                    <span className="relative z-10">{categoryName}</span>
                    {activeTab !== categoryName && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-200/40 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
                    )}
                  </motion.button>
                );
              })}
            </div>

          </motion.div>

          {/* Active Tab Title */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-10"
          >
            <h2 className="text-3xl font-bold text-black">
              {activeTab === "Все проекты"
                ? t('all_projects')
                : `${activeTab} ${t('category')}`}
              <span className="ml-3 text-gray-500 text-base font-normal">
                ({filteredProjects.length})
              </span>
            </h2>
          </motion.div>

          {/* Projects Grid */}
          {isLoadingProjects ? (
            <div className="flex justify-center py-20">
              <Loader />
            </div>
          ) : (
            <>
              {filteredProjects.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <div className="text-gray-300 text-6xl mb-4">📁</div>
                  <h3 className="text-2xl font-medium text-black mb-2">
                    {t('no_projects_found')}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {searchQuery || selectedCategory
                      ? t('try_different_filters')
                      : t('no_projects_available')}
                  </p>
                  {(searchQuery || selectedCategory) && (
                    <button
                      onClick={clearFilters}
                      className="px-6 py-3 bg-gradient-to-r from-black via-zinc-800 to-neutral-900 text-white font-medium hover:opacity-90 transition-opacity"
                    >
                      {t('clear_filters')}
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key={`${activeTab}-${searchQuery}`}
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="my-20 max-md:my-5 space-y-16 grid grid-cols-2 max-md:space-y-10 max-md:grid-cols-1"
                >
                  {filteredProjects.map((project, index) => {
                    const projectName = project.translations?.[currentLang]?.name ||
                      project.translations?.uz?.name ||
                      `Project ${project.id}`;
                    const shortDescription = project.translations?.[currentLang]?.short_description ||
                      project.translations?.uz?.short_description ||
                      '';
                    const mainImage = project?.images?.[0]?.image ||
                      '/placeholder-image.jpg';
                    const categoryName = project.category?.translations?.[currentLang]?.name ||
                      project.category?.translations?.uz?.name ||
                      '';

                    return (
                      <motion.div
                        key={project.id}
                        variants={cardVariants}
                        initial="hidden"
                        animate="visible"
                        custom={index}
                      >
                        <Link
                          href={`/project-detail/${project.id}`}
                          className="flex flex-col group"
                        >
                          {/* Image Container */}
                          <div className="relative overflow-hidden">
                            <Image
                              width={300}
                              height={300}
                              src={mainImage}
                              alt={projectName}
                              className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            {/* Category Badge */}
                            {categoryName && (
                              <div className="absolute top-6 left-6">
                                <span className="px-4 py-2 bg-black text-white text-sm font-medium tracking-wide">
                                  {categoryName}
                                </span>
                              </div>
                            )}

                            {/* View Details Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                              <span className="px-8 py-3 bg-black text-white font-medium tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                {t('view_details')}
                              </span>
                            </div>
                          </div>

                          {/* Content */}
                          <div className="px-6 pt-8 max-md:px-4 max-md:pt-4">
                            <h3 className="mb-2 font-semibold text-2xl max-md:text-lg text-black group-hover:text-gray-700 transition-colors duration-300">
                              {projectName}
                            </h3>
                            <p className="text-gray-600 text-base line-clamp-2 h-12">
                              {shortDescription}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}