import { Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const columns = [
    {
      title: "Services",
      links: [
        { label: "Active Care", href: "/services/active-care" },
        { label: "Wellness Care", href: "/services/wellness-care" },
        { label: "Personal Care", href: "/services/personal-care" },
        { label: "Transition Care", href: "/services/transitional-care" },
        { label: "Care on Demand", href: "/services/care-on-demand" },
        { label: "Specialized Care", href: "/services/specialized-care" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "/company/about-us" },
        { label: "Caregivers", href: "/caregivers" },
        { label: "Locations", href: "/locations" },
        { label: "Franchise Opportunities", href: "/company/franchise" },
        { label: "Blog", href: "#" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Client Reviews", href: "/company/reviews" },
        { label: "FAQs", href: "#" },
        { label: "Contact Us", href: "/contact" },
        { label: "Careers", href: "/careers" },
      ],
    },
  ];

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex flex-col mb-4">
              <span className="font-serif text-2xl leading-tight">Homewatch</span>
              <span className="font-serif text-sm italic -mt-1 text-primary-foreground/70">CareGivers</span>
            </Link>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/70 mb-2">
              <Phone className="w-4 h-4" />
              <a href="tel:8884045191" className="hover:text-primary-foreground transition-colors">
                888-404-5191
              </a>
            </div>
            <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
              <MapPin className="w-4 h-4" />
              <span>Serving 450+ communities</span>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-sans font-semibold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors font-body"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/50 font-body">
            © {new Date().getFullYear()} Homewatch CareGivers. Part of the Authority Brands Family.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors font-body">
              Privacy Policy
            </a>
            <a href="#" className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors font-body">
              Terms of Use
            </a>
            <a href="#" className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors font-body">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
