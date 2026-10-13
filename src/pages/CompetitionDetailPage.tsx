import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Trophy,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
import { eventsData } from "@/data/events";

export default function CompetitionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const event = eventsData.find((e) => e.slug === slug);

  if (!event) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
        <h1 className="text-3xl font-bold text-neutral-100">Event Not Found</h1>
        <p className="text-neutral-400">The requested event or competition could not be found.</p>
        <Link to="/competitions" className="skeleton-btn-primary">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Events</span>
        </Link>
      </div>
    );
  }

  const otherEvents = eventsData
    .filter((e) => e.slug !== event.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Back Link */}
        <div>
          <Link
            to="/competitions"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Events</span>
          </Link>
        </div>

        {/* Header Box */}
        <div className="skeleton-card p-8 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs px-2.5 py-1 rounded bg-neutral-800 text-neutral-300 border border-neutral-700 font-semibold">
              {event.category}
            </span>
            <span className="text-xs px-2.5 py-1 rounded bg-neutral-800 text-neutral-400 border border-neutral-700">
              {event.status.toUpperCase()}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-100">
            {event.title}
          </h1>

          <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-3xl">
            {event.shortDesc}
          </p>

          {/* Key Facts Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-neutral-800 text-sm">
            <div className="space-y-1">
              <span className="text-xs text-neutral-500 uppercase font-semibold">
                Date / Duration
              </span>
              <p className="font-semibold text-neutral-200 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-neutral-400" />
                {event.date}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-neutral-500 uppercase font-semibold">
                Venue
              </span>
              <p className="font-semibold text-neutral-200 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-neutral-400" />
                {event.venue}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-neutral-500 uppercase font-semibold">
                Participation
              </span>
              <p className="font-semibold text-neutral-200 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-neutral-400" />
                {event.allowTeams ? `Teams of 1 - ${event.maxTeamSize}` : "Individual"}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs text-neutral-500 uppercase font-semibold">
                Prize Pool
              </span>
              <p className="font-semibold text-neutral-200 flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-neutral-400" />
                {event.prizePool || "Goodies & Certificates"}
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left / Main Column */}
          <div className="lg:col-span-2 space-y-10">
            {/* Overview & Description */}
            <div className="skeleton-card p-8 space-y-4">
              <h2 className="text-2xl font-bold text-neutral-100">
                Event Overview & Description
              </h2>
              <div className="space-y-4 text-neutral-400 leading-relaxed text-sm sm:text-base">
                {event.fullDesc.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="skeleton-card p-8 space-y-6">
              <h2 className="text-2xl font-bold text-neutral-100">
                Timeline & Rounds
              </h2>
              <div className="space-y-4">
                {event.timeline.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg bg-neutral-900 border border-neutral-800 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-sm text-neutral-200">
                        {item.phase}
                      </span>
                      <span className="text-xs text-neutral-400 bg-neutral-800 px-2 py-0.5 rounded">
                        {item.date}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-400">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Eligibility & Rules */}
            <div className="skeleton-card p-8 space-y-6">
              <h2 className="text-2xl font-bold text-neutral-100">
                Rules & Eligibility
              </h2>
              <div className="space-y-4 text-sm text-neutral-400">
                <div className="space-y-2">
                  <h3 className="font-semibold text-neutral-200">Eligibility:</h3>
                  <ul className="space-y-1.5 pl-2">
                    {event.eligibility.map((el, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                        <span>{el}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-2">
                  <h3 className="font-semibold text-neutral-200">Rules & Code of Conduct:</h3>
                  <ul className="space-y-1.5 pl-2">
                    {event.rules.map((rule, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* FAQs */}
            {event.faqs && event.faqs.length > 0 && (
              <div className="skeleton-card p-8 space-y-6">
                <h2 className="text-2xl font-bold text-neutral-100">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {event.faqs.map((faq, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-lg bg-neutral-900 border border-neutral-800 space-y-2"
                    >
                      <h3 className="text-sm font-bold text-neutral-200 flex items-center gap-2">
                        <HelpCircle className="w-4 h-4 text-neutral-400" />
                        {faq.question}
                      </h3>
                      <p className="text-xs text-neutral-400 leading-relaxed pl-6">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right / Sidebar Column */}
          <div className="space-y-6">
            {/* Registration Box */}
            <div className="skeleton-card p-6 space-y-6 sticky top-24">
              <h3 className="text-lg font-bold text-neutral-100">
                Participation & Registration
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
              </p>

              <div className="space-y-3">
                <button
                  type="button"
                  className="skeleton-btn-primary w-full text-center"
                >
                  Register for Event
                </button>
                <button
                  type="button"
                  className="skeleton-btn-secondary w-full text-center text-xs"
                >
                  Download Problem Statement
                </button>
              </div>

              <div className="pt-4 border-t border-neutral-800 space-y-2 text-xs text-neutral-400">
                <div className="flex justify-between">
                  <span>Registration Fee:</span>
                  <span className="font-semibold text-neutral-200">Free / Open</span>
                </div>
                <div className="flex justify-between">
                  <span>Certificate:</span>
                  <span className="font-semibold text-neutral-200">Provided</span>
                </div>
              </div>
            </div>

            {/* Other Events */}
            <div className="skeleton-card p-6 space-y-4">
              <h3 className="text-base font-bold text-neutral-100">
                Other Initiatives
              </h3>
              <div className="space-y-3">
                {otherEvents.map((oe) => (
                  <Link
                    key={oe.id}
                    to={`/competitions/${oe.slug}`}
                    className="block p-3 rounded bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 transition-colors"
                  >
                    <span className="text-xs text-neutral-400 block">{oe.date}</span>
                    <span className="text-sm font-semibold text-neutral-200 block mt-0.5">
                      {oe.title}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
