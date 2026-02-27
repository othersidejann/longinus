import React from "react";
import * as Icons from "lucide-react";

export interface FeedViewScreenProps {
  state: string;
}

/**
 * States:
 * Daily Feed Mode:
 * - default: Displays the chronological list of mixed FeedEntry cards. The main "Your Feed" header title is hidden. The AI-generated glance summary is expanded and visible at the top.
 * - glanceViewClosed: The user has dismissed the AI-generated glance summary. The main "Your Feed" header title is visible. A collapsed affordance button is available to re-open the glance view.
 * - cardExpanded: FeedEntry card expanded showing full summary and action toolbar. The AI-generated glance summary is hidden.
 * - socialMediaInsight: Same as glanceViewClosed, but with social media themed insight card.
 * - emptyState: No data sources connected, showing onboarding guidance.
 * 
 * Activity Log Mode:
 * - activityLog: Variation 1 - Minimal Heatmap Focus with large matrix and simple legend.
 * - activityLogVariation2: Variation 2 - Detailed with Stats showing metrics cards and tag breakdown.
 * - activityLogVariation2_popover: Variation 2 with popover open showing daily breakdown for October 18 (8 items with tag breakdown).
 * - activityLogVariation3: Variation 3 - Compact with Quick Actions and recent highlights.
 */

const FeedViewScreen: React.FC<FeedViewScreenProps> = ({ state }) => {
  // Determine view mode
  const isActivityLogMode = state.startsWith("activityLog");

  // Tag color palette from spec.md - simplified to 4 colors
  const tagColors = {
    primaryBlue: "#2E5A7C",  // Work/professional AND communication
    accent: "#C46B4A",  // Urgent/high-priority
    green: "#6B9B7C",  // Personal, health, wellness, learning, AND research
    gray: "#7A7470"  // Uncategorized/miscellaneous
  };

  // Mock data for heatmap (7 days x 5 weeks = 35 cells)
  // Each cell has: activity level (0-4) and predominant tag color
  const heatmapData = [
    // Week 1
    { level: 1, tag: tagColors.primaryBlue }, { level: 2, tag: tagColors.accent }, { level: 0, tag: null }, { level: 3, tag: tagColors.green }, { level: 2, tag: tagColors.primaryBlue }, { level: 0, tag: null }, { level: 1, tag: tagColors.primaryBlue },
    // Week 2
    { level: 2, tag: tagColors.green }, { level: 3, tag: tagColors.primaryBlue }, { level: 4, tag: tagColors.accent }, { level: 2, tag: tagColors.gray }, { level: 3, tag: tagColors.green }, { level: 1, tag: tagColors.primaryBlue }, { level: 2, tag: tagColors.accent },
    // Week 3
    { level: 0, tag: null }, { level: 1, tag: tagColors.primaryBlue }, { level: 2, tag: tagColors.green }, { level: 3, tag: tagColors.accent }, { level: 4, tag: tagColors.primaryBlue }, { level: 2, tag: tagColors.green }, { level: 1, tag: tagColors.gray },
    // Week 4
    { level: 2, tag: tagColors.primaryBlue }, { level: 3, tag: tagColors.accent }, { level: 2, tag: tagColors.primaryBlue }, { level: 1, tag: tagColors.green }, { level: 0, tag: null }, { level: 2, tag: tagColors.green }, { level: 3, tag: tagColors.primaryBlue },
    // Week 5
    { level: 4, tag: tagColors.primaryBlue }, { level: 3, tag: tagColors.accent }, { level: 2, tag: tagColors.gray }, { level: 1, tag: tagColors.green }, { level: 2, tag: tagColors.primaryBlue }, { level: 0, tag: null }, { level: 0, tag: null },
  ];

  const getCellColor = (level: number, tag: string | null) => {
    if (level === 0 || !tag) return "#E8E4DF";
    // Calculate opacity based on level (1-4)
    const baseColor = tag;
    const opacity = 0.3 + (level * 0.15); // 0.45, 0.6, 0.75, 0.9
    return `${baseColor}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;
  };

  // --- Sub-Components ---

  const renderBottomNav = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#FFFFFF] border-t border-[#E8E4DF] px-6 py-3 pb-6 z-50 flex justify-between items-center shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
      <button className="flex flex-col items-center gap-1 text-[#2E5A7C]">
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
      <button className="flex flex-col items-center gap-1 text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
        <Icons.Settings className="w-6 h-6" />
        <span className="font-['Source_Sans_3'] text-xs font-medium">Settings</span>
      </button>
    </nav>
  );

  const renderFAB = () => (
    <button className="fixed bottom-24 right-6 w-14 h-14 bg-[#2E5A7C] rounded-full shadow-[0_8px_20px_rgba(46,90,124,0.4)] flex items-center justify-center text-[#FFFFFF] z-40 hover:bg-[#1E3D54] transition-transform active:scale-95">
      <Icons.Plus className="w-8 h-8" />
    </button>
  );

  const renderViewModeSwitcher = () => (
    <div className="px-6 pt-12 pb-4 bg-[#FAF8F5] sticky top-0 z-10">
      <div className="bg-[#E8E4DF] rounded-xl p-1 flex">
        <button 
          className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${
            !isActivityLogMode 
              ? "bg-[#FFFFFF] text-[#2E5A7C] shadow-sm" 
              : "text-[#7A7470]"
          }`}
        >
          <Icons.Rss className="w-4 h-4" />
          Daily Feed
        </button>
        <button 
          className={`flex-1 py-2.5 px-4 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all ${
            isActivityLogMode 
              ? "bg-[#FFFFFF] text-[#2E5A7C] shadow-sm" 
              : "text-[#7A7470]"
          }`}
        >
          <Icons.Calendar className="w-4 h-4" />
          Activity Log
        </button>
      </div>
    </div>
  );

  const renderHeatmap = () => {
    const dayLabels = ["M", "T", "W", "T", "F", "S", "S"];
    const cellSize = "w-8 h-8";
    const gapSize = "gap-1.5";
    
    // Calculate date for each cell (October 2024 starts on Tuesday, day index 1)
    const getDateForCell = (index: number) => {
      const startDayIndex = 1; // October 1, 2024 is Tuesday (index 1)
      const date = index - startDayIndex + 1;
      if (date < 1 || date > 31) return null;
      return date;
    };

    return (
      <div className="mb-6">
        {/* Day labels */}
        <div className={`flex ${gapSize} mb-2`}>
          {dayLabels.map((day, i) => (
            <div key={i} className="w-8 text-center">
              <span className="text-[10px] font-medium text-[#7A7470]">{day}</span>
            </div>
          ))}
        </div>
        
        {/* Heatmap grid */}
        <div className={`grid grid-cols-7 ${gapSize}`}>
          {heatmapData.map((cell, i) => {
            const date = getDateForCell(i);
            return (
              <div
                key={i}
                className={`${cellSize} rounded-md transition-transform hover:scale-110 flex items-center justify-center`}
                style={{ 
                  backgroundColor: getCellColor(cell.level, cell.tag),
                  boxShadow: cell.level > 0 ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                }}
                title={`Activity: ${cell.level}`}
              >
                {date && (
                  <span 
                    className={`text-[13px] font-['Fraunces'] font-semibold ${cell.level > 0 && cell.tag ? 'text-white' : 'text-[#7A7470]'}`}
                  >
                    {date}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderLegend = () => (
    <div className="flex items-center justify-center gap-4 mb-6 flex-wrap">
      <div className="flex items-center gap-1.5">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tagColors.primaryBlue }} />
        <span className="text-xs text-[#7A7470]">Work</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tagColors.accent }} />
        <span className="text-xs text-[#7A7470]">Urgent</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tagColors.green }} />
        <span className="text-xs text-[#7A7470]">Personal</span>
      </div>
      <div className="flex items-center gap-1.5">
        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: tagColors.gray }} />
        <span className="text-xs text-[#7A7470]">Other</span>
      </div>
    </div>
  );

  // Activity Log Variation 1: Minimal Heatmap Focus
  const renderActivityLogVariation1 = () => (
    <div className="px-6 pt-4">
      {/* Month label */}
      <div className="mb-6">
        <h2 className="font-['Fraunces'] text-2xl font-semibold text-[#2C2825]">
          October 2024
        </h2>
        <p className="text-sm text-[#7A7470] mt-1">
          Your activity at a glance
        </p>
      </div>

      {/* Large heatmap */}
      {renderHeatmap()}

      {/* Simple legend */}
      {renderLegend()}

      {/* Summary stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-[#FFFFFF] rounded-xl p-4 border border-[#E8E4DF] text-center">
          <p className="font-['Fraunces'] text-2xl font-semibold text-[#2E5A7C]">42</p>
          <p className="text-xs text-[#7A7470] mt-1">Total Items</p>
        </div>
        <div className="bg-[#FFFFFF] rounded-xl p-4 border border-[#E8E4DF] text-center">
          <div className="w-6 h-6 rounded-full mx-auto mb-2" style={{ backgroundColor: tagColors.primaryBlue }} />
          <p className="text-xs text-[#7A7470]">Top Tag</p>
          <p className="text-xs font-medium text-[#2C2825] mt-1">Work</p>
        </div>
        <div className="bg-[#FFFFFF] rounded-xl p-4 border border-[#E8E4DF] text-center">
          <p className="font-['Fraunces'] text-2xl font-semibold text-[#2E5A7C]">Oct 15</p>
          <p className="text-xs text-[#7A7470] mt-1">Most Active</p>
        </div>
      </div>

      {/* Intensity legend */}
      <div className="flex items-center justify-center gap-2 mb-6">
        <span className="text-xs text-[#7A7470]">Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <div
            key={level}
            className="w-3 h-3 rounded-sm"
            style={{ backgroundColor: level === 0 ? "#E8E4DF" : `${tagColors.primaryBlue}${Math.round((0.3 + level * 0.15) * 255).toString(16).padStart(2, '0')}` }}
          />
        ))}
        <span className="text-xs text-[#7A7470]">More</span>
      </div>
    </div>
  );

  // Pie Chart Component
  const PieChart = ({ data, size = 160 }: { data: Array<{ tag: string; color: string; count: number }>; size?: number }) => {
    const total = data.reduce((sum, item) => sum + item.count, 0);
    const radius = size / 2;
    const center = size / 2;
    
    let cumulativeAngle = 0;
    
    const paths = data.map((item, index) => {
      const percentage = item.count / total;
      const angle = percentage * 360;
      
      const startAngle = cumulativeAngle - 90; // Start from 12 o'clock
      const endAngle = cumulativeAngle + angle - 90;
      
      const x1 = center + radius * Math.cos(startAngle * Math.PI / 180);
      const y1 = center + radius * Math.sin(startAngle * Math.PI / 180);
      
      const x2 = center + radius * Math.cos(endAngle * Math.PI / 180);
      const y2 = center + radius * Math.sin(endAngle * Math.PI / 180);
      
      const largeArcFlag = angle > 180 ? 1 : 0;
      
      const pathData = `M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
      
      cumulativeAngle += angle;
      
      return (
        <path 
          key={index}
          d={pathData} 
          fill={item.color} 
        />
      );
    });
    
    return (
      <svg 
        width={size} 
        height={size} 
        viewBox={`0 0 ${size} ${size}`}
        style={{ filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.12))' }}
      >
        {paths}
      </svg>
    );
  };

  // Popover for daily breakdown
  const renderPopover = () => {
    const breakdown = [
      { tag: "Work", color: tagColors.primaryBlue, count: 5, percentage: 62.5 },
      { tag: "Urgent", color: tagColors.accent, count: 2, percentage: 25 },
      { tag: "Personal", color: tagColors.green, count: 1, percentage: 12.5 },
      { tag: "Other", color: tagColors.gray, count: 0, percentage: 0 },
    ];
    
      return (
        <div 
          className="absolute bg-white rounded-xl shadow-2xl border border-[#D0CDC8] p-4 w-64 z-50"
          style={{ 
            top: '95px',
            left: '24px'
          }}
        >
        <button className="absolute top-2 right-2 text-[#7A7470] hover:text-[#2C2825] transition-colors">
          <Icons.X className="w-4 h-4" />
        </button>
        
        <h4 className="font-['Fraunces'] text-lg font-semibold text-[#2C2825] mb-0.5">
          October 18
        </h4>
        <p className="text-sm text-[#7A7470] mb-4">8 items</p>
        
        <div className="space-y-2.5">
          {breakdown.map((item) => (
            <div key={item.tag}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-[#2C2825]">{item.tag}</span>
                </div>
                <span className="text-xs font-semibold text-[#2C2825]">{item.count}</span>
              </div>
              <div className="h-1.5 bg-[#E8E4DF] rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full"
                  style={{ 
                    backgroundColor: item.color,
                    width: `${item.percentage}%` 
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Activity Log: Default view
  const renderActivityLog = () => (
    <div className="px-6 pt-4">
      {/* Month label */}
      <div className="mb-4">
        <h2 className="font-['Fraunces'] text-2xl font-semibold text-[#2C2825]">
          October 2024
        </h2>
      </div>

      {/* Compact layout: heatmap side-by-side with stats */}
      <div className="flex gap-4 mb-6 relative">
        {/* Left: Compact heatmap */}
        <div className="flex-1 relative">
          {renderHeatmap()}
          {state === "activityLog_popover" && renderPopover()}
        </div>

        {/* Right: Quick stats */}
        <div className="w-32 flex flex-col justify-center gap-3">
          <div className="text-center">
            <p className="font-['Fraunces'] text-2xl font-semibold text-[#2E5A7C]">42</p>
            <p className="text-[10px] text-[#7A7470]">Total Sparks</p>
          </div>
          <div className="text-center">
            <p className="font-['Fraunces'] text-2xl font-semibold text-[#6B9B7C]">7</p>
            <p className="text-[10px] text-[#7A7470]">Day Streak</p>
          </div>
          <div className="text-center">
            <div className="w-5 h-5 rounded-full mx-auto mb-1" style={{ backgroundColor: tagColors.primaryBlue }} />
            <p className="text-[10px] text-[#7A7470]">Top: Work</p>
          </div>
        </div>
      </div>

      {/* Tag breakdown - Pie Chart */}
      <div className="mb-6">
        <h3 className="font-['Source_Sans_3'] text-sm font-semibold text-[#2C2825] mb-4">
          Tag Breakdown
        </h3>
        <div className="flex items-center gap-4">
          <div className="flex-1 flex justify-center">
            <PieChart 
              data={[
                { tag: "Work", color: tagColors.primaryBlue, count: 18 },
                { tag: "Urgent", color: tagColors.accent, count: 8 },
                { tag: "Personal/Research", color: tagColors.green, count: 12 },
                { tag: "Other", color: tagColors.gray, count: 4 },
              ]} 
              size={140} 
            />
          </div>
          
          {/* Legend - Vertical on the right */}
          <div className="flex-1 min-w-0">
            {[
              { tag: "Work", color: tagColors.primaryBlue, count: 18 },
              { tag: "Urgent", color: tagColors.accent, count: 8 },
              { tag: "Personal/Research", color: tagColors.green, count: 12 },
              { tag: "Other", color: tagColors.gray, count: 4 },
            ].map((item, index) => {
              const total = 42;
              const percentage = Math.round((item.count / total) * 100);
              return (
                <div key={index} className="flex items-center justify-between py-2 border-b border-[#E8E4DF] last:border-0">
                  <div className="flex items-center gap-2 min-w-0">
                    <div 
                      className="w-3 h-3 rounded-full flex-shrink-0 shadow-sm" 
                      style={{ backgroundColor: item.color }} 
                    />
                    <span className="text-xs font-medium text-[#2C2825] truncate">{item.tag}</span>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <span className="text-xs font-semibold text-[#2C2825]">{item.count}</span>
                    <span className="text-[10px] text-[#7A7470] ml-1">({percentage}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>


      {/* Recent activity highlights */}
      <div className="mb-6">
        <h3 className="font-['Source_Sans_3'] text-sm font-semibold text-[#2C2825] mb-3">
          Recent Highlights
        </h3>
        <div className="space-y-2">
          {[
            { title: "Completed auth module refactor", time: "2h ago", color: tagColors.primaryBlue },
            { title: "Meeting notes: Q4 planning", time: "5h ago", color: tagColors.accent },
            { title: "Saved: Rust WASM article", time: "1d ago", color: tagColors.green },
            { title: "Journal: Weekly reflection", time: "1d ago", color: tagColors.green },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-[#FFFFFF] rounded-lg p-3 border border-[#E8E4DF]">
              <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: item.color }} />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#2C2825] truncate">{item.title}</p>
                <p className="text-[10px] text-[#7A7470]">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compact legend */}
      <div className="flex items-center justify-center gap-3 flex-wrap">
        {[
          { color: tagColors.primaryBlue, label: "Work" },
          { color: tagColors.accent, label: "Urgent" },
          { color: tagColors.green, label: "Personal" },
          { color: tagColors.gray, label: "Other" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
            <span className="text-[10px] text-[#7A7470]">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );

  // Activity Log mode renderer
  const renderActivityLogMode = () => {
    return renderActivityLog();
  };

  const renderFeedCard = (source: string, title: string, summary: string, time: string, expanded: boolean = false, isReading: boolean = false) => (
    <div
      className={`bg-[#FFFFFF] rounded-2xl p-4 shadow-[0_4px_12px_rgba(0,0,0,0.06)] mb-3 border border-[#E8E4DF] transition-all ${
        expanded ? "ring-2 ring-[#2E5A7C] ring-offset-2" : ""
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center gap-2">
          <div className={`p-1 rounded-md ${isReading ? "bg-[#F5F1EB] text-[#C46B4A]" : "bg-[#F5F1EB] text-[#2E5A7C]"}`}>
            {isReading ? <Icons.BookOpen className="w-3.5 h-3.5" /> : <Icons.MessageSquare className="w-3.5 h-3.5" />}
          </div>
          <span className="text-[11px] font-semibold text-[#7A7470] uppercase tracking-wide">{source}</span>
        </div>
        <span className="text-[11px] text-[#A39E99]">{time}</span>
      </div>

      <h3 className="font-['Fraunces'] text-base font-semibold text-[#2C2825] mb-1 leading-snug">
        {title}
      </h3>
      
      <p className={`font-['Source_Sans_3'] text-sm text-[#2C2825] leading-relaxed ${expanded ? "" : "line-clamp-2"}`}>
        {summary}
      </p>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-[#E8E4DF]">
          <div className="bg-[#FAF8F5] p-2.5 rounded-lg mb-3 border border-[#E8E4DF]">
            <p className="text-[11px] font-semibold text-[#7A7470] mb-1">Original Context</p>
            <p className="font-['Source_Sans_3'] text-xs text-[#2C2825] italic">
              "We need to pivot the auth module to support OIDC before Friday's release..."
            </p>
          </div>
          
          {/* Action Toolbar - Split Emphasis Layout */}
          <div className="flex gap-2">
            <button className="w-1/2 bg-[#2E5A7C] text-white py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2 shadow-md">
              <Icons.Save className="w-4 h-4" /> Save to Sparks
            </button>
            <div className="w-1/2 flex gap-2">
              <button className="flex-1 border border-[#E8E4DF] rounded-lg text-[#7A7470] flex items-center justify-center">
                <Icons.CheckSquare className="w-4 h-4" />
              </button>
              <button className="flex-1 border border-[#C46B4A] rounded-lg text-[#C46B4A] flex items-center justify-center">
                <Icons.X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderInsightCard = (title: string = "Pattern Detected", summary: string) => {
    return (
      <div className="mb-3">
        <div className="bg-[#1E3D54] rounded-2xl p-4 shadow-[0_6px_28px_rgba(30,61,84,0.3)] relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-[#FFFFFF]/10 rounded-lg flex items-center justify-center">
              <Icons.Lightbulb className="w-3.5 h-3.5 text-[#E8E4DF]" />
            </div>
            <span className="text-[11px] font-semibold text-[#E8E4DF] uppercase tracking-wide">AI Insight</span>
          </div>
          
          <h4 className="font-['Fraunces'] text-sm font-semibold text-[#FFFFFF] mb-1">
            {title}
          </h4>
          
          <p className="font-['Source_Sans_3'] text-sm text-[#E8E4DF] leading-relaxed">
            {summary}
          </p>

          <div className="mt-3 pt-3 border-t border-[#FFFFFF]/10 flex gap-2">
            <button className="flex-1 border border-[#E8E4DF] text-[#E8E4DF] py-1.5 rounded-lg text-xs font-medium hover:bg-[#FFFFFF]/10 transition-colors">
              Go to Synthesis &gt;
            </button>
            <button className="flex-1 bg-[#FFFFFF] text-[#1E3D54] py-1.5 rounded-lg text-xs font-medium">
              Create Reminder
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderSocialMediaInsightCard = () => {
    return (
      <div className="mb-3">
        <div className="bg-[#1E3D54] rounded-2xl p-4 shadow-[0_6px_28px_rgba(30,61,84,0.3)] relative">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 bg-[#FFFFFF]/10 rounded-lg flex items-center justify-center">
              <Icons.Lightbulb className="w-3.5 h-3.5 text-[#E8E4DF]" />
            </div>
            <span className="text-[11px] font-semibold text-[#E8E4DF] uppercase tracking-wide">AI Insight</span>
          </div>
          
          <h4 className="font-['Fraunces'] text-sm font-semibold text-[#FFFFFF] mb-1">
            Engagement Opportunity
          </h4>
          
          <p className="font-['Source_Sans_3'] text-sm text-[#E8E4DF] leading-relaxed">
            Your engagement peaks on Tuesday mornings between 9-11 AM. Consider posting more video content based on your recent interaction data—video posts get 2.3x more engagement than static images.
          </p>

          <div className="mt-3 pt-3 border-t border-[#FFFFFF]/10 flex gap-2">
            <button className="flex-1 border border-[#E8E4DF] text-[#E8E4DF] py-1.5 rounded-lg text-xs font-medium hover:bg-[#FFFFFF]/10 transition-colors">
              View Analytics
            </button>
            <button className="flex-1 bg-[#FFFFFF] text-[#1E3D54] py-1.5 rounded-lg text-xs font-medium">
              Schedule Post
            </button>
          </div>
        </div>
      </div>
    );
  };

  const renderEmptyState = () => (
    <div className="flex flex-col items-center justify-center h-[60vh] px-8 text-center">
      <div className="w-24 h-24 bg-[#F5F1EB] rounded-full flex items-center justify-center mb-6">
        <Icons.Rss className="w-10 h-10 text-[#7A7470]" />
      </div>
      <h2 className="font-['Fraunces'] text-2xl font-semibold text-[#2C2825] mb-3">
        Your Feed is Empty
      </h2>
      <p className="font-['Source_Sans_3'] text-[#7A7470] mb-8 leading-relaxed">
        Connect data sources to start seeing your personalized digest of activity and insights.
      </p>
      <button className="bg-[#2E5A7C] text-white px-6 py-3 rounded-xl font-medium shadow-lg flex items-center gap-2">
        <Icons.Plug className="w-5 h-5" /> Connect Sources
      </button>
    </div>
  );

  // --- AI-Generated Glance Summary ---

  const renderGlanceView = () => {
    // Don't render glance view in Activity Log mode, expanded card state, empty state, or when collapsed
    if (isActivityLogMode || state === "cardExpanded" || state === "emptyState" || state === "glanceViewClosed" || state === "socialMediaInsight") {
      return null;
    }

    // Expanded view for default state
    return (
      <div className="relative mb-6 pb-6 border-b border-[#E8E4DF]">
        {/* Close Button */}
        <button className="absolute top-0 right-0 p-2 text-[#7A7470] hover:text-[#2C2825] transition-colors z-10">
          <Icons.X className="w-5 h-5" />
        </button>

        {/* Greeting - Minimal */}
        <div className="mb-5 pr-8">
          <h2 className="font-['Fraunces'] text-2xl font-semibold text-[#2C2825]">
            Good morning!
          </h2>
          <p className="text-sm text-[#7A7470] font-['Source_Sans_3'] mt-0.5">
            Here's what matters today
          </p>
        </div>

        {/* AI-Generated Prose Summary */}
        <div className="space-y-4 mb-5">
          <p className="font-['Source_Sans_3'] text-[#2C2825] leading-relaxed">
            <span className="font-bold text-[#2E5A7C]">Ana</span> wants to <span className="font-semibold bg-[#2E5A7C]/5 px-1.5 py-0.5 rounded -mx-0.5">sync on marketing materials</span> <span className="font-semibold text-[#C46B4A] flex items-center gap-1 inline-flex"><Icons.Clock className="w-3.5 h-3.5" />before the client call tomorrow</span>. She's shared a <span className="font-semibold bg-[#F5F1EB] px-1.5 py-0.5 rounded -mx-0.5">Figma link</span> in Slack with updated branding guidelines.
          </p>

          <p className="font-['Source_Sans_3'] text-[#2C2825] leading-relaxed">
            There are <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-[#2E5A7C]/10 text-[#2E5A7C] font-bold rounded-lg text-sm">3 articles</span> worth your attention today, including a deep dive on <span className="font-semibold text-[#C46B4A]">Rust in WebAssembly</span> and the latest <span className="font-semibold text-[#C46B4A]">typography trends for 2024</span> that might influence your current design work.
          </p>

          <p className="font-['Source_Sans_3'] text-[#2C2825] leading-relaxed">
            <span className="inline-flex items-center gap-1.5 px-2 py-1 bg-[#C46B4A]/10 text-[#C46B4A] font-bold rounded-lg text-sm">2 PRs</span> <span className="bg-[#F5F1EB] px-1.5 py-0.5 rounded -mx-0.5 text-[#7A7470]">merged overnight</span>, including the <span className="font-bold text-[#2C2825]">auth refactor</span> that <span className="font-bold text-[#2E5A7C]">Marcus</span> mentioned in yesterday's standup.
          </p>
        </div>

        {/* Progress Indicator - Clean */}
        <div className="mb-5">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-medium text-[#2C2825]">Catch-up Progress</span>
            <span className="text-2xl font-['Fraunces'] font-semibold text-[#2E5A7C]">40%</span>
          </div>
          <div className="h-2.5 bg-[#E8E4DF] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#2E5A7C] rounded-full"
              style={{ width: '40%' }}
            />
          </div>
          <p className="text-xs text-[#7A7470] mt-1.5">
            4 of 10 items reviewed today
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#E8E4DF] mb-5" />

        {/* Priority Callout - Actionable */}
        <button className="w-full flex items-start gap-3 text-left group">
            <div className="w-9 h-9 bg-[#C46B4A] rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <Icons.AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-xs font-semibold text-[#C46B4A] uppercase tracking-wide">
                  Needs Review
                </p>
                <span className="px-1.5 py-0.5 bg-[#C46B4A]/10 text-[#C46B4A] text-[10px] font-bold rounded">
                  URGENT
                </span>
              </div>
              <p className="text-sm font-semibold text-[#2C2825] leading-snug mb-1">
                Auth Module PR needs review before Friday's release.
              </p>
              <p className="text-xs text-[#7A7470] leading-relaxed">
                The OAuth2 integration is blocking the deployment.
              </p>
            </div>
          <div className="flex-shrink-0 mt-0.5">
            <Icons.ChevronRight className="w-5 h-5 text-[#A39E99] group-hover:text-[#C46B4A] transition-colors" />
          </div>
        </button>
      </div>
    );
  };

  // --- Main Render ---

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-['Source_Sans_3'] pb-32">
      {/* View Mode Switcher - Always visible */}
      {renderViewModeSwitcher()}

      {/* Content */}
      {isActivityLogMode ? (
        // Activity Log Mode
        <main>
          {renderActivityLogMode()}
        </main>
      ) : (
        // Daily Feed Mode
        <>
          {/* Header - shown when glance view is closed */}
          {state !== "default" && (
            <header className="px-6 pt-4 pb-4 bg-[#FAF8F5]">
              <div className="flex flex-col">
                <h1 className="font-['Fraunces'] text-3xl font-semibold text-[#2C2825]">
                  Your Feed
                </h1>
                <div className="flex items-center gap-2">
                  <p className="text-sm text-[#7A7470]">Morning, Oct 26</p>
                  {(state === "glanceViewClosed" || state === "socialMediaInsight") && (
                    <>
                      <span className="text-sm text-[#E8E4DF]">•</span>
                      <button className="text-sm text-[#2E5A7C] font-medium hover:underline hover:text-[#1E3D54] transition-colors flex items-center gap-1">
                        View Summary
                        <Icons.ChevronDown className="w-3 h-3" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </header>
          )}

          <main className={`px-6 pb-28 ${state === "default" ? "pt-4" : "pt-0"}`}>
            {state === "emptyState" && renderEmptyState()}

            {state !== "emptyState" && (
              <>
                {/* Glance View - shows expanded in default, collapsed affordance in glanceViewClosed, hidden in other states */}
                {renderGlanceView()}

                {/* Unified mixed feed - all content types (Communication, Reading, and Insights) interspersed chronologically */}
                
                {/* Communication item - expanded */}
                {renderFeedCard(
                  "Slack",
                  "API Gateway Updates",
                  "Discussion regarding the new rate limiting strategy and deployment schedule for next week.",
                  "10m ago",
                  state === "cardExpanded"
                )}

                {/* Reading item */}
                {renderFeedCard(
                  "RSS",
                  "The Future of Rust in WebAssembly",
                  "An in-depth look at how WASM is changing the landscape of web performance.",
                  "5h ago",
                  false,
                  true
                )}

                {/* Insight card interspersed */}
                {state === "socialMediaInsight" ? renderSocialMediaInsightCard() : renderInsightCard("Pattern Detected", "You haven't journaled in 3 days. Historical data suggests your task completion rate drops by 15% when you miss consecutive entries.")}

                {/* Communication item */}
                {renderFeedCard(
                  "GitHub",
                  "PR #42 Merged",
                  "Refactored the authentication middleware to support OAuth2 providers natively.",
                  "2h ago"
                )}

                {/* Reading item */}
                {renderFeedCard(
                  "Pocket",
                  "Saved: Typography Trends 2024",
                  "Collection of serif fonts that are making a comeback in digital design.",
                  "1d ago",
                  false,
                  true
                )}

                {/* Another insight card interspersed */}
                {renderInsightCard("Productivity Pattern", "You complete most high-priority tasks between 2-4 PM. Consider blocking this time for deep work sessions.")}
              </>
            )}
          </main>
        </>
      )}

      {renderBottomNav()}
      {renderFAB()}
    </div>
  );
};

export default FeedViewScreen;
