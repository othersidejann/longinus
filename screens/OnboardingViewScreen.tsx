import React from "react";
import * as Icons from "lucide-react";

export interface OnboardingViewScreenProps {
  state: string;
}

// --- Styles ---
const orbStyles = `
  /* Sapphire Crystal Orb - Static version for Onboarding */
  .orb-crystal-sapphire {
    background: conic-gradient(
      from 45deg,
      #5B9BC9 0deg,
      #4A7A9C 45deg,
      #2E5A7C 90deg,
      #1E3D54 135deg,
      #15293B 180deg,
      #1E3D54 225deg,
      #2E5A7C 270deg,
      #4A7A9C 315deg,
      #5B9BC9 360deg
    );
    box-shadow: 
      0 0 24px rgba(46, 90, 124, 0.4),
      inset 0 2px 4px rgba(255, 255, 255, 0.2);
  }
`;

/**
 * States:
 * - stepWelcome: The first screen displaying value proposition.
 * - stepAiSetup: Prompting user to configure AI endpoint.
 * - stepDataSources: Instructions for browser extension.
 * - stepComplete: Final confirmation screen.
 */
const OnboardingViewScreen: React.FC<OnboardingViewScreenProps> = ({ state }) => {
  // --- Sub-Components ---

  const renderStepIndicator = (currentStep: number) => (
    <div className="flex justify-center gap-2 mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div
          key={step}
          className={`h-1.5 rounded-full transition-all duration-300 ${
            step === currentStep ? "w-8 bg-[#2E5A7C]" : "w-2 bg-[#E8E4DF]"
          }`}
        />
      ))}
    </div>
  );

  const renderWelcomeStep = () => (
    <div className="flex flex-col items-center text-center px-8">
      <div className="w-64 h-64 mb-8 relative">
         <img 
           src="./images/moleskine-notebook.jpg" 
           alt="A close up of a warm textured Moleskine notebook open on a wooden table with a pen" 
           data-context="Welcome screen hero image"
           className="w-full h-full object-cover rounded-3xl shadow-[0_12px_24px_rgba(0,0,0,0.1)]"
         />
         <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-[#C46B4A] rounded-full flex items-center justify-center text-white shadow-lg">
           <Icons.Sparkles className="w-10 h-10" />
         </div>
      </div>
      
      <h1 className="font-['Fraunces'] text-4xl font-bold text-[#2C2825] mb-4 leading-tight">
        Your Second Brain,<br />Analog Style.
      </h1>
      
      <p className="font-['Source_Sans_3'] text-[#7A7470] text-lg leading-relaxed mb-12 max-w-sm">
        Longinus unifies your digital chaos into a warm, personal notebook. Powered by AI, designed for focus.
      </p>

      <button className="bg-[#2E5A7C] text-white px-10 py-4 rounded-full font-semibold text-lg shadow-[0_8px_20px_rgba(46,90,124,0.3)] hover:bg-[#1E3D54] transition-transform active:scale-95 flex items-center gap-3">
        Get Started <Icons.ArrowRight className="w-5 h-5" />
      </button>
      
      <p className="mt-6 text-xs text-[#A39E99]">Private by default. Local-first options available.</p>
    </div>
  );

  const renderAiSetupStep = () => (
    <div className="flex flex-col items-center text-center px-8">
      <style>{orbStyles}</style>
      <div className="w-20 h-20 rounded-full orb-crystal-sapphire mb-6" />
      
      <h2 className="font-['Fraunces'] text-3xl font-bold text-[#2C2825] mb-4">
        Connect Your Mind
      </h2>
      
      <p className="font-['Source_Sans_3'] text-[#7A7470] mb-6 max-w-sm">
        Choose your AI provider. Use OpenAI, or run a local model for complete privacy.
      </p>

      <div className="w-full max-w-sm space-y-3 mb-6">
        <div className="bg-[#FFFFFF] p-4 rounded-xl border-2 border-[#2E5A7C] shadow-sm flex items-center gap-4 cursor-pointer">
          <Icons.Zap className="w-6 h-6 text-[#C46B4A]" />
          <div className="text-left flex-1">
            <p className="font-bold text-[#2C2825]">Cloud (Recommended)</p>
            <p className="text-xs text-[#7A7470]">GPT-4 / Claude 3</p>
          </div>
          <Icons.CheckCircle className="w-6 h-6 text-[#2E5A7C]" />
        </div>
        
        <div className="bg-[#FFFFFF] p-4 rounded-xl border border-[#E8E4DF] flex items-center gap-4 cursor-pointer hover:border-[#7A7470]">
          <Icons.HardDrive className="w-6 h-6 text-[#7A7470]" />
          <div className="text-left flex-1">
            <p className="font-bold text-[#2C2825]">Local / Private</p>
            <p className="text-xs text-[#7A7470]">Ollama / LM Studio</p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-sm space-y-3 mb-8">
        <div className="text-left">
          <label className="text-xs font-semibold text-[#2C2825] mb-1 block">Endpoint URL</label>
          <input 
            type="text" 
            placeholder="https://api.openai.com/v1" 
            className="w-full px-4 py-3 rounded-lg border border-[#E8E4DF] bg-white text-sm text-[#2C2825] placeholder-[#A39E99] focus:outline-none focus:border-[#2E5A7C]"
          />
        </div>
        <div className="text-left">
          <label className="text-xs font-semibold text-[#2C2825] mb-1 block">API Key</label>
          <input 
            type="password" 
            placeholder="sk-..." 
            className="w-full px-4 py-3 rounded-lg border border-[#E8E4DF] bg-white text-sm text-[#2C2825] placeholder-[#A39E99] focus:outline-none focus:border-[#2E5A7C]"
          />
        </div>
        <p className="text-xs text-[#7A7470] text-left">
          <Icons.Lock className="w-3 h-3 inline mr-1" />
          Your key is stored locally and never shared with third parties.
        </p>
      </div>

      <button className="bg-[#2E5A7C] text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-[#1E3D54] w-full max-w-sm">
        Continue
      </button>
    </div>
  );

  const renderDataSourcesStep = () => (
    <div className="flex flex-col items-center text-center px-8">
      <div className="w-20 h-20 rounded-full orb-crystal-sapphire mb-6" />
      
      <h2 className="font-['Fraunces'] text-3xl font-bold text-[#2C2825] mb-4">
        Ingest Your World
      </h2>
      
      <p className="font-['Source_Sans_3'] text-[#7A7470] mb-8 max-w-sm">
        Install our browser extension to pull data from GitHub, Slack, and the web.
      </p>

      <div className="bg-[#FFFFFF] rounded-2xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-[#E8E4DF] w-full max-w-sm mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#FAF8F5] flex items-center justify-center">
            <Icons.Chrome className="w-6 h-6 text-[#7A7470]" />
          </div>
          <div className="text-left">
            <p className="font-bold text-[#2C2825]">Longinus Extension</p>
            <p className="text-xs text-[#7A7470]">Chrome & Firefox</p>
          </div>
        </div>
        <button className="w-full bg-[#FAF8F5] text-[#2E5A7C] py-2 rounded-lg font-semibold text-sm hover:bg-[#E8E4DF] transition-colors">
          Add to Browser
        </button>
      </div>

      <button className="text-[#7A7470] text-sm font-semibold hover:text-[#2C2825] mb-4">
        Configure later in Settings
      </button>

      <button className="bg-[#2E5A7C] text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-[#1E3D54] w-full max-w-sm">
        Finish Setup
      </button>
    </div>
  );

  const renderCompleteStep = () => (
    <div className="flex flex-col items-center text-center px-8">
      <div className="w-24 h-24 rounded-full orb-crystal-sapphire mb-8 flex items-center justify-center shadow-[0_8px_20px_rgba(46,90,124,0.4)]">
        <Icons.Check className="w-12 h-12 text-white" />
      </div>
      
      <h1 className="font-['Fraunces'] text-4xl font-bold text-[#2C2825] mb-4">
        You're All Set.
      </h1>
      
      <p className="font-['Source_Sans_3'] text-[#7A7470] text-lg mb-8 max-w-sm">
        Your notebook is ready. Start capturing ideas, or let the AI find patterns in your data.
      </p>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E8E4DF] w-full max-w-sm mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-6 h-6 rounded bg-[#F5F1EB] flex items-center justify-center">
            <Icons.Github className="w-4 h-4 text-[#2C2825]" />
          </div>
          <span className="text-xs font-semibold text-[#7A7470] uppercase tracking-wide">Communication</span>
          <span className="text-xs text-[#A39E99] ml-auto">2 min ago</span>
        </div>
        <p className="text-sm text-[#2C2825] text-left font-medium mb-2">
          PR merged: Add new authentication flow for mobile app
        </p>
        <p className="text-xs text-[#7A7470] text-left leading-relaxed">
          The authentication updates include OAuth 2.0 support and improved token handling...
        </p>
        <div className="flex gap-2 mt-3">
          <span className="px-2 py-1 bg-[#FAF8F5] rounded text-xs text-[#2E5A7C] font-medium">Save</span>
          <span className="px-2 py-1 bg-[#FAF8F5] rounded text-xs text-[#2E5A7C] font-medium">Todo</span>
        </div>
      </div>

      <p className="text-xs text-[#7A7470] mb-6 max-w-sm">
        <Icons.Smartphone className="w-3 h-3 inline mr-1" />
        Add the <span className="font-semibold text-[#2C2825]">Quick Capture widget</span> to your home screen for instant access.
      </p>

      <button className="bg-[#2E5A7C] text-white px-12 py-4 rounded-full font-semibold text-lg shadow-[0_8px_20px_rgba(46,90,124,0.3)] hover:bg-[#1E3D54] transition-transform active:scale-95">
        Open My Notebook
      </button>
    </div>
  );

  // --- Main Render ---

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-['Source_Sans_3'] flex flex-col justify-center">
      <style>{orbStyles}</style>
      <div className="flex-1 flex flex-col justify-center">
        {renderStepIndicator(
          state === "stepWelcome" ? 1 : state === "stepAiSetup" ? 2 : state === "stepDataSources" ? 3 : 4
        )}

        {state === "stepWelcome" && renderWelcomeStep()}
        {state === "stepAiSetup" && renderAiSetupStep()}
        {state === "stepDataSources" && renderDataSourcesStep()}
        {state === "stepComplete" && renderCompleteStep()}
      </div>
      
      <div className="p-8 text-center">
        <p className="text-xs text-[#A39E99]">Longinus v1.0.0</p>
      </div>
    </div>
  );
};

export default OnboardingViewScreen;