import { Layout } from "@/components/Layout";
import { siteData } from "@/data";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";
import { Link } from "wouter";

export default function AnnouncementPage() {
  const { announcementPage } = siteData;

  if (!announcementPage) {
    return (
      <Layout headerVariant="dark">
        <div className="min-h-[60vh] flex flex-col items-center justify-center pt-32 pb-16 px-4">
          <h1 className="font-display font-bold text-3xl mb-4 text-secondary">No Active Announcement</h1>
          <p className="text-gray-600 mb-8">Please check back later for updates.</p>
          <Link href="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout headerVariant="light">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={announcementPage.image || "/images/hero_bg_1.png"} 
            alt={announcementPage.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-secondary/60 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <div className="inline-block px-4 py-1.5 bg-primary text-secondary font-bold rounded-full text-sm mb-6 uppercase tracking-wider animate-in fade-in slide-in-from-bottom-4 duration-700">
            Special Event
          </div>
          <h1 className="font-display font-bold text-4xl md:text-6xl mb-6 leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
            {announcementPage.title}
          </h1>
          {announcementPage.subtitle && (
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              {announcementPage.subtitle}
            </p>
          )}
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-24 bg-[#FFFDF5]">
        <div className="max-w-4xl mx-auto px-4">
          <Link href="/">
            <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all gap-2 text-secondary/60 hover:text-secondary">
              <ArrowLeft size={16} /> Back to Home
            </Button>
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              <div className="prose prose-lg prose-headings:font-display prose-headings:font-bold prose-headings:text-secondary prose-p:text-gray-700 prose-a:text-primary prose-a:font-bold hover:prose-a:text-primary/80">
                {announcementPage.body.split('\n').map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {announcementPage.gallery && announcementPage.gallery.length > 0 && (
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {announcementPage.gallery.map((img, idx) => (
                    <div key={idx} className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
                      <img src={img} alt={`Gallery ${idx + 1}`} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar Details */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-lg border border-primary/10 sticky top-32">
                <h3 className="font-display font-bold text-xl mb-6 text-secondary border-b pb-4 border-gray-100">Event Details</h3>
                
                <div className="space-y-6">
                  {announcementPage.date && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Calendar size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-secondary text-sm uppercase tracking-wide mb-1">Date</h4>
                        <p className="text-gray-600">{announcementPage.date}</p>
                      </div>
                    </div>
                  )}

                  {announcementPage.time && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <Clock size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-secondary text-sm uppercase tracking-wide mb-1">Time</h4>
                        <p className="text-gray-600">{announcementPage.time}</p>
                      </div>
                    </div>
                  )}

                  {announcementPage.location && (
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-secondary text-sm uppercase tracking-wide mb-1">Location</h4>
                        <p className="text-gray-600">{announcementPage.location}</p>
                      </div>
                    </div>
                  )}
                </div>

                {announcementPage.rsvpLink && (
                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <a href={announcementPage.rsvpLink} target="_blank" rel="noopener noreferrer" className="block w-full">
                      <Button className="w-full font-bold shadow-md hover:scale-[1.02] transition-transform">
                        RSVP Now
                      </Button>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
