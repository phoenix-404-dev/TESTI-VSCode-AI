import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-facebook to-blue-600 text-white">
      <div className="text-center max-w-2xl mx-auto px-4">
        <h1 className="text-6xl font-bold mb-4">SocialHub</h1>
        <p className="text-xl mb-8">Connect with friends and share your moments with the world.</p>
        <div className="flex gap-4 justify-center">
          <Link href="/login" className="bg-white text-facebook px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
            Log In
          </Link>
          <Link href="/signup" className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-facebook transition">
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  )
}
