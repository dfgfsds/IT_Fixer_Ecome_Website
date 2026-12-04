import Link from "next/link";
export default function AboutSection() {
    return (
        <section className="about-section-2 about-section-21 fix">
            <div className="about-shape-1">
                <img src="assets/img/home-2/about/about-shape-1.png" alt="img" />
            </div>
            <div className="container">
                <div className="about-wrapper-2">
                    <div className="row g-lg-4 align-items-center">
                        <div className="col-lg-6">
                            <div className="about-iamge">
                                <img src="assets/img/home-2/about/aout-01.jpg" alt="img" />
                                <div className="line-shape">
                                    <img src="assets/img/home-2/about/line-shape.png" alt="img" />
                                </div>
                                <div className="text-shape">
                                    <img src="assets/img/home-2/about/text-shape.png" alt="img" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="about-content">
                                <div className="section-title mb-0">
                                    <h5 className="subtitle text-uppercase tx-subTitle">Build Your Dream Gaming &amp; Custom PC Build In Chennai</h5>
                                    <h2 className="tx-title sec_title">
                                        High-Performance Gaming PCs, Streaming PCs &amp; Editing PCs
                                    </h2>
                                </div>
                                <p className="about-text">
                                    IT Fixer is a Gaming PC Shop in Chennai offering custom gaming desktops, streaming PCs, editing workstations, gaming laptops and creator systems. Whether you play competitive games, create YouTube videos, livestream content or work with professional editing software, our team helps you select a configuration that matches your workload and performance expectations.
                                </p>
                                <p className=" mt-2">
                                    Our experienced team provides expert guidance on selecting and customizing PCs, helping you find the right configuration that balances performance, reliability and budget.
                                </p>


                                <div className="counter-wrap-2">
                                    <div className="counter-item-2">
                                        <h2>
                                            <span className="gt-count">500</span> +
                                        </h2>
                                        <p> Builds</p>
                                    </div>
                                    <div className="counter-item-2">
                                        <h2>
                                            <span className="gt-count">320</span> +
                                        </h2>
                                        <p>Systems</p>
                                    </div>
                                    <div className="counter-item-2">
                                        <h2>
                                            <span className="gt-count">150</span> +
                                        </h2>
                                        <p>Gamers </p>
                                    </div>
                                    <div className="counter-item-2 style-2">
                                        <h2>
                                            <span className="gt-count">99</span> %
                                        </h2>
                                        <p> Satisfaction</p>
                                    </div>
                                </div>
                                <Link href="/about" className="theme-btn style-2">
                                    <span className="left-line"></span>
                                    About More Us
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M9.41099 8.46917L1.88219 16L0 14.1166L7.53013 6.58846L0.941096 0H16V15.0576L9.41099 8.46917Z" fill="#0B0E13"></path>
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}