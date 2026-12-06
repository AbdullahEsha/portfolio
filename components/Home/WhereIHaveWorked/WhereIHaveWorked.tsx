import { useRef, useState } from 'react'
import { motion } from '../../../node_modules/framer-motion/dist/framer-motion'
import ArrowIcon from '../../Icons/ArrowIcon'
import Swop from './Descriptions/Swop'
import Bayshore from './Descriptions/Bayshore'
import Nazaara from './Descriptions/Nazaara'
import Butterfly from './Descriptions/Butterfly'
import TripLaw from './Descriptions/TripLaw'
import Project, { projects } from './Descriptions/Project'

export default function WhereIHaveWorked() {
  const barRef = useRef<HTMLDivElement>(null)
  // ? INFORMATIONAL control the green position using px,
  // ? INFORMATIONAL the default value of barRef's class should be at the beginning translate-y-[0px]
  const GetDescription = () => {
    switch (DescriptionJob) {
      case 'Butterfly':
        return <Butterfly />
      case 'Swop':
        return <Swop />
      case 'Bayshore':
        return <Bayshore />
      case 'Nazaara':
        return <Nazaara />
      case 'TripLaw':
        return <TripLaw />
      default:
        return projects[DescriptionJob] ? (
          <Project {...projects[DescriptionJob]} />
        ) : (
          <Butterfly />
        )
    }
  }
  const [DescriptionJob, setDescriptionJob] = useState('Booking')
  return (
    <div
      data-aos="fade-up"
      className="flex flex-col items-center justify-center py-24 space-y-12 bg-AAprimary"
    >
      {/* // ? Title "Where I've Worked" */}
      <section className="flex flex-row items-center">
        <div className="flex flex-row items-center">
          <ArrowIcon
            className={'flex-none h-4 md:h-6 w-4 md:w-5 text-AAsecondary'}
          />
          <span className="text-AAsecondary font-sans text-sm  sm:text-xl">
            {' '}
            02.
          </span>
        </div>

        <span className="text-gray-200 opacity-85 font-bold tracking-wider text-lg md:text-2xl px-3">
          Where I&apos;ve Worked
        </span>
        <div className="bg-gray-400 h-[0.2px] w-16 sm:w-44 md:w-80"></div>
      </section>
      {/* // ? Where I've Worked Content section */}
      <section
        className="flex flex-col md:flex-row md:space-x-4 space-y-4 md:space-y-0
      justify-center md:justify-center items-center md:items-start "
      >
        {/* // ? Left side of Where I've Worked, contains the bar and name of companies */}
        <CompaniesBar setDescriptionJob={setDescriptionJob} />
        {/* // ? Description for The job */}
        {GetDescription()}
      </section>
    </div>
  )
}

const ENTRIES = [
  { key: 'Booking', name: 'Booking System' },
  { key: 'Ecommerce', name: 'E-commerce Store' },
  { key: 'Butterfly', name: 'Butterfly V2.0' },
  { key: 'Swop', name: 'Swop V2.0' },
  { key: 'Bayshore', name: 'Bayshore V3.0' },
  { key: 'Nazaara', name: 'Nazaara' },
  { key: 'TripLaw', name: 'Trip Law' },
]
const STEP_Y = 44 // px between desktop buttons
const STEP_X = 128 // px between mobile buttons

const CompaniesBar = (props) => {
  const [active, setActive] = useState(0)
  return (
    <div
      id="WhereIhaveWorkedSection"
      className=" flex flex-col md:flex-row  w-screen lg:w-auto 
      overflow-auto scrollbar-hide md:overflow-hidden pb-4 md:pb-0 justify-start
       sm:justify-center items-start sm:items-center"
    >
      {/* // ? left bar Holder */}
      <div
        className=" hidden md:block bg-gray-500 relative h-0.5 w-34 md:w-0.5 translate-y-1
        rounded md:order-1 order-2  "
        style={{ height: ENTRIES.length * 42.4 }}
      >
        <motion.div
          animate={{ y: active * STEP_Y - 8 }}
          className={`absolute w-10 h-0.5 md:w-0.5 md:h-12 rounded bg-AAsecondary `}
        ></motion.div>
      </div>
      {/* // ? Names as buttons */}
      <div className="flex flex-col md:order-2 order-1 space-y-1 pl-8 md:pl-0 ">
        <div className="flex flex-row md:flex-col">
          {ENTRIES.map((e, i) => (
            <button
              key={e.key}
              onClick={() => {
                setActive(i)
                props.setDescriptionJob(e.key)
              }}
              className={`flex-none sm:text-sm text-xs text-center md:text-left  hover:text-AAsecondary
             hover:bg-ResumeButtonHover rounded  font-mono  
             py-3 md:pl-6 md:px-4 md:w-44 w-32 duration-500
             ${
               active === i
                 ? 'bg-ResumeButtonHover text-AAsecondary'
                 : 'text-gray-500'
             }`}
            >
              {e.name}
            </button>
          ))}
        </div>
        <div className="block md:hidden h-0.5 rounded bg-gray-500">
          <motion.div
            animate={{ x: active * STEP_X }}
            className="w-[128px] h-0.5 rounded bg-AAsecondary"
          ></motion.div>
        </div>
      </div>
    </div>
  )
}
