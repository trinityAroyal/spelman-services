import { useState } from 'react' //given
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceCard from './components/ServiceCard';
import ProviderCard from './components/ProviderCard';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './App.css' //given

function App() {
  //mock data for spelman student services
  const services = [
    {
      id: 1,
      title: "Tutoring",
      description: "I provide academic support for courses in the computer science department.",
      icon: "📚",
      category: "academic"
    },

    {
      id: 2,
      title: "Nail Tech",
      description: "I provide the following nail services: (1) Manicures, (2) Pedicures, (3) GelX, (4) Press-Ons, (5) Acrylics, (6) Designs",
      icon: "🎨",
      category: "beauty"
    },

    {
      id: 3,
      title: "Hair Styling",
      description: "I provide the following hair services: (1) Box Braids, (2) Quickweave, (3) Tribal Braids, (4) Sew-Ins, and (5) Wigs",
      icon: "💇‍♀️",
      category: "beauty"
    },

    {
      id: 4,
      title: "Hair Washing",
      description: "I provide the following hair services: (1) Basic Hair wash, (2) Wash + Blowout, and (3) Wash + Twist",
      icon: "💇‍♀️",
      category: "beauty"
    },

    {
      id: 5,
      title: "Graphic Design",
      description: "I provide the following services: (1) Logos, (2) posters, and (3) digital designs",
      icon: "🎨",
      category: "creative"
    },

    {
      id: 6,
      title: "Photography",
      description: "I provide the following services: (1) Headshots, (2) Homecoming Photos, (3) Graduation Shoots, (4) Creative Shoots, and (5) Videography",
      icon: "🎨",
      category: "creative"
    },

    {
      id: 7,
      title: "Food Plate",
      description: "I provide meals for students: (1) Cajun, (2) Mexican, (3) Soul Food, and (4) Seafood Boil",
      icon: "🎨",
      category: "food"
    }
  ];

  // mock data for student service providers -- names of peers
  const providers = [
    {
      id: 1,
      name: "Morgan Jackson",
      service: "CS Tutoring",
      rating: 4.8,
      price: "$20/hr",
      image: "👩‍🎓",
      bio: "Senior CompSci major with 3 years tutoring experience in the subject."
    },

    {
      id: 2,
      name: "Taliyah Rice",
      service: "Nail Care",
      rating: 4.72,
      price: "$30-$100+",
      //image: "👩‍🎓",
      bio: "Aspiring nail tech with 6 years of experience. Please bring inspo pic. @talisnailzz"
    },

    {
      id: 3,
      name: "Skylar Fletcher",
      service: "Black Hair Styling",
      rating: 4.8,
      price: "$70-$250+",
      image: "💁‍♀️",
      bio: "Hi Lovies! :) I specialize in braiding, weaves, and wigs. Please come with an inspo pic. Hair is provided, just let me know the color. Deposit is $20. Check my work @skydoeshair"
    },

    {
      id: 4,
      name: "Trinity Royal",
      service: "Hair Washing",
      rating: 4.9,
      price: "$15-$100",
      image: "👩‍🎓",
      bio: "I wash hair. No deposit or products needed. Cashapp or Zelle. <3"
    },

    {
      id: 5,
      name: "Shilah Watson",
      service: "Graphic Design",
      rating: 4.7,
      price: "$30-$100+",
      image: "👨‍🎨",
      bio: "Hi!! I am an digital artists. I know several programs and styles, just let me know what you want and I got ya! ;)"
    },

    {
      id: 6,
      name: "Celine Gordon",
      service: "Photography",
      rating: 4.9,
      price: "$55-$180+",
      image: "👩‍💻",
      bio: "I like to take photos of my beautiful sisters. <3 @clicksfromceline"
    },

    {
      id: 7,
      name: "Trinity Royal",
      service: "Cooking & Baking",
      rating: 4.9,
      price: "$15-$40",
      image: "👩‍🎓",
      bio: "My passion is cooking and I like to share. <3 @platesofT"
    }
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredServices = services.filter(service => 
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredProviders = providers.filter(provider =>
    provider.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
    provider.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">

      <Header 
        searchTerm={searchTerm} 
        onSearchChange={setSearchTerm}
      />
      
      <Hero />
      
      <main className="main-content">
        {/* Services Section */}

        <section className="services-section">

          <h2>Available Services</h2>

          <div className="services-grid">
            {filteredServices.map(service => (
              <ServiceCard 
                key={service.id}
                title={service.title}
                description={service.description}
                icon={service.icon}
                category={service.category}
              />
              ))
            }
          </div>
        </section>

        {/* Providers Section */}
        <section className="providers-section">

          <h2>Featured Service Providers</h2>
          <div className="providers-grid">
            {filteredProviders.map(provider => (
              <ProviderCard
                key={provider.id}
                name={provider.name}
                service={provider.service}
                rating={provider.rating}
                price={provider.price}
                image={provider.image}
                bio={provider.bio}
              />
              ))
            }
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section">
          <h2>Contact a Service Provider</h2>
          <ContactForm providers={providers} />
        </section>
      </main>

      <Footer />
    </div>
  );
}


export default App
