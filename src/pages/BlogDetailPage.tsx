import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { blogPosts } from "@/data/blogs";

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 space-y-4">
        <h1 className="text-3xl font-bold text-neutral-100">Article Not Found</h1>
        <p className="text-neutral-400">The requested article could not be found.</p>
        <Link to="/blogs" className="skeleton-btn-primary">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Articles</span>
        </Link>
      </div>
    );
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* Back link */}
        <div>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </div>

        {/* Post Header Box */}
        <div className="skeleton-card p-8 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-400">
            <span className="px-2.5 py-1 rounded bg-neutral-800 text-neutral-300 border border-neutral-700 font-semibold">
              {post.tag}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readingTime || "4 min read"}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-100 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 pt-4 border-t border-neutral-800">
            <div className="w-9 h-9 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center">
              <User className="w-4 h-4 text-neutral-400" />
            </div>
            <div>
              <span className="text-sm font-bold text-neutral-200 block">
                {post.author.name}
              </span>
              <span className="text-xs text-neutral-400 block">
                {post.author.role}
              </span>
            </div>
          </div>
        </div>

        {/* Post Body */}
        <div className="skeleton-card p-8 sm:p-12 space-y-6 text-neutral-300 leading-relaxed">
          <div className="space-y-4 whitespace-pre-line text-sm sm:text-base">
            {post.content}
          </div>
        </div>

        {/* Author Bio Box */}
        <div className="skeleton-card p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center shrink-0">
            <User className="w-6 h-6 text-neutral-400" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold text-sm text-neutral-100">
              Written by {post.author.name}
            </h3>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="space-y-6 pt-6 border-t border-neutral-900">
            <h3 className="text-xl font-bold text-neutral-100">
              Related Publications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedPosts.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/blogs/${rel.slug}`}
                  className="skeleton-card p-6 block hover:border-neutral-700 transition-colors space-y-2"
                >
                  <span className="text-xs text-neutral-400 block">{rel.date}</span>
                  <h4 className="text-base font-bold text-neutral-200">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-neutral-400 line-clamp-2">
                    {rel.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
