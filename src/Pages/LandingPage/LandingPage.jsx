import Navbar from '../../components/Navbar/Navbar'
import HeroSection from '../../sections/HeroSection/HeroSection'
import BankSupportSection from '../../sections/BankSupportSection/BankSupportSection'
import Destinations from '../../sections/DestinationsSection/Destinations'
import DailySync from '../../sections/DailySyncSection/DailySync'
import BuiltForYou from '../../sections/BuiltForYouSection/BuiltForYou'
import GoogleSheetsIntegration from '../../sections/GoogleSheetsIntegration/GoogleSheetsIntegration'
import Feedback from '../../sections/Feedback/Feedback'
import HowItWorks from '../../sections/HowItWorksSection/HowItWorks'
import Pricing from '../../sections/PricingSection/Pricing'
import FAQ from '../../sections/FAQSection/FAQ'
import Footer from '../../components/Footer/Footer'
import HelpWidget from '../../components/HelpWidget/HelpWidget'
import ReviewNotification from '../../components/ReviewNotification/ReviewNotification'
function LandingPage(){
    return (
    <>
      <Navbar></Navbar>
      <HeroSection></HeroSection>
      <BankSupportSection></BankSupportSection>
      <Destinations></Destinations>
      <DailySync></DailySync>
      <BuiltForYou></BuiltForYou>
      <GoogleSheetsIntegration></GoogleSheetsIntegration>
      <Feedback></Feedback>
      <HowItWorks></HowItWorks>
      <Pricing></Pricing>
      <FAQ></FAQ>
      <Footer></Footer>
      <HelpWidget />
      <ReviewNotification></ReviewNotification>
    </>
  );
}

export default LandingPage;