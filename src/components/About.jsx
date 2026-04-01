import { useState } from "react";

import { motion } from "framer-motion";

export default function Contact(){

    const [formData,setFormData]=useState({

        name:"",

        email:"",

        message:"",

    });

    const [status,setStatus]=useState("");

 

    const handleChange=(e)=>{

        setFormData({

            ...formData,

            [e.target.name]:e.target.value,

        });

    }

    const handleSubmit=(e)=>{

        e.preventDefault(); 

        setStatus("Sending...");

 

        setTimeout(()=>{

            setStatus("Message sent successfully!");

            setFormData({

                name:"",

                email:"",

                message:"",

            });

        }, 2000);

    }

 

    return(

        <section id="contact" className="py-20 bg-gray-100 dark:bg-gray-900">

            <div className="max-w-4xl mx-auto px-6">

                <div className="text-center mb-16">

                    <motion.h2

                    initial={{opacity:0,y:50}}

                    whileInView={{opacity:1,y:0}}

                    className="text-4xl md:text-5xl  font-bold mb-4">

                       Let's Work Together

                    </motion.h2>

                    <motion.p

                    initial={{opacity:0}}

                    whileInView={{opacity:1}}

                    transition={{delay:0.2}}

                    className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">

                        Have a project in mind? I'm always open to new opportunities and collaborations. 

                        Feel free to reach out and let's create something amazing together!

                    </motion.p>

                </div>

                <div className="grid md:grid-cols-5 gap-13 items-center">

                    <motion.div

                    initial={{opacity:0,x:-50}}

                    whileInView={{opacity:1,x:0}}

                    className="md:col-span-2 space-y-8">

                        <div className="space-y-6">

                            <div className="flex items-center gap-4">

                                <div className="w-12 h-12 bg-cyan-100 dark:cyan-900/50 rounded-xl flex items-center justify-center text-2xl">

                                </div>

                                <div>

                                    <p className="font-medium">Email</p>

                                    <a href="mailto:richu@gmail.com" className="text-cyan-600 hover:underline">

                                        richu@gmail.com

                                    </a>

                                </div>

                                </div>

                                <div className="flex items-center gap-4">

                                <div className="w-12 h-12 bg-green-100 dark:green-900/50 rounded-xl flex items-center justify-center text-2xl">

                                   

                                </div>

                                <div>

                                    <p className="font-medium">Location</p>

                                    <p className="text-green-600">

                                        New York, USA

                                    </p>

                                    

                                </div>

                            </div>

                        </div>

                    </motion.div>

                    <motion.div 

                    initial={{opacity:0,x:50}}

                    whileInView={{opacity:1,x:0}}

                    className="md:col-span-3">  

                        <form onSubmit={handleSubmit} className="space-y-6 bg-white dak:bg-gray-600 p-8 rounded-xl shadow-xl">

                            <div className="grid md:grid-cols-2 gap-6">

                                <div>

                                    <label className="block text-sm font-medium mb-2" htmlFor="name">Name</label>

                                    <input

                                        type="text"

                                        id="name"

                                        name="name"

                                        value={formData.name}

                                        onChange={handleChange}

                                        className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:border-cyan-500 transition-colors"    

                                        placeholder="Your Name"

                                    />

                                </div>

                                  <div>

                                    <label className="block text-sm font-medium mb-2" htmlFor="email">Email Address</label>

                                    <input

                                        type="email"

                                        id="email"

                                        name="email"

                                        value={formData.email}

                                        onChange={handleChange}

                                        className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:border-cyan-500 transition-colors"    

                                        placeholder="Your@example.com"

                                    />

                                </div>

                            </div>

                              <div>

                                    <label className="block text-sm font-medium mb-2" htmlFor="msg">Your Message</label>

                                    <textarea

                                       name="message"

                                       id="msg"

                                       required

                                        rows={6}

                                        value={formData.msg}

                                        onChange={handleChange}

                                        className="w-full px-5 py-4 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl focus:outline-none focus:border-cyan-500 transition-colors"    

                                        placeholder="Your Message"

                                    />

                                </div>

                                <motion.button

                                whileHover={{scale:1.05}}

                                whileTap={{scale:0.95}}

                                type="submit"

                                    className="w-full py-4 bg-cyan-600 hover:bg-cyan-700 text-white font-semibold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2"

                                     >

                                     Send Message

                                     <span>→</span>

                                </motion.button>     

                                {status && (

                                <p className={`text-center text-sm ${status.includes("success") ? "text-green-600" : "text-cyan-600"}`}>

                                     {status}

                                        </p>

                                    )}

                                 </form>      

                          </motion.div>                 

            </div>

           </div>

        </section>

    )

}