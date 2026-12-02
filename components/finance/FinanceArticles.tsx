"use client";

import { useCallback, useEffect, useState } from "react";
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
      {/* Broadsheet section head */}
      <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-[#1A1715] pb-1.5 mb-5">
        <h2 className="font-headline text-xl sm:text-2xl font-black text-[#1A1715] tracking-tight flex items-center gap-2.5">
          <span className="font-sans text-[10px] uppercase tracking-widest bg-[#1A1715] text-[#FAF7F2] px-2 py-0.5 font-extrabold shrink-0">
            Desk
          </span>
          Filed by Our Reporters
        </h2>
        <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-[#68635D] bg-[#F3EDE5] px-2 py-0.5 border border-[#E2D9CE]">
          {loading ? "Gathering…" : `${total} stor${total === 1 ? "y" : "ies"}`}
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
        <div className="border border-[#1A1715] bg-white p-12 text-center">
          <p className="font-headline font-black text-2xl text-[#1A1715] mb-2">
            No stories filed yet
          </p>
          <p className="font-serif italic text-sm text-[#68635D] max-w-md mx-auto">
            Our finance reporters are working the beat — dispatches will appear
            here the moment they are published.
          </p>
        </div>
      )}

      {!loading && !error && articles.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <ArticleCard
                key={article.id}
                article={article}
                variant={index === 0 ? "featured" : "default"}
              />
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
