import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { mockServices } from '../mockData';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Target, 
  Briefcase, 
  ArrowRight, 
  CheckCircle,
  Sparkles,
  Zap,
  Rocket
} from 'lucide-react';

const Services = () => {
  const iconMap = {
    TrendingUp: <TrendingUp className="h-8 w-8 text-primary" />,
    DollarSign: <DollarSign className="h-8 w-8 text-primary" />,
    Users: <Users className="h-8 w-8 text-primary" />,
    Target: <Target className="h-8 w-8 text-primary" />,
    Briefcase: <Briefcase className="h-8 w-8 text-primary" />
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 particle-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1637665759389-41818b867562?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxvZmZpY2UlMjBlbnZpcm9ubWVudHxlbnwwfHx8Ymx1ZXwxNzU2ODExNjgyfDA&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="fade-in">
            <div className="inline-flex items-center gap-2 bg-glass-border rounded-full px-6 py-2 mb-6 glass-card">
              <Zap className="h-4 w-4 text-secondary" />
              <span className="text-sm font-medium">Professional Business Solutions</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-glow">
              Practical Solutions for Real <span className="text-secondary">Business Growth</span>
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-200">
              Transform your business challenges into competitive advantages with our comprehensive suite of consulting services.
            </p>
            <Badge variant="secondary" className="text-lg px-6 py-2 font-semibold bg-secondary/90 text-primary scale-on-hover">
              <Sparkles className="h-4 w-4 mr-2" />
              Trusted by 500+ Ethiopian Businesses
            </Badge>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-mesh opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12">
            {mockServices.map((service, index) => (
              <Card key={service.id} className="card-glow slide-up perspective-card">
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <div className="bg-gradient-to-br from-primary/20 to-secondary/20 p-3 rounded-lg pulse-glow">
                      {iconMap[service.icon]}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl text-primary mb-2 text-glow">
                        {service.title}
                      </CardTitle>
                      <CardDescription className="text-gray-600">
                        {service.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-secondary" />
                      Key Features:
                    </h4>
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3 stagger-item">
                        <div className="w-6 h-6 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="h-4 w-4 text-white" />
                        </div>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 futuristic-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-glow">Our Proven Process</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We follow a systematic approach to ensure maximum impact and sustainable results for your business.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Diagnose",
                description: "Comprehensive business health assessment to identify core issues and opportunities.",
                icon: <Target className="h-6 w-6" />
              },
              {
                step: "02", 
                title: "Analyze",
                description: "Deep dive into your operations, finances, and market position to understand root causes.",
                icon: <TrendingUp className="h-6 w-6" />
              },
              {
                step: "03",
                title: "Treat",
                description: "Implement targeted solutions and strategies tailored to your specific business needs.",
                icon: <Zap className="h-6 w-6" />
              },
              {
                step: "04",
                title: "Heal",
                description: "Monitor progress and ensure sustainable growth with ongoing support and optimization.",
                icon: <Rocket className="h-6 w-6" />
              }
            ].map((process, index) => (
              <Card key={index} className="text-center group card-glow stagger-item">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg">
                    {process.step}
                  </div>
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center text-primary">
                      {process.icon}
                    </div>
                    <h3 className="text-xl font-semibold text-primary">{process.title}</h3>
                  </div>
                  <p className="text-gray-600">{process.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Industries We Serve</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our expertise spans across various sectors of the Ethiopian economy, with specialized focus on manufacturing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              "Manufacturing", "Textile & Apparel", "Food Processing", "Construction",
              "Retail & Distribution", "Import/Export", "Agriculture", "Technology",
              "Healthcare", "Education", "Hospitality", "Transportation"
            ].map((industry, index) => (
              <div key={index} className="bg-gradient-to-br from-primary/5 to-secondary/10 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                <h3 className="font-semibold text-primary">{industry}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Preview */}
      <section className="py-20 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Real results from real businesses across Ethiopia.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                metric: "40%",
                description: "Average productivity increase in manufacturing clients",
                industry: "Manufacturing"
              },
              {
                metric: "60%",
                description: "Improvement in cash flow management for retail businesses",
                industry: "Retail"
              },
              {
                metric: "25%",
                description: "Cost reduction achieved through operational optimization",
                industry: "Various"
              }
            ].map((stat, index) => (
              <Card key={index} className="text-center card-hover">
                <CardHeader>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.metric}</div>
                  <Badge variant="outline" className="mx-auto">{stat.industry}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient text-white particle-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-glow">
              Need a Custom Solution?
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              Every business is unique. Let's discuss how we can tailor our expertise to address your specific challenges and goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-secondary text-lg px-8 py-4 scale-on-hover">
                <Link to="/contact" className="inline-flex items-center gap-2">
                  <Rocket className="h-5 w-5" />
                  Contact Us for a Consultation
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="btn-glass text-lg px-8 py-4">
                <Link to="/about" className="inline-flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Meet Our Expert Team
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;