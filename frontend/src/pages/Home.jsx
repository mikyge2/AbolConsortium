import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowRight, CheckCircle, TrendingUp, Users, Target, Award, Heart, Zap, Sparkles, Rocket } from 'lucide-react';

const Home = () => {
  const [counters, setCounters] = useState({ businesses: 0, experience: 0, industries: 0, satisfaction: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            animateCounters();
          }
        });
      },
      { threshold: 0.3 }
    );

    const statsSection = document.getElementById('stats-section');
    if (statsSection) {
      observer.observe(statsSection);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    const targets = { businesses: 500, experience: 20, industries: 50, satisfaction: 95 };
    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = duration / steps;

    Object.keys(targets).forEach((key) => {
      let current = 0;
      const target = targets[key];
      const step = target / steps;

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        setCounters((prev) => ({ ...prev, [key]: Math.floor(current) }));
      }, increment);
    });
  };
  const principles = [
    {
      icon: <Zap className="h-8 w-8 text-secondary" />,
      title: "Practical Solutions",
      description: "Real-world strategies that deliver measurable results for your business.",
      delay: "0.1s"
    },
    {
      icon: <Award className="h-8 w-8 text-secondary" />,
      title: "Proven Expertise",
      description: "Over 20 years of experience in transforming Ethiopian businesses.",
      delay: "0.2s"
    },
    {
      icon: <Rocket className="h-8 w-8 text-secondary" />,
      title: "Commitment to Growth",
      description: "Dedicated to your long-term success and sustainable business growth.",
      delay: "0.3s"
    }
  ];

  const whyChooseUs = [
    {
      title: "Results-Driven Approach",
      description: "We focus on delivering tangible outcomes that impact your bottom line.",
      icon: <Target className="h-6 w-6 text-primary" />,
      delay: "0.1s"
    },
    {
      title: "Proven Expertise",
      description: "Decades of experience in Ethiopian business landscape and manufacturing sector.",
      icon: <Award className="h-6 w-6 text-primary" />,
      delay: "0.2s"
    },
    {
      title: "Holistic Solutions",
      description: "Comprehensive approach addressing all aspects of your business challenges.",
      icon: <Users className="h-6 w-6 text-primary" />,
      delay: "0.3s"
    }
  ];

  const serviceHighlights = [
    "Business Strategy & Operations Management",
    "Financial & Cost Management",
    "Executive Training & Leadership Development",
    "Brand Building & Market Expansion",
    "Business Advisory & Investment Support"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 lg:py-32 particle-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20"></div>
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1544717297-fa95b6ee9643?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjb25zdWx0aW5nfGVufDB8fHxibHVlfDE3NTY4MTEyNzV8MA&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center fade-in">
            <div className="inline-flex items-center gap-2 bg-glass-border rounded-full px-6 py-2 mb-6 glass-card">
              <Sparkles className="h-4 w-4 text-secondary" />
              <span className="text-sm font-medium">Ethiopia's Leading Business Consultancy</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold mb-6 text-glow">
              Welcome to <span className="text-secondary">ABOL</span> Consortium
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-gray-200 font-medium">
              Healing Businesses, Saving Families
            </p>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto font-medium text-secondary">
              We Diagnose, Treat and Heal Ailing Businesses
            </p>
            <p className="text-lg mb-12 max-w-4xl mx-auto text-gray-300 leading-relaxed">
              Ethiopia's leading consultancy for solving operational challenges and driving profitability, 
              particularly in the manufacturing sector. We transform struggling businesses into thriving enterprises.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                asChild 
                size="lg"
                className="btn-secondary text-lg px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl scale-on-hover"
              >
                <Link to="/contact" className="inline-flex items-center gap-2">
                  <Rocket className="h-5 w-5" />
                  Transform Your Business Today!
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button 
                asChild 
                variant="outline" 
                size="lg" 
                className="btn-glass text-lg px-8 py-4 rounded-full font-semibold"
              >
                <Link to="/services" className="inline-flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Explore Our Services
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-mesh opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="slide-in-left">
              <div className="relative">
                <div 
                  className="w-full h-96 rounded-2xl shadow-2xl overflow-hidden"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1580982330720-bd5e0fed108b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlY2hub2xvZ3l8ZW58MHx8fGJsdWV8MTc1NjgxMTI2OHww&ixlib=rb-4.1.0&q=85')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/60 via-transparent to-secondary/20"></div>
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary rounded-full flex items-center justify-center shadow-lg float-animation">
                  <Zap className="h-16 w-16 text-primary" />
                </div>
              </div>
            </div>
            <div className="slide-in-right">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 text-glow">Our Story</h2>
              <div className="space-y-6 text-gray-700 leading-relaxed">
                <p className="text-lg">
                  Founded by <strong className="text-primary">Engineer Getu Kebede</strong>, ABOL Consortium was born from a simple yet powerful belief: 
                  every struggling business has the potential to thrive, and every thriving business supports families and communities.
                </p>
                <p>
                  The name <strong className="text-secondary">"ABOL"</strong> carries deep meaning in Ethiopian culture - it represents the first round of coffee, 
                  symbolizing new beginnings, fresh starts, and the energy needed to tackle challenges head-on.
                </p>
                <p>
                  Our philosophy centers on <strong className="text-primary">"saving families through business healing."</strong> We understand that behind 
                  every business challenge are real people - employees, owners, and their families who depend on the business's success.
                </p>
                <p className="font-medium text-primary bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
                  When we heal a business, we don't just improve numbers - we secure livelihoods, preserve dreams, and strengthen communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-20 futuristic-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="card-glow text-center slide-in-left">
              <CardHeader>
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg pulse-glow">
                  <Heart className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-2xl text-primary mb-4">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  To provide tailored solutions that optimize operations, enhance profitability, and ensure long-term business success. 
                  We are committed to healing businesses and strengthening the families that depend on them.
                </p>
              </CardContent>
            </Card>
            
            <Card className="card-glow text-center slide-in-right">
              <CardHeader>
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center shadow-lg pulse-glow">
                  <Sparkles className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="text-2xl text-primary mb-4">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  To be the beacon of hope for businesses, investments, and startups across Ethiopia and beyond. 
                  We envision a thriving business ecosystem where every enterprise succeeds.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-20 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-glow">Our Core Principles</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The foundation of everything we do is built on these unwavering principles that guide our approach to business transformation.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {principles.map((principle, index) => (
              <Card 
                key={index} 
                className="card-glow text-center perspective-card stagger-item"
                style={{ animationDelay: principle.delay }}
              >
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full flex items-center justify-center pulse-glow">
                      {principle.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl text-primary">{principle.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {principle.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-mesh opacity-20"></div>
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1542983396-d903783bb96b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxidXNpbmVzcyUyMHRlY2hub2xvZ3l8ZW58MHx8fGJsdWV8MTc1NjgxMTI2OHww&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-glow">What We Do</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive business solutions designed to address every aspect of your operational challenges.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceHighlights.map((service, index) => (
              <div 
                key={index} 
                className="flex items-center space-x-3 p-4 rounded-lg glass-card hover:bg-primary/5 transition-all duration-300 scale-on-hover stagger-item border-glow"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <span className="text-gray-700 font-medium">{service}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-12 fade-in">
            <Button asChild size="lg" className="btn-primary scale-on-hover">
              <Link to="/services" className="inline-flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Explore All Services
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 futuristic-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-glow">Why Choose ABOL Consortium?</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We bring unique value through our deep understanding of Ethiopian business culture combined with international best practices.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card 
                key={index} 
                className="card-glow perspective-card stagger-item"
                style={{ animationDelay: item.delay }}
              >
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                      {item.icon}
                    </div>
                    <CardTitle className="text-lg text-primary">{item.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="stats-section" className="py-20 bg-white relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1606588984221-7ab3e2bb038a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjBjb25zdWx0aW5nfGVufDB8fHxibHVlfDE3NTY4MTEyNzV8MA&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-glow">Our Impact in Numbers</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Real results that demonstrate our commitment to transforming Ethiopian businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: counters.businesses, suffix: "+", label: "Businesses Transformed", icon: <TrendingUp className="h-8 w-8" /> },
              { number: counters.experience, suffix: "+", label: "Years of Experience", icon: <Award className="h-8 w-8" /> },
              { number: counters.industries, suffix: "+", label: "Industries Served", icon: <Target className="h-8 w-8" /> },
              { number: counters.satisfaction, suffix: "%", label: "Client Satisfaction Rate", icon: <Heart className="h-8 w-8" /> }
            ].map((stat, index) => (
              <Card key={index} className="counter-container text-center card-glow stagger-item">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white">
                    {stat.icon}
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2 counter-number">
                    {stat.number}{stat.suffix}
                  </div>
                  <p className="text-gray-600 font-medium">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 hero-gradient text-white particle-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1700575083904-d5e3279a8cb8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjBjb25zdWx0aW5nfGVufDB8fHxibHVlfDE3NTY4MTEyNzV8MA&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-glow">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              Join the hundreds of Ethiopian businesses that have achieved remarkable growth with our guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-secondary text-lg px-8 py-4 scale-on-hover">
                <Link to="/contact" className="inline-flex items-center gap-2">
                  <Rocket className="h-5 w-5" />
                  Start Your Transformation
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="btn-glass text-lg px-8 py-4">
                <Link to="/about" className="inline-flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Learn More About Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;