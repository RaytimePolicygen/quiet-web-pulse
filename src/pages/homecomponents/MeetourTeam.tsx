
import React from 'react';
import { Linkedin } from 'lucide-react';

const teamMembers = [
  {
    name: 'Chris J Eckert',
    role: 'CEO',
    image: '/ceo.png',
    social: {
      linkedin: 'https://www.linkedin.com/in/christopher-eckert-bb0a784/',
      twitter: '#',
      instagram: '#'
    },
    Description: "Nearly three decades of extensive automotive industry experience.",
    companies: [
      { name: 'Tesla', logo: '/tesla-logo.png' },
      { name: 'Toyota', logo: '/toyota-logo.png' },
      { name: 'NIO', logo: '/nio-logo.png' }
    ]
  },
  {
    name: 'Shalin James Anto',
    role: 'CTO',
    image: '/cto.png',
    social: {
      linkedin: 'https://www.linkedin.com/in/shalin-james-anto-84425b2a/',
      twitter: '#',
      instagram: '#'
    },
    Description:"15 Years of Automotive R&D expertise.",
    companies: [
      { name: 'Honda', logo: '/honda-logo.png' },
      { name: 'Byton', logo: '/byton-logo.png' },
      { name: 'Waymo', logo: '/waymo-logo.png' }
    ]
  },
  {
    name: 'Pradeep P S',
    role: 'CIO',
    image: '/cio.png',
    social: {
      linkedin: 'https://www.linkedin.com/in/pradeep-p-s/',
      twitter: '#',
      instagram: '#'
    },
    Description:"8 years of experience as a Founder of B2C startup. Accelerated by UN SDG accelerator",
    companies: [
      { name: 'Farmers Fresh Zone', logo: '/farmers-fresh-zone-logo.png' },
      { name: 'UN SDG Accelerator', logo: '/sdg-accelerator-logo.png' }
    ]
  },
  {
    name: 'Philip Reinckens',
    role: 'Advisor',
    image: '/lovable-uploads/88f92526-efa6-4fa8-b737-7e0b4ac79f14.png',
    social: {
      linkedin: 'https://www.linkedin.com/in/philipreinckens/',
      twitter: '#',
      instagram: '#'
    },
    Description: "Mobility industry veteran. Former CEO of Spin, now SVP at Gatik",
    companies: [
      { name: 'Spin', logo: '/spin-logo.png' },
      { name: 'Gatik', logo: '/gatik-logo.png' }
    ]
  }
];

const MeetourTeam: React.FC = () => {
  return (
    <div className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
              <div className="flex justify-center mb-8">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-blue-100 group-hover:ring-blue-200 transition-all duration-300">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">✓</span>
                  </div>
                </div>
              </div>
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {member.name}
                </h3>
                <div className="inline-block px-4 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                  {member.role}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.Description}
                </p>
                <a 
                  href={member.social.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-100 hover:bg-blue-600 text-blue-600 hover:text-white transition-all duration-300"
                  aria-label={`${member.name} LinkedIn profile`}
                >
                  <Linkedin size={20} />
                </a>
                {member.companies && (
                  <div className="mt-4">
                    <p className="text-xs text-gray-500 mb-2">Experience at:</p>
                    <div className="flex justify-center items-center gap-2 flex-wrap">
                      {member.companies.map((company, companyIndex) => (
                        <div key={companyIndex} className="w-8 h-8 flex items-center justify-center">
                          <img 
                            src={company.logo} 
                            alt={company.name}
                            className="max-w-full max-h-full object-contain opacity-70 hover:opacity-100 transition-opacity"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MeetourTeam;
