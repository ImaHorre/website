// content/about.ts
export type Person = {
    name: string;
    role: string;
    qualifications?: string;
    bio: string;
    imageSrc: string; // /images/...
    imageAlt: string;
    linkedin?: string;
    email?: string;
  };
  
  export const aboutContent = {
    hero: {
      eyebrow: "About Peak Emulsions",
      title: "Building next-generation emulsions for real-world performance.",
      intro:
        "We are a small team with expertise in large-area imprinting and microfluidics. Our focus is on bringing advanced droplet generation to large-scale applications.",
      heroImage: {
        src: "/images/team/team.jpg",
        alt: "The Peak Emulsions team",
        
      },
    },
    

    // 4 person team (making a grid of 4)
    team: [
    {
      name: "Nastasia Okulova",
      role: "CEO • Co-founder",
      qualifications: "PhD Nanotechnology",
      bio: "Leads commercialization, partnerships, and product strategy.",
      imageSrc: "/images/team/Nastasia .jpg",
      imageAlt: "Portrait of Co-founder 1",
      linkedin: "#",
      email: "nao@peakemulsions.com",
    },
    {
      name: "Conor O'Sullivan",
      role: "CTO • Co-founder",
      qualifications: "MSc Chemical Enginnering",
      bio: "Owns the technical roadmap, validation plan, and R&D execution.",
      imageSrc: "/images/team/conor.jpg",
      imageAlt: "Portrait of Co-founder 2",
      linkedin: "https://www.linkedin.com/in/conor-o-sullivan-462345b0",
      email: "co@peakemulsions.com",
    },
    {
      name: "Simon Craig",
      role: "Student Engineer",
      qualifications: "Analytics • Stability testing",
      bio: "Scale-up and Automation",
      // placeholder reuse
      imageSrc: "/images/team/Nastasia .jpg",
      imageAlt: "Portrait of Team member 3",
      linkedin: "#",
    },
    {
      name: "Mikkel CHANGE",
      role: "Student Engineer",
      qualifications: "Ops • Funding • Customer discovery",
      bio: "Cleanroom operations",
      // placeholder reuse
      imageSrc: "/images/team/Nastasia .jpg",
      imageAlt: "Portrait of Team member 4",
      linkedin: "#",
    },
  ] as Person[],

  // Advisory board (adjust count anytime)
  advisory: [
    {
      name: "Advisor 1",
      role: "Advisor • Industry",
      qualifications: "Go-to-market • Scale",
      bio: "Supports market validation and commercial strategy.",
      imageSrc: "/images/team/founder-1.jpg",
      imageAlt: "Portrait of Advisor 1",
      linkedin: "#",
    },
    {
      name: "Advisor 2",
      role: "Advisor • Science",
      qualifications: "Emulsions • Colloids",
      bio: "Supports technical diligence and research direction.",
      imageSrc: "/images/team/founder-2.jpg",
      imageAlt: "Portrait of Advisor 2",
      linkedin: "#",
    },
  ] as Person[],

  // Board of directors (adjust count anytime)
  directors: [
    {
      name: "Director 1",
      role: "Board Chair",
      qualifications: "Governance • Growth",
      bio: "Guides governance, fundraising, and long-term strategy.",
      imageSrc: "/images/team/founder-1.jpg",
      imageAlt: "Portrait of Director 1",
      linkedin: "#",
    },
  ] as Person[],
};
  