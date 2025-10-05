'use client'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'
import messagesArey from '@/messages'
import React from 'react'

function Home() {
  return (
  <main className="flex-grow flex flex-col items-center justify-center px-4 md:px-12 lg:px-24 py-16 bg-gradient-to-b from-gray-50 via-white to-gray-100">
  {/* Hero Section */}
  <section className="text-center mb-12 md:mb-16">
    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
      Dive into the World of Anonymous Conversations
    </h1>
    <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
      Explore <span className="font-semibold text-indigo-500">Mystery Message</span> – Where your identity remains a secret.  
    </p>
    <div className="mt-6 flex justify-center gap-4">
      <button className="px-6 py-3 rounded-2xl bg-indigo-600 text-white font-medium shadow-lg hover:bg-indigo-700 transition">
        Start Exploring
      </button>
      <button className="px-6 py-3 rounded-2xl border border-gray-300 bg-white text-gray-700 font-medium shadow-sm hover:shadow-md hover:bg-gray-50 transition">
        Learn More
      </button>
    </div>
  </section>

  {/* Carousel Section */}
  <div className="w-full max-w-5xl">
    <Carousel>
      <CarouselContent>
        {messagesArey.map((message, index) => (
          <CarouselItem key={index} className="p-4">
            <Card className="rounded-2xl shadow-lg hover:shadow-xl transition bg-white">
              <CardHeader className="border-b p-4">
                <h3 className="text-xl font-semibold text-gray-800">
                  {message.title}
                </h3>
              </CardHeader>
              <CardContent className="flex aspect-square items-center justify-center p-6">
                <span className="text-lg md:text-xl font-medium text-gray-700 text-center">
                  {message.content}
                </span>
              </CardContent>
            </Card>
          </CarouselItem>
        ))}
      </CarouselContent>

      {/* Prev / Next Buttons */}
      <CarouselPrevious className="hover:scale-110 transition" />
      <CarouselNext className="hover:scale-110 transition" />
    </Carousel>
  </div>
</main>
)
}

export default Home