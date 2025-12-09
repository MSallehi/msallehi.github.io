import React from 'react';
import resumeData from '../data/resume.json';

const Education = () => {
  const education = resumeData.education;
  const certificates = resumeData.certificates;

  return (
    <section id="education" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="section-title">تحصیلات و گواهینامه‌ها</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">تحصیلات</h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="card">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center ml-4 flex-shrink-0">
                      <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path d="M12 14l9-5-9-5-9 5 9 5z" />
                        <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                      </svg>
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-lg font-bold text-gray-800">{edu.degree}</h4>
                      <p className="text-purple-600 font-medium">{edu.institution}</p>
                      <p className="text-gray-500 text-sm">{edu.location}</p>
                      <div className="flex items-center mt-2">
                        <span className="text-sm text-gray-600">دوره:</span>
                        <span className="text-sm font-medium mr-2">{edu.period}</span>
                      </div>
                      {edu.gpa && (
                        <div className="flex items-center mt-1">
                          <span className="text-sm text-gray-600">معدل:</span>
                          <span className="text-sm font-medium mr-2">{edu.gpa}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certificates */}
          <div>
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">دوره‌ها و گواهینامه‌ها</h3>
            <div className="space-y-4">
              {certificates.map((cert, index) => (
                <div key={index} className="card">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center ml-4 flex-shrink-0">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-grow">
                      <h4 className="text-lg font-bold text-gray-800">{cert.name}</h4>
                      <p className="text-blue-600 font-medium">{cert.institution}</p>
                      {cert.date && (
                        <p className="text-gray-500 text-sm mt-1">{cert.date}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Honors */}
        {resumeData.honors && resumeData.honors.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6 text-center text-gray-800">افتخارات</h3>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {resumeData.honors.map((honor, index) => (
                <div key={index} className="card">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center ml-4 flex-shrink-0">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800">{honor.title}</h4>
                      <p className="text-gray-500 text-sm">{honor.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Education;