import React from 'react'
import ArrowIcon from '../../../Icons/ArrowIcon'
import { getTasksTextWithHighlightedKeyword } from './taskAndType'

export type ProjectData = {
  title: string
  highlight: string
  url: string
  tasks: { text: string; keywords: string[] }[]
}

export default function Project({ title, highlight, url, tasks }: ProjectData) {
  return (
    <div className="flex flex-col space-y-5 max-w-xl px-4 md:px-0">
      <div className="flex flex-col">
        <span className="text-gray-100 sm:text-lg text-sm font-Arimo tracking-wide">
          {title} <span className="text-AAsecondary">{highlight}</span>
        </span>
        <span className="font-mono text-xs text-gray-500">Recent Project</span>
        <a
          className="font-mono text-AAsecondary hover:cursor-pointer"
          style={{ fontSize: '0.6rem' }}
          href={url}
          target="_blank"
          rel="noreferrer"
        >
          {url.replace('https://', '')}
        </a>
      </div>
      <div className="flex flex-col space-y-4 sm:text-sm text-xs">
        {tasks.map((item, index) => (
          <div key={index} className="flex flex-row space-x-1">
            <ArrowIcon className={' h-5 w-4 text-AAsecondary flex-none'} />
            <span
              className="text-gray-500 sm:text-sm text-xs"
              dangerouslySetInnerHTML={{
                __html: getTasksTextWithHighlightedKeyword(
                  item.text,
                  item.keywords,
                ),
              }}
            ></span>
          </div>
        ))}
      </div>
    </div>
  )
}

export const projects: Record<string, ProjectData> = {
  Ecommerce: {
    title: 'Storefront -',
    highlight: 'e-commerce store',
    url: 'https://ecstore-front.vercel.app',
    tasks: [
      {
        text: 'Built a simple e-commerce store with a product catalog, shopping cart, checkout and order management using Next.js, TypeScript, Express.js and MongoDB.',
        keywords: ['Next.js', 'TypeScript', 'Express.js', 'MongoDB'],
      },
      {
        text: 'Implemented secure user authentication with JWT and REST APIs for products, carts and orders.',
        keywords: ['JWT', 'REST APIs'],
      },
    ],
  },
  Booking: {
    title: 'Green Arena Turf -',
    highlight: 'turf booking system',
    url: 'https://green-arena-turf.vercel.app',
    tasks: [
      {
        text: 'Built an online booking system for a floodlit 5-a-side and 7-a-side turf, with slot booking, live scores and a My Bookings area, using React.js, TypeScript, Node.js, Express.js and MongoDB.',
        keywords: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
      },
      {
        text: 'Added availability handling to prevent double-bookings and live match scores.',
        keywords: ['availability', 'double-bookings', 'live scores'],
      },
    ],
  },
}
