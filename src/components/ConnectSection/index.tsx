import Image from 'next/image'
import Link from 'next/link'

export function ConnectSection() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <Image
              src="/images/connect-technology.jpg"
              alt="OnTime Connect technology in action"
              width={600}
              height={400}
              className="rounded-2xl w-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h3 className="text-2xl md:text-3xl font-serif text-foreground leading-tight text-balance">
              Learn how we help people thrive in their own homes with OnTime
              Connect technology.
            </h3>
            <p className="mt-6 text-muted-foreground leading-relaxed font-sans">
              Through OnTimeCare Total Care Solutions, we provide service
              offerings that combine compassionate in-person caregiver services
              with secure, modern home care technology to connect our clients to
              their family and healthcare providers and to better meet
              today&apos;s remote caregiving needs.
            </p>
            <Link
              href="/about-home-care/ontime-connect"
              className="mt-6 inline-flex items-center bg-warm text-white font-semibold text-sm px-6 py-3 rounded-lg hover:bg-warm-dark transition-colors"
            >
              Discover OnTime Connect
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
