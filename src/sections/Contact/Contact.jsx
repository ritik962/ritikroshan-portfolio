import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({ ...prevFormData, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    console.log("Form submitted Successfully", formData);
  };
  return (
    <section
      id="projects"
      className="min-h-screen max-w-7xl mx-auto flex flex-col  "
    >
      <div className=" flex-1 flex flex-col gap-8 w-[80%] max-w-3xl mx-auto  justify-center">
        <h1 className="dark:text-white text-center">Contact</h1>
        <form className="flex flex-col gap-8">
          <input
            onChange={handleInputChange}
            value={formData.name}
            name="name"
            className="dark:placeholder:text-neutral-500 dark:text-neutral-200 focus:outline-none px-4 py-2 rounded-2xl border-2 dark:border-neutral-700 border-neutral-300"
            type="text"
            placeholder="Name"
            required
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="dark:placeholder:text-neutral-500 dark:text-neutral-200 focus:outline-none px-4 py-2 rounded-2xl border-2 dark:border-neutral-700 border-neutral-300"
            type="email"
            placeholder="Email"
            required
          />
          <textarea
            value={formData.message}
            onChange={handleInputChange}
            name="message"
            rows={7}
            className="dark:placeholder:text-neutral-500 dark:text-neutral-200 focus:outline-none px-4 py-2 rounded-2xl border-2 dark:border-neutral-700 border-neutral-300"
            placeholder="Message"
            required
          ></textarea>
          <button
            onSubmit={handleFormSubmit}
            type="submit"
            className="max-w-48 self-center bg-blue-500 hover:bg-blue-600 shadow-lg shadow-neutral-300 dark:shadow-none text-lg cursor-pointer text-white dark:bg-white dark:hover:bg-neutral-100 font-bold dark:text-neutral-700 px-6 py-3 rounded-2xl transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
      <div className="py-12 font-roboto text-neutral-500 dark:text-neutral-200 text-center ">
        <p className="text-sm">Made with ❤️ by Ritik Roshan</p>
        <p className="text-sm">©2025 All rights reserved.</p>
      </div>
    </section>
  );
};

export default Contact;
