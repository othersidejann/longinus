import React from "react";
import * as Icons from "lucide-react";

export interface DataSourceConfigViewScreenProps {
  state: string;
}

/**
 * States:
 * - githubConfig: Configuration for GitHub source.
 * - slackConfig: Configuration for Slack source.
 */
const DataSourceConfigViewScreen: React.FC<DataSourceConfigViewScreenProps> = ({ state }) => {
  const isGitHub = state === "githubConfig";
  const isSlack = state === "slackConfig";

  // --- Sub-Components ---

  const renderHeader = () => (
    <header className="px-6 pt-12 pb-4 bg-[#FAF8F5] flex items-center gap-4 border-b border-[#E8E4DF]">
      <button className="p-2 -ml-2 rounded-full hover:bg-[#F5F1EB] text-[#2C2825]">
        <Icons.ArrowLeft className="w-6 h-6" />
      </button>
      <div className="flex-1">
        <h1 className="font-['Fraunces'] text-2xl font-semibold text-[#2C2825]">
          {isGitHub ? "GitHub Configuration" : "Slack Configuration"}
        </h1>
      </div>
      <div className="flex items-center gap-2 px-3 py-1 bg-green-100 rounded-full">
        <div className="w-2 h-2 rounded-full bg-green-600" />
        <span className="text-xs font-semibold text-green-700">Syncing</span>
      </div>
    </header>
  );

  const renderToggle = (label: string, checked: boolean) => (
    <div className="flex justify-between items-center py-3 border-b border-[#E8E4DF] last:border-0">
      <span className="text-[#2C2825] font-medium">{label}</span>
      <div className={`w-12 h-7 rounded-full relative cursor-pointer transition-colors ${checked ? "bg-[#2E5A7C]" : "bg-[#E8E4DF]"}`}>
        <div className={`absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${checked ? "left-6" : "left-1"}`} />
      </div>
    </div>
  );

  const renderCheckbox = (label: string, checked: boolean) => (
    <div className="flex items-center gap-3 p-3 hover:bg-[#F5F1EB] rounded-xl cursor-pointer transition-colors border-b border-[#E8E4DF] last:border-0">
      <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${checked ? "bg-[#2E5A7C] border-[#2E5A7C]" : "border-[#E8E4DF]"}`}>
        {checked && <Icons.Check className="w-4 h-4 text-white" />}
      </div>
      <span className="text-[#2C2825]">{label}</span>
    </div>
  );

  // --- Main Render ---

  return (
    <div className="h-screen bg-[#FAF8F5] font-['Source_Sans_3'] flex flex-col">
      {renderHeader()}

      <main className="px-6 py-6 flex-1 overflow-y-auto">
        {/* General Settings */}
        <section className="mb-8">
          <h2 className="font-['Fraunces'] text-sm font-semibold text-[#7A7470] uppercase tracking-wider mb-4">
            Sync Status
          </h2>
          <div className="bg-white rounded-2xl p-5 shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-[#E8E4DF]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[#2C2825]">Pause Syncing</span>
              <div className={`w-12 h-7 rounded-full relative bg-[#E8E4DF]`}>
                <div className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full shadow-sm" />
              </div>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-[#7A7470]">Last sync</span>
              <span className="font-medium text-[#2C2825]">10 mins ago</span>
            </div>
          </div>
        </section>

        {/* Specific Source Settings */}
        <section>
          <h2 className="font-['Fraunces'] text-sm font-semibold text-[#7A7470] uppercase tracking-wider mb-4">
            Filters & Scope
          </h2>
          <div className="bg-white rounded-2xl p-5 shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-[#E8E4DF]">
            
            {isGitHub && (
              <>
                <div className="mb-6">
                  <p className="text-xs font-bold text-[#7A7470] uppercase mb-3">Repositories</p>
                  <div className="space-y-2">
                    {renderCheckbox("longinus/mobile-app", true)}
                    {renderCheckbox("longinus/backend-api", true)}
                    {renderCheckbox("facebook/react", false)}
                  </div>
                </div>
                <div>
                  <p className="text-xs font-bold text-[#7A7470] uppercase mb-3">Activity Types</p>
                  <div>
                    {renderToggle("Pull Requests", true)}
                    {renderToggle("Issues", true)}
                    {renderToggle("Commits", false)}
                  </div>
                </div>
              </>
            )}

            {isSlack && (
              <>
                <div className="mb-6">
                  <p className="text-xs font-bold text-[#7A7470] uppercase mb-3">Channels</p>
                  <div className="space-y-2">
                    {renderCheckbox("#general", true)}
                    {renderCheckbox("#engineering", true)}
                    {renderCheckbox("#random", false)}
                  </div>
                </div>
                <div className="mb-6 pt-6 border-t border-[#E8E4DF]">
                  <label className="block text-xs font-bold text-[#7A7470] uppercase mb-2">Noise Keywords</label>
                  <input 
                    type="text" 
                    placeholder="lol, thanks, +1"
                    className="w-full bg-[#FAF8F5] border border-[#E8E4DF] rounded-xl px-4 py-2 text-[#2C2825] text-sm"
                  />
                  <p className="text-xs text-[#A39E99] mt-1">Messages containing these will be filtered out.</p>
                </div>
              </>
            )}

          </div>
        </section>

      </main>
      
      {/* Save Button - Sticky Footer */}
      <div className="px-6 py-4 bg-white border-t border-[#E8E4DF]">
        <button className="w-full bg-[#2E5A7C] text-white py-4 rounded-xl font-semibold shadow-lg hover:bg-[#1E3D54] transition-colors">
          Save Configuration
        </button>
      </div>
    </div>
  );
};

export default DataSourceConfigViewScreen;