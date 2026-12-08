function About(){
    return(
        <section id="about">
            <h2>About</h2>
            <p>
                I'm Michael Jokich, a computer science graduate from Kennesaw State
                University with a minor in cybersecurity. I got into IoT because I like
                using technology to automate real work. It started with growing
                vegetables in my own garden, and most of what I build leans toward more
                sustainable agriculture.
            </p>
            <p>
                I like the point where software meets hardware. That means writing C++
                firmware for microcontrollers, contributing to PLC fail-safe code, moving
                sensor data over MQTT and ESP-NOW, and building the dashboards people use
                to run it all. Working in indoor agriculture taught me to design for
                failure first, with watchdogs, fallbacks and hard cutoffs, so a dead
                sensor or a dropped connection ends in a safe state.
            </p>
            <p>
                Away from the keyboard, I play guitar, go camping and fish. I'm looking
                for a junior IoT or embedded software role, and I'm open to relocating.
            </p>
        </section>
    );
}

export default About;
