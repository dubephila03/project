import { useParams } from "react-router-dom";
import { useMemo } from "react";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import SubpageInfoCards from "@/components/SubpageInfoCards";
import ContentBlock from "@/components/ContentBlock";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import { Heart, UserCheck, MapPin, Home, Shield, GraduationCap, Briefcase, Star, Newspaper, Building } from "lucide-react";
import servicesHero from "@/assets/services-hero.jpg";
import caregiversHero from "@/assets/caregivers-hero.jpg";
import aboutCare from "@/assets/about-care.jpg";
import heroImage from "@/assets/hero-caregiver.jpg";
import servicesContent from "@/assets/services-content.jpg";
import caregiverWriting from "@/assets/caregiver-writing.jpg";

// Page data for all dropdown subpages
const pageData: Record<string, {
  title: string;
  subtitle: string;
  heroImage: string;
  cards: { icon: any; title: string; desc: string; href: string }[];
  contentTitle: string;
  contentText: string[];
  contentImage: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
}> = {
  // Services subpages
  "total-care-solutions": {
    title: "Total Care Solutions",
    subtitle: "Comprehensive care plans tailored to every need.",
    heroImage: servicesHero,
    cards: [
      { icon: Heart, title: "Customized Care Plans", desc: "Tailored to the unique needs of you or your loved ones.", href: "/services" },
      { icon: UserCheck, title: "Trustworthy Caregivers", desc: "Continually trained to offer high-quality service.", href: "/caregivers" },
      { icon: MapPin, title: "Find a Provider", desc: "Locate your nearest Homewatch CareGivers.", href: "/locations" },
    ],
    contentTitle: "A holistic approach to in-home care",
    contentText: [
      "Our Total Care Solutions™ program is designed to deliver the right level of in-home care at every moment, evolving alongside you or your loved one's changing needs.",
      "From virtual visits and companionship to specialized medical support, our comprehensive care continuum ensures your family has access to exactly the right services at the right time.",
    ],
    contentImage: servicesContent,
  },
  "active-care": {
    title: "Active Care",
    subtitle: "Stay connected through virtual visits and technology.",
    heroImage: servicesHero,
    cards: [
      { icon: Heart, title: "Customized Care Plans", desc: "Tailored to your needs.", href: "/services/total-care-solutions" },
      { icon: Shield, title: "Wellness Care", desc: "In-person companionship and assistance.", href: "/services/wellness-care" },
      { icon: UserCheck, title: "Personal Care", desc: "Assistance with daily activities.", href: "/services/personal-care" },
    ],
    contentTitle: "Virtual visits, reminders, and companionship",
    contentText: [
      "Active Care utilizes Homewatch Connect technology to provide virtual visits, appointment reminders, and companionship for those who want to stay connected.",
      "This innovative approach combines the warmth of human interaction with the convenience of technology, ensuring clients feel supported and engaged from the comfort of home.",
    ],
    contentImage: servicesContent,
  },
  "wellness-care": {
    title: "Wellness Care",
    subtitle: "In-person companionship and daily assistance.",
    heroImage: servicesHero,
    cards: [
      { icon: Heart, title: "Active Care", desc: "Virtual visits and technology.", href: "/services/active-care" },
      { icon: UserCheck, title: "Personal Care", desc: "Assistance with daily activities.", href: "/services/personal-care" },
      { icon: Shield, title: "Care on Demand", desc: "Occasional help when you need it.", href: "/services/care-on-demand" },
    ],
    contentTitle: "Comprehensive companionship and daily support",
    contentText: [
      "Wellness Care provides in-person companionship and assistance with chores, meals, medication reminders, and transportation.",
      "Our caregivers build genuine relationships with clients, providing not just physical support but emotional connection and engagement that enriches daily life.",
    ],
    contentImage: servicesContent,
  },
  "personal-care": {
    title: "Personal Care",
    subtitle: "Dignified assistance with daily personal needs.",
    heroImage: servicesHero,
    cards: [
      { icon: Heart, title: "Wellness Care", desc: "Companionship and daily assistance.", href: "/services/wellness-care" },
      { icon: Shield, title: "Transition Care", desc: "Recovery support after hospitalization.", href: "/services/transitional-care" },
      { icon: UserCheck, title: "Specialized Care", desc: "Advanced care for chronic conditions.", href: "/services/specialized-care" },
    ],
    contentTitle: "Regular assistance with personal daily activities",
    contentText: [
      "Personal Care provides regular assistance with dressing, mobility, and incontinence care in addition to companionship.",
      "Our compassionate caregivers are trained to provide this support with the utmost dignity and respect, ensuring clients feel comfortable and cared for.",
    ],
    contentImage: servicesContent,
  },
  "care-on-demand": {
    title: "Care on Demand",
    subtitle: "Flexible care when you need it most.",
    heroImage: servicesHero,
    cards: [
      { icon: Heart, title: "Personal Care", desc: "Daily personal assistance.", href: "/services/personal-care" },
      { icon: Shield, title: "Respite Care", desc: "Short-term care for your loved one.", href: "/services/respite-care" },
      { icon: UserCheck, title: "Wellness Care", desc: "Companionship and daily support.", href: "/services/wellness-care" },
    ],
    contentTitle: "Occasional help for emergencies or gaps",
    contentText: [
      "Care on Demand provides occasional help for emergencies or gaps in family visits, including services from personal care to companionship.",
      "Whether you need a few hours of support or emergency coverage, our caregivers are ready to step in and provide the care your family needs.",
    ],
    contentImage: servicesContent,
  },
  "specialized-care": {
    title: "Specialized Care",
    subtitle: "Advanced skills for complex care needs.",
    heroImage: servicesHero,
    cards: [
      { icon: Heart, title: "Dementia Care", desc: "Memory care specialists.", href: "/services/dementia-care" },
      { icon: Shield, title: "Chronic Conditions", desc: "Ongoing condition management.", href: "/services/chronic-conditions" },
      { icon: UserCheck, title: "Hospice Care", desc: "End-of-life support.", href: "/services/hospice-care" },
    ],
    contentTitle: "Expert care for chronic and complex conditions",
    contentText: [
      "Specialized Care provides support by caregivers with advanced skills for chronic conditions such as dementia, cardiac events, or hospice care.",
      "Our specialized caregivers receive additional training to ensure they can meet the unique challenges of complex care situations with confidence and compassion.",
    ],
    contentImage: servicesContent,
  },
  // Caregiver subpages
  "about": {
    title: "About Our Caregivers",
    subtitle: "Meet our trained and compassionate team.",
    heroImage: caregiversHero,
    cards: [
      { icon: GraduationCap, title: "Caregiver Training", desc: "Industry-leading training programs.", href: "/caregivers/training" },
      { icon: Briefcase, title: "Caregiver Jobs", desc: "Join our team and make a difference.", href: "/careers" },
      { icon: Shield, title: "Caregiver Support", desc: "How we stand behind our care team.", href: "/caregivers" },
    ],
    contentTitle: "Compassionate, qualified, and thoroughly vetted",
    contentText: [
      "Every Homewatch CareGivers professional undergoes rigorous background checks and comprehensive training before joining our team.",
      "We hand-select caregivers for each client to optimize service delivery and provide meaningful companionship. Our caregivers are more than employees—they become trusted members of your family.",
    ],
    contentImage: caregiverWriting,
  },
  "training": {
    title: "Caregiver Training",
    subtitle: "Industry-leading training and development programs.",
    heroImage: caregiversHero,
    cards: [
      { icon: UserCheck, title: "About Our Caregivers", desc: "Meet our compassionate team.", href: "/caregivers/about" },
      { icon: Shield, title: "Caregiver Support", desc: "How we support our team.", href: "/caregivers" },
      { icon: Briefcase, title: "Caregiver Jobs", desc: "See available positions.", href: "/careers" },
    ],
    contentTitle: "Continuous education through Homewatch CareGivers Academy",
    contentText: [
      "Our caregivers complete a minimum of 12 hours of annual training through the Homewatch CareGivers Academy, covering essential topics like dementia care, behavioral health, and developmental disabilities.",
      "The Academy platform provides evaluation components, robust reporting, and data analysis capabilities, ensuring every caregiver grows professionally and delivers exceptional care.",
    ],
    contentImage: caregiverWriting,
  },
  // About Home Care subpages
  "what-is-home-care": {
    title: "What is Home Care?",
    subtitle: "Learn about the benefits of in-home care.",
    heroImage: aboutCare,
    cards: [
      { icon: Heart, title: "Our Services", desc: "Comprehensive in-home care services.", href: "/services" },
      { icon: Home, title: "Home Care Advantage", desc: "Why home care strengthens quality of life.", href: "/about-home-care/home-care-advantage" },
      { icon: UserCheck, title: "Our Caregivers", desc: "Trained and compassionate professionals.", href: "/caregivers" },
    ],
    contentTitle: "Professional care in the comfort of home",
    contentText: [
      "Home care is professional assistance provided to individuals in their own homes, helping them maintain their independence and quality of life.",
      "Unlike facility-based care, home care allows your loved one to remain in familiar surroundings while receiving personalized attention from trained caregivers.",
    ],
    contentImage: aboutCare,
  },
  "home-care-advantage": {
    title: "Home Care Advantage",
    subtitle: "Why home care strengthens quality of life.",
    heroImage: aboutCare,
    cards: [
      { icon: Heart, title: "What is Home Care?", desc: "Learn the benefits of in-home care.", href: "/about-home-care/what-is-home-care" },
      { icon: Shield, title: "Paying for Home Care", desc: "Insurance and payment options.", href: "/about-home-care/paying-for-care" },
      { icon: UserCheck, title: "Homewatch Connect", desc: "Our innovative technology platform.", href: "/about-home-care/homewatch-connect" },
    ],
    contentTitle: "Home care provides a better quality of life",
    contentText: [
      "Studies consistently show that individuals who receive care at home experience better health outcomes and greater satisfaction than those in institutional settings.",
      "Home care preserves the dignity of independence while ensuring safety and providing the personalized attention that every individual deserves.",
    ],
    contentImage: aboutCare,
  },
  "paying-for-care": {
    title: "Paying for Home Care",
    subtitle: "Insurance, VA benefits, and private pay options.",
    heroImage: aboutCare,
    cards: [
      { icon: Heart, title: "What is Home Care?", desc: "Learn about in-home care.", href: "/about-home-care/what-is-home-care" },
      { icon: Home, title: "Home Care Advantage", desc: "Benefits of home care.", href: "/about-home-care/home-care-advantage" },
      { icon: MapPin, title: "Find a Provider", desc: "Locate your nearest location.", href: "/locations" },
    ],
    contentTitle: "Understanding your care payment options",
    contentText: [
      "There are several ways to pay for home care services, including private insurance, long-term care insurance, VA benefits, Medicaid, and private pay.",
      "Our local offices can help you understand your options and work with you to find a solution that fits your family's budget and needs.",
    ],
    contentImage: aboutCare,
  },
  "homewatch-connect": {
    title: "Homewatch Connect",
    subtitle: "Our innovative care technology platform.",
    heroImage: servicesHero,
    cards: [
      { icon: Heart, title: "Total Care Solutions", desc: "Our comprehensive care program.", href: "/services/total-care-solutions" },
      { icon: Shield, title: "Active Care", desc: "Virtual visits and technology.", href: "/services/active-care" },
      { icon: Home, title: "What is Home Care?", desc: "Learn about in-home care.", href: "/about-home-care/what-is-home-care" },
    ],
    contentTitle: "Technology that connects families and caregivers",
    contentText: [
      "Homewatch Connect combines compassionate in-person caregiver services with secure, modern home care technology to connect clients with their family and healthcare providers.",
      "This innovative platform helps meet today's remote caregiving needs, providing virtual visits, wellness monitoring, and seamless communication between all members of the care team.",
    ],
    contentImage: servicesHero,
  },
  // Company Info subpages
  "about-us": {
    title: "About Homewatch CareGivers",
    subtitle: "Our origin story and mission.",
    heroImage: heroImage,
    cards: [
      { icon: Star, title: "Why Choose Us?", desc: "Home care tailored to your exact needs.", href: "/company/why-choose-us" },
      { icon: Heart, title: "Client Reviews", desc: "Real feedback from real people.", href: "/company/reviews" },
      { icon: Newspaper, title: "Media Features", desc: "Local and national press coverage.", href: "/company/media" },
    ],
    contentTitle: "How our industry-leading agency came to be",
    contentText: [
      "In 1980, Paul Sauer, founder of Homewatch CareGivers®, discovered not only a need for in-home healthcare services for people to continue living safely and happily in their homes, but he also laid the foundation for how such care should be delivered.",
      "Today we call this person-directed care, which focuses on each individual and their unique needs as they receive compassionate care in their preferred surroundings.",
    ],
    contentImage: heroImage,
  },
  "why-choose-us": {
    title: "Why Choose Us?",
    subtitle: "Home care tailored to your exact needs.",
    heroImage: heroImage,
    cards: [
      { icon: Building, title: "About Us", desc: "Our origin story and mission.", href: "/company/about-us" },
      { icon: Star, title: "Reviews", desc: "Real feedback from families.", href: "/company/reviews" },
      { icon: MapPin, title: "Locations", desc: "Find a location near you.", href: "/locations" },
    ],
    contentTitle: "What sets Homewatch CareGivers apart",
    contentText: [
      "With over 45 years of experience, Homewatch CareGivers has established itself as a leader in person-directed home care. Our approach focuses on each individual's unique needs, not just their conditions.",
      "We conduct annual background checks, provide at least 12 hours of training annually, review care plans every 30 days, and conduct satisfaction surveys to continuously improve the care we provide.",
    ],
    contentImage: heroImage,
  },
  "reviews": {
    title: "Client & Caregiver Reviews",
    subtitle: "Sourced by Google, submitted by real people like you.",
    heroImage: heroImage,
    cards: [
      { icon: Building, title: "About Us", desc: "Our origin story.", href: "/company/about-us" },
      { icon: Star, title: "Why Choose Us?", desc: "What makes us different.", href: "/company/why-choose-us" },
      { icon: MapPin, title: "Locations", desc: "Find a location near you.", href: "/locations" },
    ],
    contentTitle: "Trusted by families across the country",
    contentText: [
      "With an average rating of 4.8 out of 5 stars across all locations, Homewatch CareGivers consistently delivers the quality of care families expect and deserve.",
      "Our reviews come from real clients and family members who have experienced our compassionate, professional in-home care services firsthand.",
    ],
    contentImage: heroImage,
  },
  "media": {
    title: "Media Features",
    subtitle: "See what they say about us in local and national press.",
    heroImage: heroImage,
    cards: [
      { icon: Building, title: "About Us", desc: "Our origin story.", href: "/company/about-us" },
      { icon: Star, title: "Reviews", desc: "Real feedback from families.", href: "/company/reviews" },
      { icon: Heart, title: "Our Services", desc: "Comprehensive care services.", href: "/services" },
    ],
    contentTitle: "Homewatch CareGivers in the news",
    contentText: [
      "Homewatch CareGivers is regularly featured in local and national media outlets, recognized for our commitment to person-directed care and innovative approaches to home caregiving.",
      "From industry awards to community spotlights, our dedication to quality care continues to make headlines across the country.",
    ],
    contentImage: heroImage,
  },
  "locations": {
    title: "Find a Location",
    subtitle: "Locate your nearest Homewatch CareGivers.",
    heroImage: heroImage,
    cards: [
      { icon: Heart, title: "Our Services", desc: "Comprehensive care services.", href: "/services" },
      { icon: UserCheck, title: "Our Caregivers", desc: "Meet our compassionate team.", href: "/caregivers" },
      { icon: Building, title: "About Us", desc: "Learn about our company.", href: "/company/about-us" },
    ],
    contentTitle: "Serving 450+ communities across 7 countries",
    contentText: [
      "Homewatch CareGivers has a franchise network spanning hundreds of locations across North America and internationally.",
      "Each local office is independently owned and operated, ensuring your family receives personalized attention from caregivers who are deeply connected to your community.",
    ],
    contentImage: heroImage,
  },
  "franchise": {
    title: "Franchise Opportunities",
    subtitle: "Own a Homewatch CareGivers franchise.",
    heroImage: heroImage,
    cards: [
      { icon: Building, title: "About Us", desc: "Our origin story.", href: "/company/about-us" },
      { icon: MapPin, title: "Locations", desc: "See our network.", href: "/locations" },
      { icon: Star, title: "Why Choose Us?", desc: "What makes us different.", href: "/company/why-choose-us" },
    ],
    contentTitle: "Join a trusted leader in home care",
    contentText: [
      "Homewatch CareGivers offers franchise opportunities for passionate entrepreneurs who want to make a meaningful difference in their communities.",
      "With over 45 years of experience, proven systems, and comprehensive support, we provide everything you need to build a successful home care business.",
    ],
    contentImage: heroImage,
  },
};

// Fallback data
const defaultPage = {
  title: "Page Not Found",
  subtitle: "The page you're looking for doesn't exist.",
  heroImage: heroImage,
  cards: [
    { icon: Heart, title: "Our Services", desc: "View our care services.", href: "/services" },
    { icon: UserCheck, title: "Our Caregivers", desc: "Meet the team.", href: "/caregivers" },
    { icon: Home, title: "Home", desc: "Return to homepage.", href: "/" },
  ],
  contentTitle: "Let us help you find what you need",
  contentText: ["Please use the navigation above to find the information you're looking for, or contact us directly for assistance."],
  contentImage: heroImage,
  ctaTitle: undefined as string | undefined,
  ctaSubtitle: undefined as string | undefined,
};

interface SubpageProps {
  pageKey?: string;
}

const Subpage = ({ pageKey }: SubpageProps) => {
  const params = useParams();
  const slug = pageKey || params.slug || "";
  const data = pageData[slug] || defaultPage;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <SubpageHero
        title={data.title}
        subtitle={data.subtitle}
        image={data.heroImage}
        imageAlt={data.title}
      />
      <SubpageInfoCards cards={data.cards} />

      <ContentBlock
        title={data.contentTitle}
        image={data.contentImage}
        imageAlt={data.contentTitle}
        imagePosition="left"
        ctaLabel="Get Care Today"
        ctaHref="/contact"
      >
        {data.contentText.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </ContentBlock>

      <CtaSection
        title={data.ctaTitle}
        subtitle={data.ctaSubtitle}
      />
      <Footer />
    </div>
  );
};

export default Subpage;
