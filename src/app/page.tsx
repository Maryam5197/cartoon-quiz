import Link from "next/link";

export default function Home() {
  return (
    <div className="flex items-center justify-center h-screen bg-yellow-50">
      <div className="text-center">
        <h1 className="text-4xl font-bold">🎬 Cartoon Quiz</h1>
        <p className="mt-2 text-gray-600">Test your cartoon knowledge</p>

        <Link
          href="/quiz"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-2 rounded"
        >
          Start Quiz
        </Link>
      </div>
    </div>
  );
}