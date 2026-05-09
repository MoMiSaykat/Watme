const projects = [
  { id: 1, name: 'E-commerce App', description: 'Online store built with React and Node.js' },
  { id: 2, name: 'Social Media', description: 'A place to connect with friends' },
];

const page = () => {
  return (
    <div className="p-8 max-w-3xl mx-auto text-center">
      <section className="mb-16 mt-10">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600">We'd love to hear from you! Please fill out the form below to get in touch.</p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
        <div className="bg-gray-800 p-6 rounded-xl w-full max-w-md mx-auto border border-gray-200">
          <p className="mb-2"><strong>Email:</strong> smominulislam1@gmail.com</p>
          <p className="mb-2"><strong>Phone:</strong> +8801716127421</p>
          <p><strong>Address:</strong> 123 Main Street, Dhaka, Bangladesh</p>
        </div>
      </section>
    </div>
  )
}

export default page