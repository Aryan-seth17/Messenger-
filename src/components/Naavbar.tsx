"use client"
import React from "react"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"
import { User } from "next-auth"
import { Button } from "./ui/button"

function Navbar() {
  const { data: session } = useSession()
  const user: User = session?.user as User

  return (
    <nav className="bg-white shadow-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 text-purple-600"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-xl font-bold text-gray-900">Mystery Message</span>
          </Link>

          {/* Right Side Auth */}
          <div className="flex items-center space-x-4">
            {session ? (
              <>
                <span className="text-sm text-gray-700">
                  Hi, <span className="font-semibold text-purple-600">{user?.username || user?.email}</span>
                </span>
                <Button
                  onClick={() => signOut()}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/sign-in">
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg">
                    Sign In
                  </Button>
                </Link>
                <Link href="/sign-up">
                  <Button className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-full shadow">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar