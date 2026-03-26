import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, Shield, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { services, portfolioProjects, stats } from '../mock';
import * as LucideIcons from 'lucide-react';

const Home = () => {
  const { t } = useTranslation();
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon className="w-6 h-6" /> : null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-8 fade-on-scroll">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-gray-300">{t('home.badge')}</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight fade-on-scroll">
            {t('home.hero_title')}
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              {t('home.hero_highlight')}
            </span>
          </h1>

          <p className="text-xl sm:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed fade-on-scroll">
            {t('home.hero_subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 fade-on-scroll">
            <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl font-semibold transition-all duration-300 shadow-2xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 flex items-center space-x-2">
                <span>{t('home.cta_primary')}</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
            </a>
            <Link to="/portfolio">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl font-semibold transition-all duration-300">
                {t('home.cta_secondary')}
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-24 fade-on-scroll">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{t(`home.stats.${stat.key}`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              {t('home.why_choose_title')}
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              {t('home.why_choose_subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                titleKey: 'home.fast_delivery_title',
                descKey: 'home.fast_delivery_desc',
              },
              {
                icon: Shield,
                titleKey: 'home.proven_results_title',
                descKey: 'home.proven_results_desc',
              },
              {
                icon: TrendingUp,
                titleKey: 'home.roi_focused_title',
                descKey: 'home.roi_focused_desc',
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 fade-on-scroll"
              >
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">{t(item.titleKey)}</h3>
                  <p className="text-gray-400 leading-relaxed">{t(item.descKey)}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gradient-to-b from-transparent to-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              {t('home.services_title')}
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              {t('home.services_subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 3).map((service) => (
              <Card
                key={service.id}
                className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border-white/10 hover:border-blue-500/50 transition-all duration-300 group fade-on-scroll"
              >
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors duration-300">
                    {getIcon(service.icon)}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-4 leading-relaxed">{service.description}</p>
                  <div className="text-blue-400 text-sm font-medium">{service.results}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 fade-on-scroll">
            <Link to="/services">
              <Button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-6 text-lg rounded-xl font-semibold transition-all duration-300">
                {t('home.services_cta')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-on-scroll">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              {t('home.portfolio_title')}
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              {t('home.portfolio_subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolioProjects.slice(0, 3).map((project) => (
              <Card
                key={project.id}
                className="bg-white/5 backdrop-blur-sm border-white/10 overflow-hidden hover:scale-105 transition-all duration-300 group fade-on-scroll"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                </div>
                <CardContent className="p-6">
                  <div className="text-blue-400 text-sm font-medium mb-2">{project.category}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                  <div className="text-green-400 text-sm font-medium">✓ {project.outcome}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12 fade-on-scroll">
            <Link to="/portfolio">
              <Button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-6 text-lg rounded-xl font-semibold transition-all duration-300">
                {t('home.portfolio_cta')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 fade-on-scroll">
            {t('home.final_cta_title')}
          </h2>
          <p className="text-xl text-gray-300 mb-12 fade-on-scroll">
            {t('home.final_cta_subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 fade-on-scroll">
            <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
              <Button className="bg-white text-black hover:bg-gray-100 px-8 py-6 text-lg rounded-xl font-semibold transition-all duration-300 shadow-2xl hover:scale-105">
                {t('home.final_cta_primary')}
              </Button>
            </a>
            <Link to="/solutions">
              <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-xl font-semibold transition-all duration-300">
                {t('home.final_cta_secondary')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
