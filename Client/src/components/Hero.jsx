import { assets } from '../assets/assets'

const Hero = () => {
    return (
        <>
            <div className="bg-[#0b1d26] text-white font-serif">
                {/* HERO SECTION */}
                <section
                    className="min-h-screen pt-10 bg-cover bg-center flex flex-col"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(11,29,38,0.6), rgba(11,29,38,0.9)), url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee')",
                    }}
                >
                    {/* Hero Content */}
                    <div className="flex-1 flex items-center px-8 md:px-24">
                        <div className="max-w-2xl">
                            <p className="text-[#fbd784] tracking-widest text-sm mb-4">A HIKING GUIDE</p>
                            <h2 className="text-4xl md:text-6xl leading-tight mb-6">
                                Be Prepared For The <br /> Mountains And Beyond!
                            </h2>
                            <a href="#" className="inline-flex items-center gap-2 text-sm hover:text-[#fbd784]">
                                Check stories →
                            </a>
                        </div>
                    </div>
                </section>

                {/* CONTENT SECTIONS */}
                <section className="px-8 md:px-24 py-20 space-y-32">
                    {/* Section 01 */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-7xl opacity-10 font-bold">01</span>
                            <h3 className="text-3xl mb-4">What level of hiker are you?</h3>
                            <p className="text-gray-300 text-sm mb-4">
                                Determining what level of hiker you are can be an important tool when planning future hikes.
                            </p>
                            <a href="#" className="text-[#fbd784] text-sm">read more →</a>
                        </div>
                        <img
                            src={assets.hike}
                            alt="hiker"
                            className="rounded-lg"
                        />
                    </div>

                    {/* Section 02 */}
                    <div className="grid md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
                        <img
                            src={assets.hike1}
                            alt="gear"
                            className="rounded-lg"
                        />
                        <div>
                            <span className="text-7xl opacity-10 font-bold">02</span>
                            <h3 className="text-3xl mb-4">Picking the right Hiking Gear!</h3>
                            <p className="text-gray-300 text-sm mb-4">
                                The nice thing about beginning hiking is that you don’t really need special gear.
                            </p>
                            <a href="#" className="text-[#fbd784] text-sm">read more →</a>
                        </div>
                    </div>

                    {/* Section 03 */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="text-7xl opacity-10 font-bold">03</span>
                            <h3 className="text-3xl mb-4">Understand Your Map & Timing</h3>
                            <p className="text-gray-300 text-sm mb-4">
                                To start, print out the hiking guide and map. If it’s raining, throw them in a zip-lock bag.
                            </p>
                            <a href="#" className="text-[#fbd784] text-sm">read more →</a>
                        </div>
                        <img
                            src={assets.hike2}
                            alt="map"
                            className="rounded-lg"
                        />
                    </div>
                </section>
            </div>

        </>
    )
}

export default Hero
