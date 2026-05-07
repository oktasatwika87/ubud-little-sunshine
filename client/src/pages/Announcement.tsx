import { Layout } from "@/components/Layout";
import { siteData } from "@/data";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Megaphone,
  School,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { Link, useRoute } from "wouter";
import { cn } from "@/lib/utils";

type AnnouncementPageItem = {
  id?: string;
  title?: string;
  subtitle?: string;
  body?: string;
  date?: string;
  time?: string;
  location?: string;
  image?: string;
  gallery?: string[];
  rsvpLink?: string;
  ctaText?: string;
};

type SelectedImage = {
  src: string;
  alt: string;
};

function normalizePages(
  data: AnnouncementPageItem | AnnouncementPageItem[] | undefined
) {
  if (!data) return [];
  return Array.isArray(data) ? data : [data];
}

function getParagraphBlocks(body?: string) {
  if (!body) return [];

  return body
    .split("\n\n")
    .map((block) => block.trim())
    .filter(Boolean);
}

function renderBody(body?: string) {
  const blocks = getParagraphBlocks(body);

  return blocks.map((block, blockIndex) => {
    const lines = block
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);

    const firstLine = lines[0] || "";
    const isHeading =
      lines.length === 1 &&
      !firstLine.startsWith("- ") &&
      firstLine.length < 80 &&
      (firstLine.endsWith(":") ||
        firstLine.toLowerCase().includes("what you will experience"));

    const isFullList = lines.every((line) => line.startsWith("- "));

    if (isHeading) {
      return (
        <h2
          key={blockIndex}
          className="font-display text-2xl md:text-3xl font-bold text-secondary mt-8 mb-4"
        >
          {firstLine.replace(":", "")}
        </h2>
      );
    }

    if (isFullList) {
      return (
        <div key={blockIndex} className="grid gap-3 my-6">
          {lines.map((line, lineIndex) => (
            <div
              key={lineIndex}
              className="flex items-start gap-3 rounded-2xl bg-primary/10 border border-primary/20 px-4 py-3"
            >
              <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
              <p className="text-secondary/85 font-medium leading-relaxed">
                {line.replace("- ", "")}
              </p>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div key={blockIndex} className="space-y-3">
        {lines.map((line, lineIndex) => {
          if (line.startsWith("- ")) {
            return (
              <div
                key={lineIndex}
                className="flex items-start gap-3 rounded-2xl bg-primary/10 border border-primary/20 px-4 py-3"
              >
                <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <p className="text-secondary/85 font-medium leading-relaxed">
                  {line.replace("- ", "")}
                </p>
              </div>
            );
          }

          return (
            <p
              key={lineIndex}
              className="text-gray-700 text-base md:text-lg leading-8"
            >
              {line}
            </p>
          );
        })}
      </div>
    );
  });
}

function getExperienceItems(body?: string) {
  if (!body) return [];

  return body
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("- "))
    .map((line) => line.replace("- ", ""));
}

function getExperienceIcon(index: number) {
  const icons = [
    <School className="w-7 h-7" />,
    <BookOpen className="w-7 h-7" />,
    <Users className="w-7 h-7" />,
    <Sparkles className="w-7 h-7" />,
  ];

  return icons[index % icons.length];
}

export default function AnnouncementPage() {
  const [, params] = useRoute("/announcement/:id");
  const [selectedImage, setSelectedImage] = useState<SelectedImage | null>(
    null
  );

  const announcementPages = normalizePages(
    siteData.announcementPage as
      | AnnouncementPageItem
      | AnnouncementPageItem[]
      | undefined
  );

  const announcementPage = params?.id
    ? announcementPages.find((item) => item.id === params.id)
    : announcementPages[0];

  const otherAnnouncements = announcementPages.filter(
    (item) => item.id && item.id !== announcementPage?.id
  );

  if (!announcementPage) {
    return (
      <Layout headerVariant="dark">
        <section className="min-h-[65vh] flex items-center justify-center bg-[#FFFDF5] px-4 pt-32 pb-20">
          <div className="max-w-xl w-full text-center bg-white rounded-[2rem] shadow-xl border border-primary/10 p-8 md:p-12">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/15 flex items-center justify-center mb-6">
              <Megaphone className="w-8 h-8 text-primary" />
            </div>

            <h1 className="font-display font-bold text-3xl md:text-4xl mb-4 text-secondary">
              Announcement Not Found
            </h1>

            <p className="text-gray-600 mb-8 leading-relaxed">
              The announcement you are looking for is not available.
            </p>

            <Link href="/">
              <Button className="rounded-full px-8 font-bold">
                Back to Home
              </Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const experienceItems = getExperienceItems(announcementPage.body);

  return (
    <Layout headerVariant="light">
      <section className="relative overflow-hidden bg-[#FFFDF5]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(255,199,0,0.35),transparent_28%),radial-gradient(circle_at_85%_10%,rgba(21,112,55,0.18),transparent_30%),radial-gradient(circle_at_80%_90%,rgba(255,199,0,0.22),transparent_30%)]" />

        <div className="relative max-w-7xl mx-auto px-4 pt-32 md:pt-40 pb-16 md:pb-24">
          <Link href="/">
            <Button
              variant="ghost"
              className="mb-8 pl-0 hover:pl-2 transition-all gap-2 text-secondary/70 hover:text-secondary"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Button>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="space-y-7">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary text-secondary shadow-md font-bold text-sm uppercase tracking-wide">
                <Megaphone className="w-4 h-4" />
                Special Announcement
              </div>

              <div className="space-y-5">
                <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl leading-[0.95] text-secondary">
                  {announcementPage.title}
                </h1>

                {announcementPage.subtitle && (
                  <p className="text-lg md:text-xl text-secondary/75 leading-8 max-w-2xl">
                    {announcementPage.subtitle}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {announcementPage.date && (
                  <div className="bg-white/90 backdrop-blur rounded-3xl border border-primary/15 shadow-md p-5">
                    <div className="w-11 h-11 rounded-2xl bg-primary/15 flex items-center justify-center text-primary mb-4">
                      <Calendar size={22} />
                    </div>
                    <p className="text-xs uppercase tracking-wide text-secondary/50 font-bold mb-1">
                      Date
                    </p>
                    <p className="text-secondary font-bold leading-snug">
                      {announcementPage.date}
                    </p>
                  </div>
                )}

                {announcementPage.time && (
                  <div className="bg-white/90 backdrop-blur rounded-3xl border border-primary/15 shadow-md p-5">
                    <div className="w-11 h-11 rounded-2xl bg-primary/15 flex items-center justify-center text-primary mb-4">
                      <Clock size={22} />
                    </div>
                    <p className="text-xs uppercase tracking-wide text-secondary/50 font-bold mb-1">
                      Time
                    </p>
                    <p className="text-secondary font-bold leading-snug">
                      {announcementPage.time}
                    </p>
                  </div>
                )}

                {announcementPage.location && (
                  <div className="bg-white/90 backdrop-blur rounded-3xl border border-primary/15 shadow-md p-5">
                    <div className="w-11 h-11 rounded-2xl bg-primary/15 flex items-center justify-center text-primary mb-4">
                      <MapPin size={22} />
                    </div>
                    <p className="text-xs uppercase tracking-wide text-secondary/50 font-bold mb-1">
                      Location
                    </p>
                    <p className="text-secondary font-bold leading-snug">
                      {announcementPage.location}
                    </p>
                  </div>
                )}
              </div>

              {announcementPage.rsvpLink && (
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a
                    href={announcementPage.rsvpLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button className="rounded-full px-8 py-6 text-base font-bold shadow-lg hover:scale-105 transition-all">
                      {announcementPage.ctaText || "RSVP Now"}
                    </Button>
                  </a>

                  <a href="#details">
                    <Button
                      variant="outline"
                      className="rounded-full px-8 py-6 text-base font-bold border-primary text-secondary hover:bg-primary/10"
                    >
                      View Details
                    </Button>
                  </a>
                </div>
              )}
            </div>

            <div className="relative">
              <div className="absolute -top-6 -left-6 w-28 h-28 rounded-full bg-primary/30 blur-2xl" />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-secondary/20 blur-2xl" />

              <div className="relative rounded-[2.5rem] bg-white shadow-2xl border border-primary/10 p-3 md:p-4 rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="rounded-[2rem] overflow-hidden bg-[#FFFDF5]">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedImage({
                        src: announcementPage.image || "/images/hero_bg_1.png",
                        alt: announcementPage.title || "Announcement",
                      })
                    }
                    className="block w-full cursor-zoom-in group/image"
                    aria-label="Open announcement image preview"
                  >
                    <img
                      src={announcementPage.image || "/images/hero_bg_1.png"}
                      alt={announcementPage.title || "Announcement"}
                      className="w-full max-h-[620px] object-contain bg-white group-hover/image:scale-[1.02] transition-transform duration-500"
                    />
                  </button>
                </div>
              </div>

              <div className="absolute -bottom-5 left-6 right-6 bg-secondary text-white rounded-3xl shadow-xl p-5 hidden md:flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary text-secondary flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg">Don’t miss this event</p>
                  <p className="text-white/75 text-sm">
                    Save your spot and join our school community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {experienceItems.length > 0 && (
        <section className="bg-secondary text-white py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-secondary font-bold text-sm mb-5">
                <Sparkles className="w-4 h-4" />
                What You Will Experience
              </span>

              <h2 className="font-display font-bold text-3xl md:text-5xl mb-4">
                A warm, meaningful visit for families
              </h2>

              <p className="text-white/75 text-lg leading-8">
                Explore the environment, meet the people behind the program, and
                discover how children learn through joyful experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {experienceItems.map((item, index) => (
                <div
                  key={index}
                  className="group bg-white/10 hover:bg-white rounded-[2rem] border border-white/10 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="w-16 h-16 rounded-3xl bg-primary text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    {getExperienceIcon(index)}
                  </div>

                  <h3 className="font-display font-bold text-xl text-white group-hover:text-secondary transition-colors leading-snug">
                    {item}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="details" className="py-16 md:py-24 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-xl border border-primary/10 p-6 md:p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-primary/15 text-primary flex items-center justify-center">
                    <BookOpen className="w-6 h-6" />
                  </div>

                  <div>
                    <p className="text-sm uppercase tracking-wide text-primary font-bold">
                      Announcement Details
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary">
                      About This Event
                    </h2>
                  </div>
                </div>

                <div className="space-y-6">
                  {renderBody(announcementPage.body)}
                </div>
              </div>

              {announcementPage.gallery && announcementPage.gallery.length > 0 && (
                <div className="space-y-6">
                  <div>
                    <p className="text-sm uppercase tracking-wide text-primary font-bold mb-2">
                      Gallery
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary">
                      Event Preview
                    </h2>
                    <p className="text-gray-600 mt-2">
                      Click any photo to view it larger.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {announcementPage.gallery.map((img, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() =>
                          setSelectedImage({
                            src: img,
                            alt: `Announcement gallery ${idx + 1}`,
                          })
                        }
                        className={cn(
                          "text-left rounded-[2rem] overflow-hidden shadow-lg border border-primary/10 bg-white group cursor-zoom-in focus:outline-none focus:ring-4 focus:ring-primary/30",
                          idx === 0 && "md:col-span-2"
                        )}
                        aria-label={`Open gallery image ${idx + 1}`}
                      >
                        <div className="relative overflow-hidden">
                          <img
                            src={img}
                            alt={`Announcement gallery ${idx + 1}`}
                            className={cn(
                              "w-full object-cover group-hover:scale-105 transition-transform duration-700",
                              idx === 0
                                ? "h-[420px] object-contain bg-white"
                                : "h-72"
                            )}
                          />

                          <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/20 transition-colors duration-300" />

                          <div className="absolute bottom-4 right-4 rounded-full bg-white/95 text-secondary px-4 py-2 text-sm font-bold shadow-md opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                            Click to Zoom
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-32 space-y-6">
                <div className="bg-white rounded-[2rem] shadow-xl border border-primary/10 overflow-hidden">
                  <div className="bg-primary text-secondary p-6">
                    <p className="text-sm uppercase tracking-wide font-bold text-secondary/70 mb-1">
                      Event Summary
                    </p>
                    <h3 className="font-display font-bold text-2xl">
                      {announcementPage.title}
                    </h3>
                  </div>

                  <div className="p-6 space-y-5">
                    {announcementPage.date && (
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-2xl bg-primary/15 flex items-center justify-center text-primary shrink-0">
                          <Calendar size={21} />
                        </div>
                        <div>
                          <h4 className="font-bold text-secondary text-sm uppercase tracking-wide mb-1">
                            Date
                          </h4>
                          <p className="text-gray-600">
                            {announcementPage.date}
                          </p>
                        </div>
                      </div>
                    )}

                    {announcementPage.time && (
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-2xl bg-primary/15 flex items-center justify-center text-primary shrink-0">
                          <Clock size={21} />
                        </div>
                        <div>
                          <h4 className="font-bold text-secondary text-sm uppercase tracking-wide mb-1">
                            Time
                          </h4>
                          <p className="text-gray-600">
                            {announcementPage.time}
                          </p>
                        </div>
                      </div>
                    )}

                    {announcementPage.location && (
                      <div className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-2xl bg-primary/15 flex items-center justify-center text-primary shrink-0">
                          <MapPin size={21} />
                        </div>
                        <div>
                          <h4 className="font-bold text-secondary text-sm uppercase tracking-wide mb-1">
                            Location
                          </h4>
                          <p className="text-gray-600 leading-relaxed">
                            {announcementPage.location}
                          </p>
                        </div>
                      </div>
                    )}

                    {announcementPage.rsvpLink && (
                      <div className="pt-5 border-t border-gray-100">
                        <a
                          href={announcementPage.rsvpLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block"
                        >
                          <Button className="w-full rounded-full py-6 font-bold shadow-md hover:scale-[1.02] transition-transform">
                            {announcementPage.ctaText || "RSVP Now"}
                          </Button>
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-[2rem] bg-secondary text-white p-7 shadow-xl overflow-hidden relative">
                  <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-primary/30" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-2xl bg-primary text-secondary flex items-center justify-center mb-5">
                      <Megaphone className="w-6 h-6" />
                    </div>

                    <h3 className="font-display font-bold text-2xl mb-3">
                      Stay Connected
                    </h3>

                    <p className="text-white/75 leading-7 mb-5">
                      Follow the latest school updates, events, and special
                      invitations from Ubud Little Sunshine.
                    </p>

                    <Link href="/">
                      <Button
                        variant="outline"
                        className="rounded-full border-white/30 text-white hover:bg-white hover:text-secondary"
                      >
                        Back to Website
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {otherAnnouncements.length > 0 && (
            <div className="mt-20">
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
                <div>
                  <p className="text-sm uppercase tracking-wide text-primary font-bold mb-2">
                    More Updates
                  </p>
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary">
                    Other Announcements
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {otherAnnouncements.slice(0, 3).map((item) => (
                  <Link key={item.id} href={`/announcement/${item.id}`}>
                    <a className="group bg-white rounded-[2rem] border border-primary/10 shadow-md hover:shadow-xl overflow-hidden transition-all hover:-translate-y-1">
                      <div className="h-44 bg-[#FFFDF5] overflow-hidden">
                        <img
                          src={item.image || "/images/hero_bg_1.png"}
                          alt={item.title || "Announcement"}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>

                      <div className="p-6">
                        <p className="text-xs uppercase tracking-wide text-primary font-bold mb-2">
                          Announcement
                        </p>
                        <h3 className="font-display font-bold text-xl text-secondary mb-3 line-clamp-2">
                          {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-2">
                          {item.subtitle}
                        </p>
                      </div>
                    </a>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] bg-secondary/85 backdrop-blur-sm flex items-center justify-center px-4 py-8 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white text-secondary shadow-lg flex items-center justify-center hover:bg-primary hover:text-secondary transition-colors z-10"
            aria-label="Close image preview"
          >
            <X size={22} />
          </button>

          <div
            className="relative w-full max-w-5xl max-h-[85vh] bg-white rounded-[2rem] shadow-2xl border border-primary/20 p-2 md:p-3 animate-in zoom-in-95 duration-200"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="w-full max-h-[80vh] object-contain rounded-[1.5rem]"
            />

            <div className="absolute left-4 right-4 bottom-4 md:left-6 md:right-6 md:bottom-6 rounded-2xl bg-secondary/80 text-white px-4 py-3 text-sm font-medium backdrop-blur">
              {selectedImage.alt}
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}