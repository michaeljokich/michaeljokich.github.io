function Hero(){
    return(
        <section className="hero">
            <div className="hero-text">
                <h1>Michael Jokich</h1>
                <p>Junior IoT engineer building edge-to-cloud systems</p>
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