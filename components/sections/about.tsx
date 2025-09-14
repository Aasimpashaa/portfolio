'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Mail, Phone, Globe } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, label: 'Location', value: 'Bengaluru, India' },
  { icon: Mail, label: 'Email', value: 'aasimafsarpasha@gmail.com', link: 'mailto:aasimafsarpasha@gmail.com' },
  { icon: Phone, label: 'Phone', value: '+91 9886570513', link: 'tel:+919886570513' },
  { icon: Globe, label: 'Languages', value: 'English, Kannada, Hindi' },
];

export function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="about" className="py-20 bg-muted/50" ref={ref}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12"
          >
            <Card className="p-8">
              <CardContent className="p-0">
                <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                  I'm studying AI & ML at SJB Institute of Technology (2022–2026). I enjoy building end-to-end ML projects — from sensor data collection to model deployment and dashboards. I'm proficient in Python and familiar with frameworks like TensorFlow and OpenCV.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  I'm open to internships and collaboration opportunities where I can apply my skills in artificial intelligence and machine learning to solve real-world problems.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ y: 50, opacity: 0 }}
                animate={inView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                  <CardContent className="p-0 flex items-center gap-4">
                    <div className="p-3 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg">
                      <info.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                        {info.label}
                      </h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-lg font-medium hover:text-blue-600 transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-lg font-medium">{info.value}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : { y: 50, opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-12"
          >
            <Card className="p-8">
              <CardContent className="p-0">
                <h3 className="text-xl font-semibold mb-4">Interests & Hobbies</h3>
                <div className="flex flex-wrap gap-3">
                  {['Driving', 'Programming', 'Travelling'].map((interest) => (
                    <span
                      key={interest}
                      className="px-4 py-2 bg-gradient-to-r from-blue-600/10 to-teal-600/10 rounded-full text-sm font-medium border border-blue-200 dark:border-blue-800"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}