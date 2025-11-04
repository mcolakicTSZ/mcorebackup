import React from 'react';
import { X, ExternalLink, Calendar, Tag, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Project {
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  url?: string;
  caseStudy?: {
    challenge: string;
    solution: string;
    results: string[];
    technologies: string[];
    duration: string;
    team: string;
  };
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen || !project) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-in">
        {/* Header */}
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-white transition-all duration-300 shadow-lg"
            aria-label="Zatvori modal s detaljima projekta"
          >
            <X className="w-5 h-5" />
          </button>
          
          {/* Large Project Image */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-t-2xl">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-3xl font-bold text-gray-900">{project.title}</h2>
                {project.url && (
                  <a
                    href={project.url.startsWith('http') ? project.url : `https://${project.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg"
                    aria-label={`Posjeti web stranicu ${project.title} (otvara se u novom tabu)`}
                  >
                    <ExternalLink className="w-4 h-4" />
                    Posjeti Stranicu
                  </a>
                )}
              </div>

              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Case Study Section */}
              {project.caseStudy && (
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                    <Calendar className="w-6 h-6 text-purple-600 mr-3" />
                    Case Study
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Challenge */}
                    <div className="bg-gradient-to-br from-red-50 to-pink-50 rounded-xl p-6 border border-red-100">
                      <h4 className="text-lg font-bold text-red-900 mb-3 flex items-center">
                        <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                        Izazov
                      </h4>
                      <p className="text-red-800 leading-relaxed">{project.caseStudy.challenge}</p>
                    </div>
                    
                    {/* Solution */}
                    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100">
                      <h4 className="text-lg font-bold text-green-900 mb-3 flex items-center">
                        <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                        Rješenje
                      </h4>
                      <p className="text-green-800 leading-relaxed">{project.caseStudy.solution}</p>
                    </div>
                  </div>
                  
                  {/* Results */}
                  <div className="mt-6 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                    <h4 className="text-lg font-bold text-blue-900 mb-4 flex items-center">
                      <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
                      Rezultati
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {project.caseStudy.results.map((result, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-blue-800 text-sm font-medium">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Project Features */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Tag className="w-5 h-5 text-purple-600 mr-2" />
                  Ključne Značajke Projekta
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {project.tags.map((tag, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-white rounded-lg shadow-sm">
                      <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                      <span className="text-gray-700 font-medium">{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project Info */}
              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-purple-900 mb-4">Informacije o Projektu</h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="text-sm text-purple-700 font-medium mb-1">Kategorija</div>
                    <div className="text-purple-900 capitalize">
                      {project.category === 'e-commerce' ? 'E-commerce' : 
                       project.category === 'websites' ? 'Web Stranica' : 
                       project.category === 'applications' ? 'Web Aplikacija' : project.category}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-sm text-purple-700 font-medium mb-1">Status</div>
                    {(project as any).status === 'testing' ? (
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                        U Testnoj Produkciji
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        Aktivno
                      </div>
                    )}
                  </div>

                  {project.url && (
                    <div>
                      <div className="text-sm text-purple-700 font-medium mb-1">Web Adresa</div>
                      <a
                        href={project.url.startsWith('http') ? project.url : `https://${project.url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-600 hover:text-purple-700 underline break-all"
                      >
                        {project.url}
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Project Details */}
              {project.caseStudy && (
                <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-100">
                  <h3 className="text-lg font-bold text-purple-900 mb-4 flex items-center">
                    <Calendar className="w-5 h-5 text-purple-600 mr-2" />
                    Detalji Projekta
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                      <div className="text-sm text-purple-700 font-medium">Trajanje</div>
                      <div className="text-purple-900 font-semibold">{project.caseStudy.duration}</div>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
                      <div className="text-sm text-purple-700 font-medium">Tim</div>
                      <div className="text-purple-900 font-semibold text-sm">{project.caseStudy.team}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Technologies Used */}
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-green-900 mb-4">Korištene Tehnologije</h3>
                
                <div className="space-y-3">
                  {(project.caseStudy?.technologies || [
                    'React.js',
                    'TypeScript', 
                    'Tailwind CSS',
                    'Responsive Design',
                    'SEO Optimizacija',
                    'Performance Optimization'
                  ]).map((tech, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      <span className="text-green-800 text-sm font-medium">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>



              {/* Call to Action */}
              <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl p-6 text-white text-center">
                <h3 className="text-lg font-bold mb-3">Sviđa vam se ovaj projekt?</h3>
                <p className="text-purple-100 mb-4 text-sm">
                  Kontaktirajte nas za slični projekt za vašu tvrtku!
                </p>
                <button
                  onClick={() => {
                    onClose();
                    navigate('/contact');
                  }}
                  className="w-full px-4 py-2 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300"
                >
                  Zatražite Ponudu
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;