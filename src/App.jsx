import { useState, lazy, Suspense } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ScrollToTop from './components/ui/scroll-top';
import { WhatsAppChat } from './components/ui/whatsup-chat';
import GoogleAnalytics from './components/GoogleAnalytics/GoogleAnalytics';
// Import critical components directly
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
// Import Home directly since it's likely the most visited page
import { Home } from './pages/home';
import MechanicalEngineeringPage from './pages/domain/mechanical/mechanicalmain';
import DesignEngineeringPage from './pages/domain/mechanical/design-engineering/design';
import ManufacturingQualityPage from './pages/domain/mechanical/manufacturing-quality/manufacturing';
import SimulationAnalysisPage from './pages/domain/mechanical/simulation-analysis/simulation-analysis';
import TurbulenceBCCalculator from './components/mech-tools/turbulence-calculator/turbulence-calculator';
import YplusCalculator from './components/mech-tools/y_plus_calculator/y_plus_calculator';
import MeshRefinementVisualizer from './components/mech-tools/mesh-refinement-level/mesh-refinement-level';
import ToolBox from './components/mech-tools/boundary-conditions-toolbox/condition-toolbox';
import MeshLayDictWizard from './components/mech-tools/mesh-layering/mesh-layering';
import ConvectionDiffusionSolver from './components/mech-tools/convection-diffusion/convection-diffusion';
import FreeWebinarPage from './pages/domain/mechanical/freewebinar/freewebinar';
import MechFinal from './pages/MechWebinar/MechCheckout/MechFinal';
// Lazy load other pages
const InstitutePage = lazy(() => import('./pages/institute'));
const BooksPage = lazy(() => import('./pages/books'));
const SitPage = lazy(() => import('./pages/sit') );
const AboutPage = lazy(() => import('./pages/aboutus/aboutmain'));
const ContactPage = lazy(() => import('./pages/contact'));
const CSEPage = lazy(() => import('./pages/domain/csepage'));
const FullStackPage = lazy(() => import('./pages/program/full-stack'));
const BootcampPage = lazy(() => import('./pages/bootcamp'));
const CretificationMain = lazy(() => import('./pages/cretification/CertificateMain'));
const Webinar = lazy(() => import('./pages/webinar/webinar'));
const CheckoutPage = lazy(() => import('./pages/checkout/checkout') );
const WebinarCheckoutPage = lazy(() => import('./pages/webinar/webinarCheckout/webinarCheckout'));
// legals
const Terms = lazy(() => import('./pages/legals/Terms&condition'));
const Privacy = lazy(() => import('./pages/legals/privacy&policy'));
const Refund = lazy(() => import('./pages/legals/refund'));
// Simple loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>
);

function App() {
  return (
    <>
     <BrowserRouter>
       <GoogleAnalytics/>
       <ScrollToTop/>
       <Header/>
       <Suspense fallback={<PageLoader />}>
         <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/institute' element={<InstitutePage/>}/>
            <Route path='/books' element={<BooksPage/>}/>
            <Route path='/about' element={<AboutPage/>}/>
            <Route path='/contact' element={<ContactPage/>}/>
            <Route path='/domains/cse' element={<CSEPage/>}/>
            <Route path='/programs/full-stack' element={<FullStackPage/>}/>
            <Route path='/bootcamp' element={<BootcampPage/>}/>
            <Route path='/certificate' element={<CretificationMain/>}/>
            <Route path='/cse/wise-session' element={<Webinar/>}/>
            <Route path='/institute/sit' element={<SitPage/>} />
            <Route path='/checkout' element={<CheckoutPage/>} />
            <Route path='/webinar/checkout' element={<WebinarCheckoutPage/>}/>
            <Route path='/terms&conditions' element={<Terms/>}/>
            <Route path='/privacy&policy' element={<Privacy/>}/>
            <Route path='/Refund&cancellation_policy' element={<Refund/>}/>
            <Route path='/mechanicalmain' element={<MechanicalEngineeringPage/>}/>
            <Route path='/mechanical/design' element={<DesignEngineeringPage/>}/>
            <Route path='/mechanical/manufacturing' element={<ManufacturingQualityPage/>}/>
            <Route path='/mechanical/simulation' element={<SimulationAnalysisPage/>}/>
            <Route path='/mechanical/freewebinar' element={<FreeWebinarPage/>}/>
            <Route path='/cfd-tools/turbulence-calculator' element={<TurbulenceBCCalculator/>}/>
            <Route path='/cfd-tools/y-plus-calculator' element={<YplusCalculator/>}/>
            <Route path='/cfd-tools/mesh-refinement' element={<MeshRefinementVisualizer/>}/>
            <Route path='/cfd-tools/toolbox' element={<ToolBox/>}/>
            <Route path='/cfd-tools/mesh-layer-calculator' element={<MeshLayDictWizard/>}/>
            <Route path='/cfd-tools/convection-diffusion-solver' element={<ConvectionDiffusionSolver/>}/>
            <Route path='/mechanical/bootcamp' element={<MechFinal/>}/>
         </Routes>
       </Suspense>
       <WhatsAppChat/>
       <Footer/>
     </BrowserRouter> 
    </>
  )
}

export default App