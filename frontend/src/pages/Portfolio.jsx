import React, { useState, useEffect } from 'react';
import { ExternalLink, Filter } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Portfolio = () => {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [portfolioProjects, setPortfolioProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    { key: 'All', label: t('portfolio.all') },
    { key: 'Web Development', label: t('portfolio.web_development') },
    { key: 'App Development', label: t('portfolio.app_development') },
    { key: 'Telegram Bot', label: t('portfolio.telegram_bot') }
  ];

  useEffect(() => {
    fetchPortfolio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  const fetchPortfolio = async () => {
    try {
      setLoading(true);
      const params = selectedCategory !== 'All' ? { category: selectedCategory } : {};
      const response = await axios.get(`${API}/portfolio`, { params });
      setPortfolioProjects(response.data);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = portfolioProjects;

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            {t('portfolio.title')}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {t('portfolio.title_highlight')}
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {t('portfolio.subtitle')}
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center justify-center mb-12 flex-wrap gap-3">
          <div className="flex items-center space-x-2 text-gray-400 mr-4">
            <Filter className="w-5 h-5" />
            <span className="font-medium">{t('portfolio.filter')}</span>
          </div>
          {categories.map((category) => (
            <Button
              key={category.key}
              onClick={() => setSelectedCategory(category.key)}
              className={`rounded-lg px-6 py-2 font-medium transition-all duration-300 ${
                selectedCategory === category.key
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <div className="col-span-full text-center text-gray-400 py-12">
              {t('portfolio.loading')}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="col-span-full text-center text-gray-400 py-12">
              {t('portfolio.no_projects')}
            </div>
          ) : (
            filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border-white/10 overflow-hidden hover:scale-105 hover:border-blue-500/30 transition-all duration-500 group"
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-blue-600/90 text-white border-none px-3 py-1">
                    {project.category}
                  </Badge>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <ExternalLink className="w-8 h-8 text-white" />
                </div>
              </div>

              {/* Project Content */}
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 leading-relaxed text-sm">
                  {project.description}
                </p>

                {/* Outcome */}
                <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 mb-4">
                  <div className="text-green-400 font-semibold text-sm">
                    ✓ {project.outcome}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-white/5 text-gray-400 px-3 py-1 rounded-full border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
            ))
          )}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center bg-gradient-to-br from-blue-600/10 to-purple-600/10 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            {t('portfolio.bottom_cta_title')}
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            {t('portfolio.bottom_cta_subtitle')}
          </p>
          <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
            <Button className="bg-white text-black hover:bg-gray-100 px-10 py-6 text-lg rounded-xl font-semibold transition-all duration-300 shadow-2xl hover:scale-105">
              {t('portfolio.bottom_cta_button')}
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
