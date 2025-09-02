import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Badge } from '../components/ui/badge';
import { mockTeamMembers } from '../mockData';
import { Link } from 'react-router-dom';
import { 
  Award, 
  Target, 
  Heart, 
  Users2, 
  ArrowRight, 
  Star, 
  BookOpen, 
  TrendingUp,
  Shield,
  Lightbulb,
  HandHeart,
  Sparkles,
  Zap,
  Rocket
} from 'lucide-react';

const About = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const values = [
    {
      icon: <Award className="h-8 w-8 text-secondary" />,
      title: "Excellence",
      description: "We strive for excellence in every project, delivering solutions that exceed expectations and drive remarkable results.",
      delay: "0.1s"
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-secondary" />,
      title: "Innovation",
      description: "We embrace innovative approaches while respecting traditional business values, creating unique solutions for Ethiopian businesses.",
      delay: "0.2s"
    },
    {
      icon: <HandHeart className="h-8 w-8 text-secondary" />,
      title: "Commitment",
      description: "Our commitment goes beyond consulting - we're invested in your long-term success and the prosperity of Ethiopian businesses.",
      delay: "0.3s"
    }
  ];

  const whatSetsUsApart = [
    {
      title: "Results-Driven Approach",
      description: "We measure our success by your success. Every strategy is designed to deliver measurable, sustainable results.",
      icon: <TrendingUp className="h-6 w-6 text-primary" />,
      delay: "0.1s"
    },
    {
      title: "Proven Expertise",
      description: "Two decades of hands-on experience in Ethiopian business landscape, particularly in manufacturing and operations.",
      icon: <Shield className="h-6 w-6 text-primary" />,
      delay: "0.2s"
    },
    {
      title: "Holistic Approach",
      description: "We don't just solve isolated problems - we transform entire business ecosystems for comprehensive growth.",
      icon: <Target className="h-6 w-6 text-primary" />,
      delay: "0.3s"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 particle-bg relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30"></div>
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1573497701175-00c200fd57f0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwyfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwbWVldGluZ3xlbnwwfHx8Ymx1ZXwxNzU2ODExNjc3fDA&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="fade-in">
            <div className="inline-flex items-center gap-2 bg-glass-border rounded-full px-6 py-2 mb-6 glass-card">
              <Sparkles className="h-4 w-4 text-secondary" />
              <span className="text-sm font-medium">Meet Our Expert Team</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-glow">
              About <span className="text-secondary">ABOL</span> Consortium
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto text-gray-200">
              Ethiopia's beacon of hope for businesses, investments, and startups seeking transformation and sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-mesh opacity-20"></div>
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1637665662134-db459c1bbb46?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHwzfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwbWVldGluZ3xlbnwwfHx8Ymx1ZXwxNzU2ODExNjc3fDA&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <Card className="card-glow slide-in-left p-8">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center pulse-glow">
                  <Heart className="h-10 w-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-4 text-glow">Our Mission</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To provide tailored solutions that optimize operations, enhance profitability, and ensure long-term business success. 
                  We are committed to healing businesses and, in doing so, strengthening the families and communities that depend on them.
                </p>
              </div>
            </Card>
            
            <Card className="card-glow slide-in-right p-8">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-secondary to-accent rounded-full flex items-center justify-center pulse-glow">
                  <Star className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-4 text-glow">Our Vision</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To be the beacon of hope for businesses, investments, and startups across Ethiopia and beyond. 
                  We envision a thriving business ecosystem where every enterprise has the tools and guidance needed to succeed.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="py-20 futuristic-gradient relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-glow">What Sets Us Apart</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our unique combination of local expertise and international best practices makes us the preferred partner for business transformation.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {whatSetsUsApart.map((item, index) => (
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

      {/* Our Team */}
      <section className="py-20 bg-white relative">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1618544976420-1f213fcf2052?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzB8MHwxfHNlYXJjaHw0fHxjb3Jwb3JhdGUlMjB0ZWFtJTIwbWVldGluZ3xlbnwwfHx8Ymx1ZXwxNzU2ODExNjc3fDA&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-glow">Meet Our Expert Team</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our diverse team of experts brings decades of combined experience in transforming Ethiopian businesses across various sectors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {mockTeamMembers.map((member, index) => (
              <Dialog key={member.id}>
                <DialogTrigger asChild>
                  <Card className={`card-glow cursor-pointer group perspective-card stagger-item`}>
                    <CardHeader className="text-center">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden group-hover:scale-105 transition-transform shadow-lg">
                        <img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardTitle className="text-xl text-primary">{member.name}</CardTitle>
                      <CardDescription className="text-secondary font-semibold">
                        {member.position}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                      <div className="flex flex-wrap gap-2 justify-center mb-4">
                        {member.expertise.slice(0, 2).map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="outline" className="text-xs border-primary/30">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 mb-4">
                        {member.bio.substring(0, 100)}...
                      </p>
                      <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-white transition-colors scale-on-hover">
                        <Zap className="h-4 w-4 mr-2" />
                        View Profile
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                
                <DialogContent className="max-w-2xl glass-card">
                  <DialogHeader>
                    <div className="flex items-start space-x-6 mb-4">
                      <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0 shadow-lg">
                        <img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <DialogTitle className="text-2xl text-primary mb-2">{member.name}</DialogTitle>
                        <p className="text-secondary font-semibold text-lg mb-2">{member.position}</p>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <BookOpen className="h-4 w-4" />
                          <span className="text-sm">{member.education}</span>
                        </div>
                      </div>
                    </div>
                  </DialogHeader>
                  
                  <DialogDescription asChild>
                    <div className="space-y-6">
                      <p className="text-gray-700 leading-relaxed">{member.bio}</p>
                      
                      <div>
                        <h4 className="font-semibold text-primary mb-3">Areas of Expertise</h4>
                        <div className="flex flex-wrap gap-2">
                          {member.expertise.map((skill, skillIndex) => (
                            <Badge 
                              key={skillIndex} 
                              className="bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </DialogDescription>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 futuristic-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-glow">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              These core values guide every decision we make and every solution we provide.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card 
                key={index} 
                className="card-glow text-center perspective-card stagger-item"
                style={{ animationDelay: value.delay }}
              >
                <CardHeader>
                  <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-primary/20 rounded-full flex items-center justify-center pulse-glow">
                      {value.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl text-primary">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-20 bg-white relative">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1662098963427-fe6b7724d998?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwzfHxvZmZpY2UlMjBlbnZpcm9ubWVudHxlbnwwfHx8Ymx1ZXwxNzU2ODExNjgyfDA&ixlib=rb-4.1.0&q=85')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-glow">Our Impact</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Numbers that reflect our commitment to transforming Ethiopian businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Businesses Transformed", icon: <TrendingUp className="h-8 w-8" /> },
              { number: "20+", label: "Years of Experience", icon: <Award className="h-8 w-8" /> },
              { number: "50+", label: "Industries Served", icon: <Target className="h-8 w-8" /> },
              { number: "95%", label: "Client Satisfaction Rate", icon: <Heart className="h-8 w-8" /> }
            ].map((stat, index) => (
              <Card key={index} className="text-center card-glow stagger-item">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white shadow-lg">
                    {stat.icon}
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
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
            backgroundImage: `url('https://images.pexels.com/photos/7544433/pexels-photo-7544433.jpeg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-glow">
              Ready to Join Our Success Stories?
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              Let our experienced team help you transform your business challenges into competitive advantages.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-secondary text-lg px-8 py-4 scale-on-hover">
                <Link to="/contact" className="inline-flex items-center gap-2">
                  <Rocket className="h-5 w-5" />
                  Start Your Transformation Journey
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="btn-glass text-lg px-8 py-4">
                <Link to="/services" className="inline-flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Explore Our Services
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;