function Hero(){
    return(
        <section className="hero">
            <div className="hero-text">
                <h1>Michael Jokich</h1>
                <p className="hero-title">Junior IoT Engineer</p>
                <p>
                    I build embedded IoT systems for sustainable agriculture that keep
                    working when sensors, networks or power don't.
                </p>
            </div>

            <img
                className="hero-photo"
                src="/images/headshot-square.webp"
                alt="Michael Jokich"
                width={600}
                height={600}
            />
        </section>
    );
}

export default Hero;