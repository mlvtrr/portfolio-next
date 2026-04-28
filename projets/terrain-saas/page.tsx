'use client'

import { motion } from 'framer-motion'
import { CheckCircle, ArrowRight, Users, FileText, Camera, PenTool, LayoutDashboard, TrendingUp, Star, ChevronRight } from 'lucide-react'

export default function TerrainLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <span className="text-xl font-bold text-slate-900">Terrain</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#fonctionnalités" className="text-slate-600 hover:text-slate-900 transition">Fonctionnalités</a>
              <a href="#comment-ca-marche" className="text-slate-600 hover:text-slate-900 transition">Comment ça marche</a>
              <a href="#tarifs" className="text-slate-600 hover:text-slate-900 transition">Tarifs</a>
              <a href="#faq" className="text-slate-600 hover:text-slate-900 transition">FAQ</a>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-slate-600 hover:text-slate-900 transition">Voir la démo</button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                Essai gratuit
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold text-slate-900 mb-6"
          >
            Gérez vos chantiers, devis et factures simplement
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 mb-8 max-w-3xl mx-auto"
          >
            Vous perdez du temps avec des outils qui ne sont pas faits pour vous.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition flex items-center justify-center">
              Commencer gratuitement
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="bg-slate-100 text-slate-900 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-slate-200 transition">
              Voir la démo
            </button>
          </motion.div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Un seul outil pour tout gérer. Enfin.</h2>
            <p className="text-xl text-slate-600">Tout ce dont vous avez besoin. Rien de superflu.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-red-600 text-sm">×</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Devis sur papier ou Excel, jamais au bon format</h3>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-red-600 text-sm">×</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Photos de chantier éparpillées sur 3 téléphones</h3>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-red-600 text-sm">×</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Signatures papier, documents perdus, preuves absentes</h3>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-red-600 text-sm">×</span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Facturation décalée, trésorerie tendue</h3>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Devis professionnels en 2 minutes</h3>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Photos avant/après liées au chantier</h3>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Signature électronique sur place</h3>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Tous vos chantiers sur un tableau de bord</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="fonctionnalités" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Tout ce dont vous avez besoin. Rien de superflu.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:shadow-lg transition">
              <FileText className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Devis professionnels en 2 minutes</h3>
              <p className="text-slate-600">Créez des devis personnalisés avec votre logo, conditions générales et mentions légales.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:shadow-lg transition">
              <Camera className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Photos avant/après liées au chantier</h3>
              <p className="text-slate-600">Prenez des photos directement depuis l'application et associez-les automatiquement au bon chantier.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:shadow-lg transition">
              <PenTool className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Signature électronique sur place</h3>
              <p className="text-slate-600">Faites signer vos clients et fournisseurs directement sur smartphone ou tablette.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:shadow-lg transition">
              <LayoutDashboard className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Tous vos chantiers sur un tableau de bord</h3>
              <p className="text-slate-600">Visualisez l'état de tous vos chantiers en un coup d'œil et suivez leur progression.</p>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-200 hover:shadow-lg transition">
              <TrendingUp className="w-12 h-12 text-blue-600 mb-4" />
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Rapports d'intervention automatiques</h3>
              <p className="text-slate-600">Générez automatiquement des rapports détaillés pour chaque intervention réalisée.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="comment-ca-marche" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Opérationnel en 3 étapes</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Créez votre compte</h3>
              <p className="text-slate-600">Inscrivez-vous en moins de 2 minutes et accédez immédiatement à votre tableau de bord.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Ajoutez vos prestations</h3>
              <p className="text-slate-600">Configurez vos services, tarifs et modèles de documents en quelques clics.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">Gérez vos chantiers</h3>
              <p className="text-slate-600">Créez des devis, suivez vos interventions et facturez facilement vos clients.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Target audience */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Conçu pour les professionnels du terrain</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-slate-900">Entreprises de nettoyage</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-slate-900">Artisans et entreprises du BTP</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-slate-900">Services à domicile</h3>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 text-center">
              <Users className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-slate-900">Gestionnaires d'immeubles et syndics</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Ils gèrent leurs chantiers avec Terrain</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl border border-slate-200">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 mb-4">"Terrain a révolutionné ma façon de gérer mes chantiers. Plus de papier, tout est digital et accessible partout."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-slate-200 rounded-full mr-3"></div>
                <div>
                  <div className="font-semibold text-slate-900">Marc Dubois</div>
                  <div className="text-sm text-slate-600">Artisan plombier</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-200">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 mb-4">"Le gain de temps est considérable. Je peux créer un devis sur place et le faire signer immédiatement par le client."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-slate-200 rounded-full mr-3"></div>
                <div>
                  <div className="font-semibold text-slate-900">Sophie Martin</div>
                  <div className="text-sm text-slate-600">Entreprise de nettoyage</div>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-200">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-slate-600 mb-4">"Interface intuitive, fonctionnalités complètes. Exactement ce qu'il nous fallait pour gérer notre activité."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-slate-200 rounded-full mr-3"></div>
                <div>
                  <div className="font-semibold text-slate-900">Thomas Bernard</div>
                  <div className="text-sm text-slate-600">Électricien indépendant</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="tarifs" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Des tarifs simples, sans surprise</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Solo</h3>
              <div className="text-4xl font-bold text-slate-900 mb-4">29€<span className="text-lg text-slate-600">/mois</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-slate-600">Jusqu'à 10 chantiers/mois</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-slate-600">Devis et factures illimités</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-slate-600">Application mobile</span>
                </li>
              </ul>
              <button className="w-full bg-slate-100 text-slate-900 py-3 rounded-lg font-semibold hover:bg-slate-200 transition">
                Essayer gratuitement
              </button>
            </div>
            <div className="bg-blue-600 p-8 rounded-xl text-white relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Plus populaire
              </div>
              <h3 className="text-2xl font-bold mb-2">Équipe</h3>
              <div className="text-4xl font-bold mb-4">59€<span className="text-lg opacity-80">/mois</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-white mr-2" />
                  <span>Chantiers illimités</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-white mr-2" />
                  <span>Jusqu'à 5 utilisateurs</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-white mr-2" />
                  <span>Rapports avancés</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-white mr-2" />
                  <span>Support prioritaire</span>
                </li>
              </ul>
              <button className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold hover:bg-slate-100 transition">
                Essayer gratuitement
              </button>
            </div>
            <div className="bg-white p-8 rounded-xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Pro</h3>
              <div className="text-4xl font-bold text-slate-900 mb-4">99€<span className="text-lg text-slate-600">/mois</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-slate-600">Utilisateurs illimités</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-slate-600">API personnalisée</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-slate-600">Intégrations sur mesure</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-slate-600">Manager dédié</span>
                </li>
              </ul>
              <button className="w-full bg-slate-100 text-slate-900 py-3 rounded-lg font-semibold hover:bg-slate-200 transition">
                Contacter le commercial
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Prêt à simplifier votre quotidien ?</h2>
          <p className="text-xl opacity-90 mb-8">Rejoignez des centaines d'artisans qui gagnent du temps avec Terrain.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-slate-100 transition flex items-center justify-center">
              Commencer gratuitement
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-blue-600 transition">
              Voir la démo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">T</span>
                </div>
                <span className="text-xl font-bold">Terrain</span>
              </div>
              <p className="text-slate-400">La solution tout-en-un pour les professionnels du terrain.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produit</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Fonctionnalités</a></li>
                <li><a href="#" className="hover:text-white transition">Tarifs</a></li>
                <li><a href="#" className="hover:text-white transition">Démo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Ressources</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">À propos</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Mentions légales</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2024 Terrain. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
