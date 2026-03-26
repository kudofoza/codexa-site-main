import React, { useState } from 'react';
import { Send, Mail, MessageSquare, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(`${API}/contact`, formData);
      toast.success(t('contact.success_title'), {
        description: t('contact.success_description'),
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error(t('contact.error_title'), {
        description: t('contact.error_description'),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: MessageSquare,
      titleKey: 'contact.telegram_title',
      descKey: 'contact.telegram_desc',
      value: '@kudofoza',
      link: 'https://t.me/kudofoza',
      primary: true,
    },
    {
      icon: Mail,
      titleKey: 'contact.email_title',
      descKey: 'contact.email_desc',
      value: 'ponikarchukdaria@gmail.com',
      link: 'mailto:ponikarchukdaria@gmail.com',
      primary: false,
    },
    {
      icon: Clock,
      titleKey: 'contact.response_time_title',
      descKey: 'contact.response_time_desc',
      valueKey: 'contact.response_time_value',
      link: null,
      primary: false,
    },
  ];

  const faqItems = [
    {
      questionKey: 'contact.faq_q1',
      answerKey: 'contact.faq_a1',
    },
    {
      questionKey: 'contact.faq_q2',
      answerKey: 'contact.faq_a2',
    },
    {
      questionKey: 'contact.faq_q3',
      answerKey: 'contact.faq_a3',
    },
    {
      questionKey: 'contact.faq_q4',
      answerKey: 'contact.faq_a4',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6">
            {t('contact.title')}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {t('contact.title_highlight')}
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <Card className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border-white/10">
            <CardContent className="p-8 lg:p-10">
              <h2 className="text-3xl font-bold text-white mb-6">{t('contact.form_title')}</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    {t('contact.name_label')}
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t('contact.name_placeholder')}
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500 h-12"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    {t('contact.email_label')}
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t('contact.email_placeholder')}
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500 h-12"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    {t('contact.subject_label')}
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={t('contact.subject_placeholder')}
                    required
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500 h-12"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">
                    {t('contact.message_label')}
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t('contact.message_placeholder')}
                    required
                    rows={6}
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-blue-500 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 rounded-xl font-semibold transition-all duration-300 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <span>{t('contact.submitting')}</span>
                  ) : (
                    <>
                      <span>{t('contact.submit_button')}</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Methods */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white mb-6">{t('contact.methods_title')}</h2>

            {contactMethods.map((method, idx) => (
              <Card
                key={idx}
                className={`bg-gradient-to-br backdrop-blur-sm border transition-all duration-300 ${
                  method.primary
                    ? 'from-blue-600/10 to-purple-600/10 border-blue-500/30 hover:border-blue-500/50'
                    : 'from-white/5 to-white/0 border-white/10 hover:border-white/20'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                        method.primary
                          ? 'bg-gradient-to-br from-blue-500 to-purple-600'
                          : 'bg-white/10'
                      }`}
                    >
                      <method.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">
                        {t(method.titleKey)}
                      </h3>
                      <p className="text-gray-400 text-sm mb-2">{t(method.descKey)}</p>
                      {method.link ? (
                        <a
                          href={method.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-300"
                        >
                          {method.value}
                        </a>
                      ) : (
                        <p className="text-white font-medium">
                          {method.valueKey ? t(method.valueKey) : method.value}
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Quick CTA */}
            <Card className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 backdrop-blur-sm border-white/10">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-4">
                  {t('contact.quick_cta_title')}
                </h3>
                <p className="text-gray-300 mb-6">{t('contact.quick_cta_subtitle')}</p>
                <a href="https://t.me/kudofoza" target="_blank" rel="noopener noreferrer">
                  <Button className="w-full bg-white text-black hover:bg-gray-100 py-6 rounded-xl font-semibold transition-all duration-300 shadow-2xl hover:scale-105">
                    {t('contact.quick_cta_button')}
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-3xl p-12">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            {t('contact.faq_title')}
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {faqItems.map((faq, idx) => (
              <div key={idx}>
                <h3 className="text-white font-semibold mb-2">{t(faq.questionKey)}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{t(faq.answerKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
