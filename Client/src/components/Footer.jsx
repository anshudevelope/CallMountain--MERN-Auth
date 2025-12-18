import React from 'react'

const Footer = () => {
    return (
        <>
            {/* FOOTER */}
            <div className="bg-[#0b1d26] text-white font-serif">

                <footer className="px-8 md:px-24 py-16 border-t border-white/10">
                    <div className="grid md:grid-cols-3 gap-12 text-sm text-gray-400">
                        <div>
                            <h4 className="text-white mb-4">CALL MOUNTAIN</h4>
                            <p>Get out there & discover your next slope, mountain & destination.</p>
                        </div>
                        <div>
                            <h4 className="text-white mb-4">More on the Blog</h4>
                            <ul className="space-y-2">
                                <li>About</li>
                                <li>Stories</li>
                                <li>Equipment</li>
                                <li>Travel Guide </li>
                                <li>Want to hike?</li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white mb-4">More</h4>
                            <ul className="space-y-2">
                                <li>Our Team</li>
                                <li>Jobs</li>
                                <li>Press</li>
                            </ul>
                        </div>
                    </div>
                </footer>
                {/* Footer Note */}
                <div className="mt-10 pb-5 text-center text-xs text-gray-400">
                    © {new Date().getFullYear()} Call Mountain. All rights reserved.
                </div>

            </div>
        </>
    )
}

export default Footer
