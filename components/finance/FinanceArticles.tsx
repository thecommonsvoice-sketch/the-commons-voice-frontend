"use client";

import { useCallback, useEffect, useState } from "react";
import { Newspaper } from "lucide-react";
import { ArticleCard } from "@/components/ArticleCard";
import { Pagination } from "@/components/Pagination";
import type { Article } from "@/lib/types";

interface ArticlesResponse {
  data: Article[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

export default function FinanceArticles() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArticles = useCallback(async (pageNum: number) => {
    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/articles?category=finance&page=${pageNum}&limit=9`,
        { cache: "no-store" }
      );
      if (!res.ok) throw new Error("Failed to fetch finance articles");
      const payload: ArticlesResponse = await res.json();
      setArticles(Array.isArray(payload.data) ? payload.data : []);
      setTotalPages(payload.pagination?.totalPages || 1);
      setTotal(payload.pagination?.total || 0);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchArticles(page);
  }, [page, fetchArticles]);

  const handlePageChange = (next: number) => {
    setPage(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section aria-label="Finance articles">
      <div className="flex items-center justify-between border-b border-[#E2D9CE] pb-2 mb-4">
        <h2 className="font-sans text-xs uppercase font-extrabold tracking-widest text-[#3C3835] flex items-center gap-2">
          <Newspaper className="w-3.5 h-3.5 text-[#C2410C]" />
          Finance Desk
        </h2>
        <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#68635D] bg-[#F3EDE5] px-2 py-0.5 border border-[#E2D9CE]">
          {loading ? "Loading…" : `${total} stor${total === 1 ? "y" : "ies"}`}
        </span>
      </div>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-[#F3EDE5] h-72 rounded-none border border-[#E2D9CE]"
            />
          ))}
        </div>
      )}

      {error && !loading && (
        <p className="font-sans text-sm text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] p-4">
          {error}
        </p>
      )}

      {!loading && !error && articles.length === 0 && (
        <div className="border border-dashed border-[#E2D9CE] bg-[#FAF7F2] p-10 text-center">
          <p className="font-serif text-[#3C3835] text-lg mb-1">
            No finance stories published yet
          </p>
          <p className="font-sans text-xs text-[#68635D]">
            Our reporters are working on it — check back soon.
          </p>
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}
