import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import useBodyBackground from '../hooks/useBodyBackground'

import Main from '../sections/Main'
import Stats from '../sections/Stats'
import AboutValues from '../sections/AboutValues'
import Trajectory from '../sections/Trajectory'
import AboutMe from '../sections/AboutMe'
import Competencias from '../sections/Competencias'
import Experience from '../sections/Experience'
import Contact from '../sections/Contact'

export default function Home() {
    useBodyBackground('#050D1A')

    return (
        <main className='w-full h-full'>
            <Navbar className='bg-transparent' />
            <Main />
            <Stats />
            <AboutValues />
            <Trajectory />
            <AboutMe />
            <Competencias />
            <Experience />
            <Contact />
            <Footer />
        </main>
    )
}
