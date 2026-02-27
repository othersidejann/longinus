import React from "react";
import * as Icons from "lucide-react";

export interface SettingsViewScreenProps {
  state: string;
}

/**
 * States:
 * - default: Main settings view showing collapsed sections.
 * - aiConfig: AI Configuration section expanded.
 * - dataSources: Data Sources section expanded.
 * - capturePreferences: Capture Preferences section expanded.
 * - account: Account section expanded.
 */
const SettingsViewScreen: React.FC<SettingsViewScreenProps> = ({ state }) => {
  // --- Sub-Components ---

  const renderBottomNav = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#FFFFFF] border-t border-[#E8E4DF] px-6 py-3 pb-6 z-50 flex justify-between items-center shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
      <button className="flex flex-col items-center gap-1 text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
        <Icons.Rss className="w-6 h-6" />
        <span className="font-['Source_Sans_3'] text-xs font-medium">Feed</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
        <div 
          className="w-6 h-6 rounded-full"
          style={{
            background: 'conic-gradient(from 45deg, #5B9BC9 0deg, #4A7A9C 45deg, #2E5A7C 90deg, #1E3D54 135deg, #15293B 180deg, #1E3D54 225deg, #2E5A7C 270deg, #4A7A9C 315deg, #5B9BC9 360deg)',
            boxShadow: '0 0 12px rgba(46, 90, 124, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.2)'
          }}
        />
        <span className="font-['Source_Sans_3'] text-xs font-medium">Synthesis</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
        <Icons.Library className="w-6 h-6" />
        <span className="font-['Source_Sans_3'] text-xs font-medium">Sparks</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-[#2E5A7C]">
        <Icons.Settings className="w-6 h-6" />
        <span className="font-['Source_Sans_3'] text-xs font-medium">Settings</span>
      </button>
    </nav>
  );

  const renderSection = (title: string, icon: React.ReactNode, children: React.ReactNode, isExpanded: boolean) => (
    <div className="bg-[#FFFFFF] rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] mb-4 border border-[#E8E4DF] overflow-hidden">
      <div 
        className="p-4 flex items-center justify-between cursor-pointer hover:bg-[#FAF8F5] transition-colors"
        onClick={() => {}}
      >
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#F5F1EB] rounded-lg text-[#2E5A7C]">
            {icon}
          </div>
          <h3 className="font-['Fraunces'] text-lg font-semibold text-[#2C2825]">
            {title}
          </h3>
        </div>
        <Icons.ChevronRight className={`w-5 h-5 text-[#7A7470] transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </div>
      {isExpanded && (
        <div className="p-5 pt-0 border-t border-[#E8E4DF] animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );

  // Minimal section style without card container - uses separators and typography
  const renderMinimalSection = (title: string, icon: React.ReactNode, children: React.ReactNode, isExpanded: boolean) => (
    <div className="mb-6">
      <div 
        className="px-6 py-4 flex items-center justify-between cursor-pointer bg-[#FAF8F5]"
        onClick={() => {}}
      >
        <div className="flex items-center gap-3">
          <div className="text-[#2E5A7C]">
            {icon}
          </div>
          <h3 className="font-['Fraunces'] text-lg font-semibold text-[#2C2825]">
            {title}
          </h3>
        </div>
        <Icons.ChevronRight className={`w-5 h-5 text-[#7A7470] transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
      </div>
      {isExpanded && (
        <div className="border-b border-[#E8E4DF] animate-fade-in">
          {children}
        </div>
      )}
    </div>
  );

  const renderAIConfigContent = () => (
    <div>
      {/* Endpoint URL */}
      <div className="px-6 py-5 border-b border-[#E8E4DF]">
        <label className="block text-xs font-bold text-[#7A7470] uppercase tracking-wider mb-2">
          Endpoint URL
        </label>
        <input
          type="text"
          defaultValue="https://api.openai.com/v1"
          className="w-full bg-transparent border-none px-0 py-2 text-[#2C2825] focus:outline-none focus:ring-0 font-['Source_Sans_3'] text-base placeholder:text-[#7A7470]/50"
          placeholder="Enter endpoint URL"
        />
      </div>

      {/* API Key */}
      <div className="px-6 py-5 border-b border-[#E8E4DF]">
        <label className="block text-xs font-bold text-[#7A7470] uppercase tracking-wider mb-2">
          API Key
        </label>
        <div className="flex items-center">
          <input
            type="password"
            defaultValue="sk-........................"
            className="flex-1 bg-transparent border-none px-0 py-2 text-[#2C2825] focus:outline-none focus:ring-0 font-['Source_Sans_3'] text-base placeholder:text-[#7A7470]/50"
            placeholder="Enter API key"
          />
          <button className="text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
            <Icons.Eye className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Model Preference */}
      <div className="px-6 py-5 border-b border-[#E8E4DF] flex justify-between items-center">
        <span className="text-sm font-medium text-[#2C2825]">Model Preference</span>
        <span className="text-sm text-[#7A7470]">GPT-4</span>
      </div>

      {/* Test Connection Button */}
      <div className="px-6 py-5">
        <button className="w-full bg-[#2E5A7C] text-white py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-[#1E3D54] transition-colors">
          <Icons.Zap className="w-4 h-4" /> Test Connection
        </button>
      </div>
    </div>
  );

  const renderDataSourcesContent = () => (
    <div>
      {/* GitHub */}
      <div className="px-6 py-4 border-b border-[#E8E4DF] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icons.Github className="w-6 h-6 text-[#2C2825]" />
          <div>
            <p className="font-['Source_Sans_3'] font-semibold text-[#2C2825]">GitHub</p>
            <p className="text-xs text-[#7A7470]">Last synced: 10m ago</p>
          </div>
        </div>
        <div className="w-2 h-2 rounded-full bg-green-500" />
      </div>

      {/* Slack */}
      <div className="px-6 py-4 border-b border-[#E8E4DF] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icons.Slack className="w-6 h-6 text-[#C46B4A]" />
          <div>
            <p className="font-['Source_Sans_3'] font-semibold text-[#2C2825]">Slack</p>
            <p className="text-xs text-[#7A7470]">Last synced: 1h ago</p>
          </div>
        </div>
        <div className="w-2 h-2 rounded-full bg-green-500" />
      </div>

      {/* Add New Source */}
      <div className="px-6 py-4 border-b border-[#E8E4DF]">
        <button className="w-full border-2 border-dashed border-[#E8E4DF] text-[#7A7470] py-3 rounded-xl font-medium hover:border-[#2E5A7C] hover:text-[#2E5A7C] transition-colors flex items-center justify-center gap-2">
          <Icons.Plug className="w-4 h-4" /> Add New Source
        </button>
      </div>

      {/* Browser Extension */}
      <div className="px-6 py-4">
        <p className="text-xs text-[#7A7470] mb-2">Install Browser Extension</p>
        <button className="text-sm font-semibold text-[#2E5A7C] hover:underline">
          Download for Chrome / Firefox
        </button>
      </div>
    </div>
  );

  // --- Main Render ---

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-['Source_Sans_3'] pb-32">
      {/* Header */}
      <header className="px-6 pt-12 pb-6 bg-[#FAF8F5]">
        <h1 className="font-['Fraunces'] text-3xl font-semibold text-[#2C2825]">
          Settings
        </h1>
      </header>

      {/* Content */}
      <main className="px-0">
        {renderMinimalSection("AI Configuration", <Icons.Cpu className="w-6 h-6" />, renderAIConfigContent(), state === "aiConfig")}
        
        {renderMinimalSection("Data Sources", <Icons.Database className="w-6 h-6" />, renderDataSourcesContent(), state === "dataSources")}

        {renderMinimalSection(
          "Capture Preferences", 
          <Icons.Mic className="w-6 h-6" />, 
          <div>
            <div className="px-6 py-4 border-b border-[#E8E4DF] flex justify-between items-center">
              <span className="text-[#2C2825]">Default Widget Type</span>
              <div className="flex items-center gap-2">
                <span className="text-[#7A7470]">Note</span>
                <Icons.ChevronRight className="w-4 h-4 text-[#7A7470]" />
              </div>
            </div>
            <div className="px-6 py-4 flex justify-between items-center">
              <span className="text-[#2C2825]">Smart Parsing</span>
              <div className="w-10 h-6 bg-[#2E5A7C] rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
          </div>, 
          state === "capturePreferences"
        )}

        {renderMinimalSection(
          "Account", 
          <Icons.User className="w-6 h-6" />, 
          <div>
            <button className="w-full text-left px-6 py-4 border-b border-[#E8E4DF] text-[#2C2825]">Export Data (JSON)</button>
            <button className="w-full text-left px-6 py-4 text-[#C46B4A]">Sign Out</button>
          </div>, 
          state === "account"
        )}
      </main>

      {renderBottomNav()}
    </div>
  );
};

export default SettingsViewScreen;