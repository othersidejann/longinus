import React from "react";
import * as Icons from "lucide-react";

export interface BrowserExtensionScreenProps {
  state: string;
}

/**
 * States:
 * - popup: The small view that appears when clicking the extension icon.
 * - dashboard: The full tab/side panel view.
 */
const BrowserExtensionScreen: React.FC<BrowserExtensionScreenProps> = ({ state }) => {
  const isPopup = state === "popup";

  // --- Sub-Components ---

  const renderHeader = () => (
    <header className="bg-[#2E5A7C] p-4 text-white flex items-center justify-between shadow-md">
      <div className="flex items-center gap-2">
        <div className="bg-white/20 p-1.5 rounded-lg">
          <Icons.Feather className="w-5 h-5" />
        </div>
        <span className="font-['Fraunces'] font-bold text-lg">Longinus</span>
      </div>
      {isPopup ? (
        <button className="hover:bg-white/10 p-2 rounded-full transition-colors">
          <Icons.Settings className="w-4 h-4" />
        </button>
      ) : (
        <div className="flex items-center gap-3">
          <span className="text-xs opacity-80 bg-white/20 px-3 py-1.5 rounded">Connected as user@example.com</span>
          <button className="hover:bg-white/10 p-2 rounded-full transition-colors">
            <Icons.LogOut className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );

  const renderSourceToggle = (name: string, icon: React.ReactNode, isActive: boolean) => (
    <div className="flex items-center justify-between p-3 bg-[#FFFFFF] border border-[#E8E4DF] rounded-xl mb-3">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${isActive ? "bg-[#F5F1EB] text-[#2E5A7C]" : "bg-[#FAF8F5] text-[#A39E99]"}`}>
          {icon}
        </div>
        <span className={`font-medium ${isActive ? "text-[#2C2825]" : "text-[#A39E99]"}`}>{name}</span>
      </div>
      <div className={`w-10 h-6 rounded-full relative transition-colors ${isActive ? "bg-[#2E5A7C]" : "bg-[#E8E4DF]"}`}>
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${isActive ? "left-5" : "left-1"}`} />
      </div>
    </div>
  );

  // --- Main Render ---

  return (
    <div className={`bg-[#FAF8F5] font-['Source_Sans_3'] flex flex-col ${isPopup ? "w-[350px] h-[450px]" : "min-h-screen"}`}>
      {renderHeader()}

      <div className={`flex-1 overflow-y-auto p-4 ${isPopup ? "" : "max-w-4xl mx-auto w-full"}`}>
        
        {/* Popup Specific View */}
        {isPopup && (
          <div className="space-y-4">
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                <Icons.Check className="w-8 h-8" />
              </div>
              <h2 className="font-['Fraunces'] text-xl font-bold text-[#2C2825]">Sync Active</h2>
              <p className="text-xs text-[#7A7470]">Last capture: 2 mins ago</p>
            </div>

            <button className="w-full bg-[#2E5A7C] text-white py-3 rounded-xl font-medium shadow-sm hover:bg-[#1E3D54] transition-colors flex items-center justify-center gap-2">
              <Icons.RefreshCw className="w-4 h-4" /> Sync Now
            </button>

            <button className="w-full bg-white border border-[#E8E4DF] text-[#2C2825] py-3 rounded-xl font-medium hover:bg-[#FAF8F5] transition-colors">
              Open Full Dashboard
            </button>
          </div>
        )}

        {/* Dashboard Specific View */}
        {!isPopup && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {/* Left Column: Configuration */}
            <div className="space-y-6 w-full">
              <section>
                <h2 className="font-['Fraunces'] text-lg font-semibold text-[#2C2825] mb-4">
                  Active Sources
                </h2>
                {renderSourceToggle("GitHub", <Icons.Github className="w-5 h-5" />, true)}
                {renderSourceToggle("Slack", <Icons.Slack className="w-5 h-5" />, true)}
                {renderSourceToggle("Gmail", <Icons.Mail className="w-5 h-5" />, false)}
              </section>

              <section className="bg-[#FFFFFF] p-5 rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-[#E8E4DF]">
                <h3 className="font-['Fraunces'] font-semibold text-[#2C2825] mb-3">Noise Filter</h3>
                <textarea 
                  className="w-full bg-[#FAF8F5] border border-[#E8E4DF] rounded-xl p-3 text-sm text-[#2C2825] focus:outline-none focus:border-[#2E5A7C] h-24 resize-none"
                  placeholder="Keywords to ignore (comma separated)..."
                  defaultValue="thanks, lol, +1, ack"
                />
              </section>
            </div>

            {/* Right Column: Activity Log */}
            <div className="bg-[#FFFFFF] rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] border border-[#E8E4DF] flex flex-col h-[500px] w-full">
              <div className="p-4 border-b border-[#E8E4DF] flex justify-between items-center bg-[#FAF8F5] rounded-t-2xl">
                <h2 className="font-['Fraunces'] font-semibold text-[#2C2825]">Live Activity Log</h2>
                <span className="flex items-center gap-1.5 text-xs font-medium text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Live
                </span>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <div className="flex gap-3 text-sm items-start">
                  <div className="text-[#A39E99] text-xs w-[4.5rem] flex-shrink-0 pt-0.5">10:42 AM</div>
                  <div className="flex-1">
                    <p className="text-[#2C2825] leading-tight"><span className="font-semibold">GitHub:</span> Scanned 3 new commits in <span className="text-[#2E5A7C]">longinus/mobile-app</span></p>
                  </div>
                </div>
                <div className="flex gap-3 text-sm items-start">
                  <div className="text-[#A39E99] text-xs w-[4.5rem] flex-shrink-0 pt-0.5">10:38 AM</div>
                  <div className="flex-1">
                    <p className="text-[#2C2825] leading-tight"><span className="font-semibold">Slack:</span> Captured 12 messages from <span className="text-[#C46B4A]">#engineering</span></p>
                  </div>
                </div>
                <div className="flex gap-3 text-sm items-start">
                  <div className="text-[#A39E99] text-xs w-[4.5rem] flex-shrink-0 pt-0.5">10:30 AM</div>
                  <div className="flex-1">
                    <p className="text-[#2C2825] leading-tight"><span className="font-semibold">System:</span> Sync completed successfully.</p>
                  </div>
                </div>
                <div className="flex gap-3 text-sm items-start opacity-60">
                  <div className="text-[#A39E99] text-xs w-[4.5rem] flex-shrink-0 pt-0.5">10:15 AM</div>
                  <div className="flex-1">
                    <p className="text-[#2C2825] leading-tight"><span className="font-semibold">GitHub:</span> Filtered out 2 noisy issues.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowserExtensionScreen;