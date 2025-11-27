import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="border border-gray-300 rounded-xl p-8 flex flex-col gap-4 bg-white min-w-[300px] shadow-md">
        <Link
          href="/ssr"
          className="py-3 rounded-lg border border-gray-200 text-center no-underline text-gray-800 bg-gray-50 hover:bg-gray-100 transition"
        >
          SSR
        </Link>
        <Link
          href="/ssg"
          className="py-3 rounded-lg border border-gray-200 text-center no-underline text-gray-800 bg-gray-50 hover:bg-gray-100 transition"
        >
          SSG
        </Link>
        <Link
          href="/isr"
          className="py-3 rounded-lg border border-gray-200 text-center no-underline text-gray-800 bg-gray-50 hover:bg-gray-100 transition"
        >
          ISR
        </Link>
        <Link
          href="/client-rendered"
          className="py-3 rounded-lg border border-gray-200 text-center no-underline text-gray-800 bg-gray-50 hover:bg-gray-100 transition"
        >
          Client Rendered
        </Link>
        {/* <button
          type="button"
          className="py-3 rounded-lg border border-red-200 text-center text-red-800 bg-red-50 hover:bg-red-100 transition"
          onClick={() => {
            throw new Error("This is a test error!");
          }}
        >
          Throw Error
        </button> */}
      </div>
    </div>
  );
}
