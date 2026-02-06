export default function Services() {
    const services = [
        {
            name: 'Web design',
            icon: './assets/web-icon.png',
            description: 'Web design is the process of creating visually appealing and functional websites, focusing on layout, colors, typography, and user experience (UX) to make them easy to navigate, engaging, and accessible across all devices...',
            link: 'https://www.google.com/search?q=web+design&oq=Web+design&gs_lcrp=EgZjaHJvbWUqCggAEAAYsQMYgAQyCggAEAAYsQMYgAQyBwgBEAAYgAQyBwgCEAAYgAQyBwgDEAAYgAQyBwgEEAAYgAQyBwgFEAAYgAQyBggGEEUYPDIGCAcQRRg80gEHMjk0ajBqN6gCALACAA&sourceid=chrome&ie=UTF-8',
        },
        {
            name: 'Mobile app',
            icon: './assets/mobile-icon.png',
            description: 'a brief, compelling summary (around 80 characters) that quickly tells users what your app does, focusing on key benefits and features to grab attention on app stores and entice downloads, highlighting its core...',
            link: 'https://www.google.com/search?q=Mobile+app%0D%0A&sca_esv=591f49c5cb9ac867&sxsrf=ANbL-n4y72jCc0nYFDMvVMkNhoHQONuOgg%3A1769094931534&ei=Ez9yaaSvINyOseMPhLvk0Qk&ved=0ahUKEwjkhN-XuJ-SAxVcR2wGHYQdOZoQ4dUDCBE&uact=5&oq=Mobile+app%0D%0A&gs_lp=Egxnd3Mtd2l6LXNlcnAiC01vYmlsZSBhcHAKSABQAFgAcAB4AJABAJgBAKABAKoBALgBA8gBAPgBAvgBAZgCAKACAJgDAJIHAKAHALIHALgHAMIHAMgHAIAIAA&sclient=gws-wiz-serp',
        },
        {
            name: 'UI/ UX design',
            icon: './assets/ui-icon.png',
            description: 'UI/UX design creates user-friendly, aesthetically pleasing digital products by combining User Experience (UX) design (how it works/feels) with User Interface (UI) design...',
            link: 'https://www.google.com/search?q=UI%2F+UX+design&sca_esv=591f49c5cb9ac867&sxsrf=ANbL-n5ifM_HE3XGl0QzDgoNEMZvZYwc2w%3A1769095005199&ei=XT9yaaj6C5LhseMPsvj4kAg&ved=0ahUKEwjonO-6uJ-SAxWScGwGHTI8HoIQ4dUDCBE&uact=5&oq=UI%2F+UX+design&gs_lp=Egxnd3Mtd2l6LXNlcnAiDVVJLyBVWCBkZXNpZ24yCxAAGIAEGJECGIoFMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIGEAAYFhgeMgYQABgWGB4yBhAAGBYYHjIGEAAYFhgeMgYQABgWGB5IoQpQAFgAcAB4AZABAJgBtwGgAbcBqgEDMC4xuAEDyAEA-AEC-AEBmAIBoAK8AZgDAJIHAzAuMaAHsQayBwMwLjG4B7wBwgcDMi0xyAcEgAgA&sclient=gws-wiz-serp',
        },
        {
            name: 'Graphics design',
            icon: './assets/graphics-icon.png',
            description: 'Graphic design is the art and practice of planning and projecting ideas and experiences with visual and textual content. It serves as a bridge between a message and its audience, using visual communication to solve problems or evoke specific emotional responses....',
            link: 'https://www.google.com/search?q=Graphics+design&sca_esv=591f49c5cb9ac867&sxsrf=ANbL-n7RHEwzOQWsxCQdGww3GzIJ7o0QLg%3A1769095285309&ei=dUByabrBEreUnesPto2CWA&ved=0ahUKEwj6z7fAuZ-SAxU3SmcHHbaGAAsQ4dUDCBE&uact=5&oq=Graphics+design&gs_lp=Egxnd3Mtd2l6LXNlcnAiD0dyYXBoaWNzIGRlc2lnbjIEECMYJzINEAAYgAQYsQMYQxiKBTIKEAAYgAQYQxiKBTILEAAYgAQYkQIYigUyBRAAGIAEMgUQABiABDIFEAAYgAQyBRAAGIAEMgUQABiABDIFEAAYgARImQdQnQVYnQVwAXgBkAEAmAG6AaABugGqAQMwLjG4AQPIAQD4AQGYAgKgAsIBwgIKEAAYsAMY1gQYR5gDAIgGAZAGCJIHAzEuMaAH3AayBwMwLjG4B78BwgcFMC4xLjHIBwWACAA&sclient=gws-wiz-serp',
        }
    ];
    return (
        <div id="services" className="w-full px-[12%] py-10 scroll-mt-20">
            <h4 className="text-center mb-2 text-lg font-outfit">What i offer</h4>
            <h2 className="text-center text-5xl font-outfit">My services</h2>
            <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-outfit">I am a AI developer from Sherpur, Bogura, Bangladesh with 2 years of experience in multiple companies like GreatStack, Play Store and Apple.</p>

            <div className="grid grid-cols-auto gap-6 my-10">
                {services.map((service) => (
                    <div key={service.name} className="border border-gray-300 dark:border-white/30 rounded-lg px-8 py-12 hover:shadow-black cursor-pointer hover:bg-lightHover hover:-translate-y-1 duration-500 dark:hover:bg-darkHover dark:hover:shadow-white">
                        <img src={service.icon} alt="" className="w-10" />
                        <h3 className="text-lg my-4 text-gray-700 dark:text-white">{service.name}</h3>
                        <p className="text-sm text-gray-600 leading-5 dark:text-white/80">{service.description}</p>
                        <a href={service.link} className="flex items-center gap-2 text-sm mt-5">Read more <img src="./assets/right-arrow.png" alt="" className="w-4" /></a>
                    </div>
                ))}
            </div>
        </div>
    )
}