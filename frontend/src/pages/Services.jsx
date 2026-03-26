import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { services } from '../mock';
import * as LucideIcons from 'lucide-react';

const Services = () => {
  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon className="w-8 h-8" /> : null;
  };

  const serviceDetails = {
    1: {
      features: [
        'Responsive design for all devices',
        'SEO optimization included',
        'Performance optimization (90+ PageSpeed)',
        'Content management system',
        'Analytics integration',
      ],
      process: ['Discovery & Strategy', 'Design & Prototyping', 'Development', 'Testing & Launch', 'Ongoing Support'],
    },
    2: {
      features: [
        'iOS and Android development',
        'Native or cross-platform',
        'App Store optimization',
        'Push notifications',
        'In-app purchases integration',
      ],
      process: ['Concept Validation', 'UX/UI Design', 'Development & Testing', 'Beta Testing', 'Store Submission'],
    },
    3: {
      features: [
        'Custom bot functionality',
        'Payment integration',
        'CRM and API connections',
        'Automated workflows',
        'Analytics dashboard',
      ],
      process: ['Requirements Analysis', 'Bot Architecture', 'Development', 'Testing', 'Deployment & Monitoring'],
    },
    4: {
      features: [
        'Technical SEO audit',
        'Keyword research & strategy',
        'On-page optimization',
        'Content recommendations',
        'Monthly performance reports',
      ],
      process: ['Site Audit', 'Strategy Development', 'Implementation', 'Content Optimization', 'Ongoing Monitoring'],
    },
    5: {
      features: [
        'Campaign strategy & setup',
        'A/B testing',
        'Conversion tracking',
        'Budget optimization',
        'Detailed ROI reporting',
      ],
      process: ['Audience Research', 'Campaign Setup', 'Ad Creation', 'Launch & Monitoring', 'Optimization'],
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            Services That
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {' '}Drive Results
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            End-to-end solutions focused on delivering measurable outcomes for your business
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-16">
          {services.map((service, index) => (
            <Card
              key={service.id}
              className={`bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border-white/10 overflow-hidden hover:border-blue-500/30 transition-all duration-500 ${
                index % 2 === 0 ? 'lg:mr-12' : 'lg:ml-12'
              }`}
            >
              <CardContent className="p-0">
                <div className="grid lg:grid-cols-2 gap-0">
                  {/* Content */}
                  <div className={`p-10 lg:p-12 ${index % 2 === 0 ? 'order-1' : 'order-2'}`}>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                        {getIcon(service.icon)}
                      </div>
                      <h2 className="text-3xl font-bold text-white">{service.title}</h2>
                    </div>

                    <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 mb-8">
                      <div className="text-blue-400 font-semibold mb-1">Proven Results</div>
                      <div className="text-white text-lg">{service.results}</div>
                    </div>

                    <div className="mb-8">
                      <h3 className="text-xl font-semibold text-white mb-4">What's Included:</h3>
                      <ul className="space-y-3">
                        {serviceDetails[service.id]?.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start space-x-3">
                            <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-300">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 w-full sm:w-auto">
                        Get Started
                      </Button>
                    </a>
                  </div>

                  {/* Process */}
                  <div className={`bg-white/5 p-10 lg:p-12 ${index % 2 === 0 ? 'order-2' : 'order-1'}`}>
                    <h3 className="text-2xl font-bold text-white mb-8">Our Process</h3>
                    <div className="space-y-6">
                      {serviceDetails[service.id]?.process.map((step, idx) => (
                        <div key={idx} className="flex items-start space-x-4">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-white">
                            {idx + 1}
                          </div>
                          <div>
                            <div className="text-white font-semibold text-lg mb-1">{step}</div>
                            <div className="h-1 w-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center bg-gradient-to-br from-blue-600/10 to-purple-600/10 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's have a conversation about your goals and find the perfect solution
          </p>
          <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
            <Button className="bg-white text-black hover:bg-gray-100 px-10 py-6 text-lg rounded-xl font-semibold transition-all duration-300 shadow-2xl hover:scale-105">
              Schedule a Free Consultation
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
