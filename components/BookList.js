
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import LoadingSpinner from "@/components/LoadingSpinner";

// Search using full subject names to get relevant books
const SEARCH_WORDS = {
  DSA: "data structures",
  Java: "java programming",
  DBMS: "database management",
  "Digital Design": "digital logic design",
  "Engineering Maths": "engineering mathematics",
  "Building Design": "building construction",
  Baking: "bread baking",
};

export default function BookList({ subjects = [] }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchBooks() {
      setLoading(true);
      setError("");
      setBooks([]);

      try {
        if (!subjects.length) {
          setLoading(false);
          return;
        }

        const results = await Promise.allSettled(
          subjects.map(async (subject) => {
            const url =
              `https://openlibrary.org/search.json?title=${encodeURIComponent(SEARCH_WORDS[subject] || subject)}&limit=5`;

            const response = await fetch(url);

            if (!response.ok) {
              throw new Error("Failed to fetch books.");
            }

            const data = await response.json();
            return data.docs || [];
          })
        );

        const successfulResults = results
          .filter((result) => result.status === "fulfilled")
          .flatMap((result) => result.value);

        // Show an error only if every search failed.
        if (results.every((result) => result.status === "rejected")) {
          throw new Error("Unable to fetch books. Please try again.");
        }

        const uniqueBooks = Array.from(
          new Map(
            successfulResults.map((book) => [book.key, book])
          ).values()
        ).slice(0, 8);

        if (!cancelled) {
          setBooks(uniqueBooks);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Something went wrong.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => {
      cancelled = true;
    };
  }, [subjects]);

  return (
    <section className="mt-8">
      <h2 className="mb-4 text-xl font-bold">
        Recommended Books
      </h2>

      {loading && <LoadingSpinner text="Loading recommended books..." />}

      {error && (
        <p className="text-red-600">{error}</p>
      )}

      {!loading && !error && books.length === 0 && (
        <p className="text-gray-500">No books found.</p>
      )}

      {!loading && books.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {books.map((book) => (
            <a
              key={book.key}
              href={`https://openlibrary.org${book.key}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-4 rounded-xl border border-gray-200 p-4 hover:shadow-md"
            >
              {book.cover_i ? (
                <Image
                  unoptimized
                  width={80}
                  height={112}
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={book.title || "Book cover"}
                  className="h-28 w-20 rounded object-cover"
                />
              ) : (
                <div className="flex h-28 w-20 items-center justify-center rounded bg-gray-100 text-xs text-gray-500">
                  No cover
                </div>
              )}

              <div>
                <h3 className="font-semibold">
                  {book.title || "Untitled"}
                </h3>

                <p className="mt-2 text-sm text-gray-600">
                  {book.author_name?.join(", ") || "Unknown author"}
                </p>

                {book.first_publish_year && (
                  <p className="mt-1 text-xs text-gray-500">
                    Published: {book.first_publish_year}
                  </p>
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
