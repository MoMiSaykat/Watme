const projectsData = [
  {
    id: 1,
    title: "User Interface Design",
    description: "Crafting intuitive and visually appealing interfaces for web and mobile applications.",
    imageUrl: "/ui-design.jpg",
    link: "#",
  },
  {
    id: 2,
    title: "Brand Identity",
    description: "Creating cohesive brand identities that resonate with target audiences.",
    imageUrl: "/brand-identity.jpg",
    link: "#",
  },
  {
    id: 3,
    title: "Illustration",
    description: "Producing custom illustrations to enhance storytelling and visual communication.",
    imageUrl: "/illustration.jpg",
    link: "#",
  },
];

const reviewsData = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Marketing Director",
    review: "Watme transformed our brand identity and helped us connect with our audience in a meaningful way.",
    avatarUrl: "/avatar1.jpg",
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "Product Manager",
    review: "The user interface design provided by Watme was intuitive and visually stunning. Highly recommended!",
    avatarUrl: "/avatar2.jpg",
  },
  {
    id: 3,
    name: "Charlie Davis",
    role: "Creative Lead",
    review: "Watme's custom illustrations added a unique touch to our marketing materials, making them stand out.",
    avatarUrl: "/avatar3.jpg",
  },
];


const page = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <section className="bg-gray-700 py-20">
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-2xl">
          <h1 className="text-4xl font-bold">Welcome to watme!</h1>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Welcome to watme, your go-to platform for discovering and sharing amazing content. Explore a world of creativity and inspiration with us!
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <button className="rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 transition colors">Get Started</button>
            <button className="text-sm font-semibold leading-6 text-gray-900 hover:text-blue-600 transition colors">Learn More <span aria-hidden="true">→</span> </button>
          </div>
        </div>
        <img src="/favicon.png" alt="watme logo" className="animate-pulse w-32 h-32 mt-10" />
      </main>
      </section>
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h3 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Our Projects</h3>
            <p className="mt-2 text-lg leading-8 text-gray-600">Explore some of our recent projects that showcase our expertise and creativity.</p>
            </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project) => (
            <div key={project.id} className="bg-gray-100 rounded-lg overflow-hidden shadow-md">
              <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-2 text-gray-600">{project.description}</p>
                <a href={project.link} className="mt-6 inline-block text-blue-600 hover:text-blue-800 transition colors">Learn More</a>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-gray-50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h3 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">What Our Clients Say</h3>
          <p className="mt-2 text-lg leading-8 text-gray-600">Hear from our satisfied clients about their experience working with us.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviewsData.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm">
              <p className="text-gray-700">{review.review}</p>
              <div className="flex items-center gap-x-4">
                <img src={review.avatarUrl} alt={review.name} className="w-12 h-12 rounded-full bg-gray-50 object-cover" />
                <div>
                  <h4 className="text-sm font-semibold text-gray-900">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default page