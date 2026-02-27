
import React from "react";
import * as Icons from "lucide-react";

export interface ItemsViewScreenProps {
  state: string;
}

/**
 * States:
 * - default: Default view with filter drawer closed, no active filters
 * - filteredTodos: Filter drawer open with Type filter expanded showing "Todos" selected
 * - filterDrawerOpen: Filter drawer open with all sections visible, no filters applied
 * - combinedFilters: Multiple filters active, drawer closed, showing filter chips
 * - aiFilterActive: AI Smart Filter active with natural language query interface
 * - searchActive: Standard search active
 * - emptyState: No sparks exist
 */
const ItemsViewScreen: React.FC<ItemsViewScreenProps> = ({ state }) => {
  // Tag color palette
  const tagColors = {
    primaryBlue: "#2E5A7C",
    accent: "#C46B4A",
    green: "#6B9B7C",
    gray: "#7A7470"
  };

  // Determine if filter drawer is open based on state
  const isFilterDrawerOpen = 
    state === "filteredTodos" || 
    state === "filterDrawerOpen";

  // Determine which filter sections are expanded based on state
  const expandedSections = {
    timeRange: state === "filterDrawerOpen" || state === "combinedFilters" || state === "aiFilterActive",
    type: state === "filteredTodos" || state === "filterDrawerOpen" || state === "combinedFilters",
    tags: state === "filterDrawerOpen" || state === "combinedFilters" || state === "aiFilterActive",
    context: state === "filterDrawerOpen" || state === "combinedFilters",
  };

  const isAIActive = state === "aiFilterActive";

  // Calendar data for October 2024 (starts on Tuesday)
  const calendarDays = [
    // Week 1
    { date: null, hasActivity: false },
    { date: null, hasActivity: false },
    { date: 1, hasActivity: false },
    { date: 2, hasActivity: true },
    { date: 3, hasActivity: false },
    { date: 4, hasActivity: true },
    { date: 5, hasActivity: true },
    // Week 2
    { date: 6, hasActivity: false },
    { date: 7, hasActivity: false },
    { date: 8, hasActivity: true },
    { date: 9, hasActivity: false },
    { date: 10, hasActivity: true },
    { date: 11, hasActivity: false },
    { date: 12, hasActivity: true },
    // Week 3
    { date: 13, hasActivity: false },
    { date: 14, hasActivity: false },
    { date: 15, hasActivity: true },
    { date: 16, hasActivity: false },
    { date: 17, hasActivity: true },
    { date: 18, hasActivity: true },
    { date: 19, hasActivity: false },
    // Week 4
    { date: 20, hasActivity: true },
    { date: 21, hasActivity: true },
    { date: 22, hasActivity: true },
    { date: 23, hasActivity: true },
    { date: 24, hasActivity: true },
    { date: 25, hasActivity: true },
    { date: 26, hasActivity: true },
    // Week 5
    { date: 27, hasActivity: false },
    { date: 28, hasActivity: true },
    { date: 29, hasActivity: false },
    { date: 30, hasActivity: true },
    { date: 31, hasActivity: false },
    { date: null, hasActivity: false },
    { date: null, hasActivity: false },
  ];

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
      <button className="flex flex-col items-center gap-1 text-[#2E5A7C]">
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

  const renderActiveFilterChips = () => {
    const hasActiveFilters = 
      state === "filteredTodos" || 
      state === "combinedFilters";

    if (!hasActiveFilters && state !== "searchActive") return null;

    return (
      <div className="flex flex-wrap gap-2 mb-3">
        {(state === "filteredTodos" || state === "combinedFilters") && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2E5A7C]/10 rounded-full">
            <Icons.CheckSquare className="w-3.5 h-3.5 text-[#2E5A7C]" />
            <span className="text-xs font-medium text-[#2E5A7C]">Todos (15)</span>
            <button className="ml-1 text-[#2E5A7C] hover:text-[#1E3D54]">
              <Icons.X className="w-3 h-3" />
            </button>
          </div>
        )}

        {state === "combinedFilters" && (
          <>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ backgroundColor: `${tagColors.primaryBlue}10` }}>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: tagColors.primaryBlue }} />
              <span className="text-xs font-medium" style={{ color: tagColors.primaryBlue }}>work</span>
              <button className="ml-1" style={{ color: tagColors.primaryBlue }}>
                <Icons.X className="w-3 h-3" />
              </button>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ backgroundColor: `${tagColors.accent}10` }}>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: tagColors.accent }} />
              <span className="text-xs font-medium" style={{ color: tagColors.accent }}>urgent</span>
              <button className="ml-1" style={{ color: tagColors.accent }}>
                <Icons.X className="w-3 h-3" />
              </button>
            </div>
          </>
        )}

        {state === "combinedFilters" && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#6B9B7C]/10 rounded-full">
            <Icons.Calendar className="w-3.5 h-3.5 text-[#6B9B7C]" />
            <span className="text-xs font-medium text-[#6B9B7C]">Last 7 Days</span>
            <button className="ml-1 text-[#6B9B7C] hover:text-[#4A7A6B]">
              <Icons.X className="w-3 h-3" />
            </button>
          </div>
        )}

        {hasActiveFilters && (
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F5] rounded-full text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
            <Icons.XCircle className="w-3.5 h-3.5" />
            <span className="text-xs font-medium">Clear All</span>
          </button>
        )}
      </div>
    );
  };

  const renderSearchBar = () => {
    if (isAIActive) {
      return (
        <div className="relative mb-4">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#2E5A7C] to-[#5B9BC9] rounded-xl blur opacity-30 animate-pulse" />
          <div className="relative bg-white border-2 border-[#2E5A7C] rounded-xl p-1 shadow-lg">
            <div className="flex items-center gap-2 px-3 py-2">
              <div className="relative">
                <div className="w-6 h-6 rounded-full" style={{
                  background: 'conic-gradient(from 45deg, #5B9BC9 0deg, #4A7A9C 45deg, #2E5A7C 90deg, #1E3D54 135deg, #15293B 180deg, #1E3D54 225deg, #2E5A7C 270deg, #4A7A9C 315deg, #5B9BC9 360deg)',
                  boxShadow: '0 0 12px rgba(46, 90, 124, 0.4)'
                }} />
              </div>
              <input
                type="text"
                placeholder="Ask AI to filter your sparks..."
                className="flex-1 bg-transparent border-none outline-none text-[#2C2825] placeholder:text-[#7A7470] font-['Source_Sans_3']"
                defaultValue="show me all urgent work items"
              />
              <button className="p-1.5 bg-[#2E5A7C] rounded-lg">
                <Icons.ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 relative">
          <Icons.Search className={`w-5 h-5 absolute left-4 top-1/2 transform -translate-y-1/2 transition-colors ${
            state === "searchActive" ? "text-[#2E5A7C]" : "text-[#A39E99]"
          }`} />
          <input
            type="text"
            placeholder="Search notes, todos..."
            className={`w-full bg-white border rounded-xl py-3.5 pl-12 pr-4 text-[#2C2825] placeholder:text-[#A39E99] focus:outline-none transition-all ${
              state === "searchActive" ? "border-[#2E5A7C] ring-1 ring-[#2E5A7C]" : "border-[#E8E4DF]"
            }`}
            defaultValue={state === "searchActive" ? "project" : ""}
          />
        </div>
        <button className="p-3 bg-white rounded-xl border border-[#E8E4DF] text-[#7A7470] hover:text-[#2E5A7C] hover:border-[#2E5A7C] transition-colors relative">
          <Icons.SlidersHorizontal className="w-5 h-5" />
          {(state === "filteredTodos" || state === "combinedFilters") && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#C46B4A] rounded-full border-2 border-white" />
          )}
        </button>
      </div>
    );
  };

  const renderFilterDrawer = () => {
    // Store state before any narrowing to preserve full type
    const currentState = state;
    
    return (
      <>
        {isFilterDrawerOpen && (
          <div className="fixed inset-0 z-[60] flex items-end">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40" />
            
            {/* Drawer */}
            <div className="relative w-full bg-[#FAF8F5] rounded-t-3xl max-h-[80vh] overflow-y-auto shadow-[0_-8px_32px_rgba(0,0,0,0.12)]">
              {/* Handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-12 h-1.5 bg-[#E8E4DF] rounded-full" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-4 pb-3 border-b border-[#E8E4DF]">
                <h2 className="font-['Fraunces'] text-xl font-semibold text-[#2C2825]">Filters</h2>
                <button className="text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
                  <Icons.X className="w-6 h-6" />
                </button>
              </div>

              {/* Filter Sections */}
              <div className="p-4 space-y-4">
                {/* Type Filter */}
                <div>
                  <button className="flex items-center justify-between w-full mb-2">
                    <div className="flex items-center gap-2">
                      <Icons.Filter className="w-4 h-4 text-[#2E5A7C]" />
                      <span className="font-['Source_Sans_3'] font-semibold text-[#2C2825] text-sm">Type</span>
                    </div>
                    <Icons.ChevronDown className={`w-4 h-4 text-[#7A7470] transition-transform ${expandedSections.type ? 'rotate-180' : ''}`} />
                  </button>
                  <div className="space-y-0.5">
                    {[
                      { type: "All Sparks", count: 42, selected: currentState === "filterDrawerOpen" },
                      { type: "Notes", count: 18, selected: false },
                      { type: "Todos", count: 15, selected: currentState === "filteredTodos" || currentState === "combinedFilters" },
                      { type: "Journal", count: 7, selected: false },
                      { type: "Drafts", count: 2, selected: false },
                    ].map((item) => (
                      <button
                        key={item.type}
                        className="w-full flex items-center justify-between px-2 py-2 rounded-lg transition-colors hover:bg-white/50"
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
                            item.selected ? "bg-[#2E5A7C] border-[#2E5A7C]" : "border-[#E8E4DF]"
                          }`}>
                            {item.selected && <Icons.Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className={`text-xs font-medium ${item.selected ? 'text-[#2E5A7C]' : 'text-[#2C2825]'}`}>
                            {item.type}
                          </span>
                        </div>
                        <span className={`text-[11px] font-semibold ${item.selected ? 'text-[#2E5A7C]' : 'text-[#7A7470]'}`}>
                          {item.count}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Time Range Filter */}
                <div>
                  <button className="flex items-center justify-between w-full mb-2">
                    <div className="flex items-center gap-2">
                      <Icons.Calendar className="w-4 h-4 text-[#6B9B7C]" />
                      <span className="font-['Source_Sans_3'] font-semibold text-[#2C2825] text-sm">Time Range</span>
                    </div>
                    <Icons.ChevronDown className={`w-4 h-4 text-[#7A7470] transition-transform ${expandedSections.timeRange ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {expandedSections.timeRange && (
                    <div className="border border-[#E8E4DF] rounded-xl p-2.5 space-y-2">
                      {/* Month Navigation */}
                      <div className="flex items-center justify-between pt-0.5">
                        <button className="p-0.5 rounded-lg hover:bg-[#F5F1EB] text-[#7A7470] transition-colors">
                          <Icons.ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="font-['Source_Sans_3'] font-semibold text-[#2C2825] text-sm">October 2024</span>
                        <button className="p-0.5 rounded-lg hover:bg-[#F5F1EB] text-[#7A7470] transition-colors">
                          <Icons.ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Day Labels */}
                      <div className="grid grid-cols-7 gap-1">
                        {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                          <div key={i} className="text-center">
                            <span className="text-[10px] font-medium text-[#7A7470]">{day}</span>
                          </div>
                        ))}
                      </div>

                      {/* Calendar Grid */}
                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.map((day, i) => {
                          const isSelected = day.date && (currentState === "combinedFilters" || currentState === "aiFilterActive") && day.date >= 20 && day.date <= 26;
                          return (
                            <div
                              key={i}
                              className={`
                                h-7 w-full rounded-lg flex flex-col items-center justify-center relative transition-colors
                                ${isSelected ? 'bg-[#6B9B7C]/15' : 'hover:bg-[#F5F1EB]'}
                                ${day.date ? 'cursor-pointer' : ''}
                              `}
                            >
                              {day.date && (
                                <>
                                  <span className={`text-[12px] font-['Source_Sans_3'] font-medium ${
                                    isSelected ? 'text-[#6B9B7C]' : 'text-[#2C2825]'
                                  }`}>
                                    {day.date}
                                  </span>
                                  {day.hasActivity && (
                                    <div className={`w-1 h-1 rounded-full mt-0.5 ${
                                      isSelected ? 'bg-[#6B9B7C]' : 'bg-[#2E5A7C]'
                                    }`} />
                                  )}
                                </>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Quick Presets - Moved to bottom */}
                      <div className="grid grid-cols-2 gap-1.5">
                        {[
                          { label: "Today", icon: <Icons.Sun className="w-3.5 h-3.5" /> },
                          { label: "This Week", icon: <Icons.CalendarDays className="w-3.5 h-3.5" /> },
                          { label: "Last 7 Days", icon: <Icons.Calendar className="w-3.5 h-3.5" /> },
                          { label: "Last 30 Days", icon: <Icons.CalendarClock className="w-3.5 h-3.5" /> },
                        ].map((preset) => {
                          const isSelected = preset.label === "Last 7 Days" && (currentState === "combinedFilters" || currentState === "aiFilterActive");
                          return (
                            <button
                              key={preset.label}
                              className={`flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-medium rounded-lg transition-all ${
                                isSelected
                                  ? "bg-[#6B9B7C] text-white shadow-sm"
                                  : "bg-white border border-[#E8E4DF] text-[#2C2825] hover:border-[#6B9B7C] hover:bg-[#F5F1EB]"
                              }`}
                            >
                              {preset.icon}
                              <span>{preset.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Tag Filter */}
                <div>
                  <button className="flex items-center justify-between w-full mb-2">
                    <div className="flex items-center gap-2">
                      <Icons.Tag className="w-4 h-4 text-[#2E5A7C]" />
                      <span className="font-['Source_Sans_3'] font-semibold text-[#2C2825] text-sm">Tags</span>
                    </div>
                    <Icons.ChevronDown className={`w-4 h-4 text-[#7A7470] transition-transform ${expandedSections.tags ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {expandedSections.tags && (
                    <div className="space-y-0.5">
                      {[
                        { tag: "work", count: 24, color: tagColors.primaryBlue, selected: currentState === "combinedFilters" || currentState === "aiFilterActive" },
                        { tag: "urgent", count: 8, color: tagColors.accent, selected: currentState === "combinedFilters" || currentState === "aiFilterActive" },
                        { tag: "personal", count: 6, color: tagColors.green, selected: false },
                        { tag: "project-titan", count: 12, color: tagColors.primaryBlue, selected: false },
                        { tag: "ideas", count: 5, color: tagColors.green, selected: false },
                      ].map((item) => (
                        <button
                          key={item.tag}
                          className="w-full flex items-center gap-2 px-2 py-2 rounded-lg transition-colors hover:bg-white/50"
                        >
                          <div className="w-4 h-4 rounded-md border-2 flex items-center justify-center flex-shrink-0" style={{ borderColor: item.selected ? item.color : '#E8E4DF' }}>
                            {item.selected && <Icons.Check className="w-3 h-3" style={{ color: item.color }} />}
                          </div>
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                          <span className="text-xs font-medium text-[#2C2825] capitalize">{item.tag}</span>
                          <span className="text-[11px] font-semibold ml-auto" style={{ color: item.selected ? item.color : '#7A7470' }}>
                            {item.count}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
    
                {/* Context Filter */}
                <div>
                  <button className="flex items-center justify-between w-full mb-2">
                    <div className="flex items-center gap-2">
                      <Icons.Link2 className="w-4 h-4 text-[#7A7470]" />
                      <span className="font-['Source_Sans_3'] font-semibold text-[#2C2825] text-sm">Context</span>
                    </div>
                    <Icons.ChevronDown className={`w-4 h-4 text-[#7A7470] transition-transform ${expandedSections.context ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {expandedSections.context && (
                    <div className="space-y-0.5">
                      {[
                        { source: "Manual/Captured", count: 12, icon: <Icons.Pen className="w-3.5 h-3.5" />, selected: false },
                        { source: "GitHub", count: 8, icon: <Icons.Github className="w-3.5 h-3.5" />, selected: currentState === "combinedFilters" },
                        { source: "Slack", count: 15, icon: <Icons.MessageSquare className="w-3.5 h-3.5" />, selected: currentState === "combinedFilters" },
                        { source: "RSS/Reading", count: 5, icon: <Icons.Rss className="w-3.5 h-3.5" />, selected: false },
                      ].map((item) => (
                        <button
                          key={item.source}
                          className="w-full flex items-center gap-2 px-2 py-2 rounded-lg transition-colors hover:bg-white/50"
                        >
                          <div className="w-4 h-4 rounded-md border-2 flex items-center justify-center flex-shrink-0" style={{ borderColor: item.selected ? '#2E5A7C' : '#E8E4DF' }}>
                            {item.selected && <Icons.Check className="w-3 h-3 text-[#2E5A7C]" />}
                          </div>
                          <div className="text-[#7A7470]">{item.icon}</div>
                          <span className="text-xs font-medium text-[#2C2825]">{item.source}</span>
                          <span className={`text-[11px] font-semibold ml-auto ${item.selected ? 'text-[#2E5A7C]' : 'text-[#7A7470]'}`}>
                            {item.count}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
    
                {/* AI Smart Filter Button */}
                <div className="px-4 pb-6">
                  <button className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl text-[#2E5A7C] border-2 border-[#2E5A7C]">
                    <div className="relative">
                      <div className="w-6 h-6 rounded-full" style={{
                        background: 'conic-gradient(from 45deg, #5B9BC9 0deg, #4A7A9C 45deg, #2E5A7C 90deg, #1E3D54 135deg, #15293B 180deg, #1E3D54 225deg, #2E5A7C 270deg, #4A7A9C 315deg, #5B9BC9 360deg)',
                        boxShadow: '0 0 12px rgba(46, 90, 124, 0.5), 0 0 20px rgba(91, 155, 201, 0.3)'
                      }} />
                    </div>
                    <span className="font-['Source_Sans_3'] font-semibold">Smart Filter</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  };

  const renderCardTags = (tags: Array<{ name: string; color: string }>) => {
    const maxVisible = 2;
    const visibleTags = tags.slice(0, maxVisible);
    const remainingCount = tags.length - maxVisible;

    return (
      <div className="flex flex-wrap gap-1.5 mt-2">
        {visibleTags.map((tag) => (
          <span
            key={tag.name}
            className="px-2 py-0.5 rounded-full text-[11px] font-medium capitalize text-white"
            style={{ backgroundColor: tag.color }}
          >
            {tag.name}
          </span>
        ))}
        {remainingCount > 0 && (
          <span className="px-2 py-0.5 bg-[#E8E4DF] rounded-full text-[11px] font-medium text-[#7A7470]">
            +{remainingCount} more
          </span>
        )}
      </div>
    );
  };

  const highlightText = (text: string, query: string) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, index) => 
      part.toLowerCase() === query.toLowerCase() ? (
        <span key={index} className="bg-[#FEF3C7] text-[#2C2825] font-semibold">{part}</span>
      ) : (
        <span key={index}>{part}</span>
      )
    );
  };

  const renderItemCard = (type: "note" | "todo" | "journal", title: string, preview: string, date: string, isCompleted: boolean = false, searchQuery?: string, tags: Array<{ name: string; color: string }> = []) => {
    const isTodo = type === "todo";
    return (
      <div className="bg-[#FFFFFF] rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] mb-3 flex gap-4 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] transition-shadow">
        {/* Icon/Checkbox */}
        <div className="flex-shrink-0 mt-1">
          {isTodo ? (
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
              isCompleted ? "bg-[#2E5A7C] border-[#2E5A7C]" : "border-[#C46B4A]"
            }`}>
              {isCompleted && <Icons.Check className="w-3.5 h-3.5 text-white" />}
            </div>
          ) : (
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              type === "note" ? "bg-[#F5F1EB] text-[#2E5A7C]" : "bg-[#F5F1EB] text-[#C46B4A]"
            }`}>
              {type === "note" ? <Icons.FileText className="w-4 h-4" /> : <Icons.Book className="w-4 h-4" />}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start mb-1">
            <h3 className={`font-['Fraunces'] text-lg font-semibold truncate ${isCompleted ? "text-[#A39E99] line-through decoration-[#A39E99]" : "text-[#2C2825]"}`}>
              {searchQuery ? highlightText(title, searchQuery) : title}
            </h3>
            <span className="text-xs text-[#A39E99] whitespace-nowrap ml-2">{date}</span>
          </div>
          <p className={`font-['Source_Sans_3'] text-sm truncate ${isCompleted ? "text-[#A39E99]" : "text-[#7A7470]"}`}>
            {searchQuery ? highlightText(preview, searchQuery) : preview}
          </p>
          {tags.length > 0 && renderCardTags(tags)}
        </div>
      </div>
    );
  };

  const renderDraftCard = (draftType: "todo" | "note" | "update", title: string, preview: string, source: string, expires: string) => {
    const accentColor = draftType === "todo" ? "#C46B4A" : "#2E5A7C";
    const icon = draftType === "todo" ? <Icons.CheckSquare className="w-4 h-4" /> : draftType === "note" ? <Icons.FileText className="w-4 h-4" /> : <Icons.FileEdit className="w-4 h-4" />;
    const typeLabel = draftType === "todo" ? "Create Todo" : draftType === "note" ? "Create Note" : "Update Note";

    return (
      <div className="bg-[#FFFFFF] rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] mb-3 border-l-4" style={{ borderLeftColor: accentColor }}>
        <div className="flex gap-4">
          {/* Icon */}
          <div className="flex-shrink-0 mt-1">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#F5F1EB]" style={{ color: accentColor }}>
              {icon}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {/* Header - Type and Expiry */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wide" style={{ color: accentColor }}>
                {typeLabel}
              </span>
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-[#F5F1EB]" style={{ color: accentColor }}>
                {expires}
              </span>
            </div>
            
            {/* Source Reference */}
            <div className="flex items-center gap-1.5 mb-3">
              <Icons.MessageSquare className="w-3 h-3 text-[#A39E99]" />
              <span className="text-xs text-[#A39E99]/80 font-medium">
                {source}
              </span>
            </div>

            <p className="font-['Source_Sans_3'] text-sm text-[#7A7470] mb-3 leading-relaxed">
              {preview}
            </p>

            <div className="flex gap-2">
              <button className="flex-1 bg-[#2E5A7C] text-white py-2 rounded-lg text-sm font-medium hover:bg-[#1E3D54] transition-colors flex items-center justify-center gap-1">
                <Icons.Check className="w-3.5 h-3.5" /> Approve
              </button>
              <button className="px-3 py-2 border border-[#E8E4DF] bg-white rounded-lg text-[#7A7470] hover:bg-[#FAF8F5]">
                <Icons.Pencil className="w-3.5 h-3.5" />
              </button>
              <button className="px-3 py-2 border border-[#E8E4DF] bg-white rounded-lg text-[#C46B4A] hover:bg-[#FAF8F5]">
                <Icons.X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderEmptyState = () => (
    <div className="flex flex-col items-center justify-center h-[50vh] px-8 text-center">
      <img 
        src="./images/empty-notebook.jpg" 
        alt="An open textured paper notebook with no writing, soft lighting" 
        data-context="Empty state illustration for library"
        className="w-40 h-40 object-cover rounded-full mb-6 border-4 border-[#FFFFFF] shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
      />
      <h2 className="font-['Fraunces'] text-2xl font-semibold text-[#2C2825] mb-3">
        Your Library is Empty
      </h2>
      <p className="font-['Source_Sans_3'] text-[#7A7470] mb-6">
        Capture your first thought, idea, or task to get started.
      </p>
    </div>
  );

  // --- Main Render ---

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-['Source_Sans_3'] pb-4">
      {/* Filter Drawer Overlay */}
      {renderFilterDrawer()}

      {/* Header */}
      <header className="px-6 pt-12 pb-4 bg-[#FAF8F5] sticky top-0 z-10">
        <div className="flex justify-between items-end mb-4">
          <h1 className="font-['Fraunces'] text-3xl font-semibold text-[#2C2825]">
            Sparks
          </h1>
          <button className="text-[#2E5A7C] font-medium text-sm flex items-center gap-1">
            <Icons.ArrowDownUp className="w-4 h-4" /> Sort
          </button>
        </div>
        {renderSearchBar()}
      </header>

      {/* Content */}
      <main className="px-6">
        {/* Active Filter Chips */}
        {renderActiveFilterChips()}

        {/* Results Count */}
        {(state !== "emptyState" && state !== "default" && state !== "filterDrawerOpen") && (
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-[#7A7470]">
              Showing <span className="font-semibold text-[#2C2825]">{
                state === "filteredTodos" || state === "combinedFilters" ? "15" :
                state === "aiFilterActive" ? "3" :
                state === "searchActive" ? "2" :
                "42"
              }</span> sparks
            </p>
          </div>
        )}

        {state === "emptyState" && renderEmptyState()}

        {state === "default" && (
          <div className="space-y-1">
            {renderItemCard("note", "Meeting Notes: Q4 Planning", "Discussed budget allocation and team expansion...", "2h ago", false, undefined, [{ name: "work", color: tagColors.primaryBlue }, { name: "urgent", color: tagColors.accent }])}
            {renderItemCard("journal", "Tuesday Reflection", "Felt particularly productive in the morning block...", "Yesterday", false, undefined, [{ name: "personal", color: tagColors.green }])}
            {renderItemCard("todo", "Review API Documentation", "Check for inconsistencies in the new endpoints...", "Today", false, undefined, [{ name: "project-titan", color: tagColors.primaryBlue }, { name: "work", color: tagColors.primaryBlue }])}
            {renderItemCard("todo", "Email Marketing Team", "Send over the final assets for the campaign", "Yesterday", true, undefined, [{ name: "work", color: tagColors.primaryBlue }])}
          </div>
        )}

        {state === "filteredTodos" && (
          <div className="space-y-1">
            {renderItemCard("todo", "Review API Documentation", "Check for inconsistencies in the new endpoints...", "Today", false, undefined, [{ name: "project-titan", color: tagColors.primaryBlue }, { name: "urgent", color: tagColors.accent }])}
            {renderItemCard("todo", "Email Marketing Team", "Send over the final assets for the campaign", "Yesterday", true, undefined, [{ name: "work", color: tagColors.primaryBlue }])}
            {renderItemCard("todo", "Update Dependencies", "Run npm audit and fix vulnerabilities", "Oct 24", false, undefined, [{ name: "project-titan", color: tagColors.primaryBlue }])}
          </div>
        )}

        {state === "filterDrawerOpen" && (
          <div className="space-y-1 opacity-50">
            {renderItemCard("note", "Meeting Notes: Q4 Planning", "Discussed budget allocation and team expansion...", "2h ago", false, undefined, [{ name: "work", color: tagColors.primaryBlue }, { name: "urgent", color: tagColors.accent }])}
            {renderItemCard("journal", "Tuesday Reflection", "Felt particularly productive in the morning block...", "Yesterday", false, undefined, [{ name: "personal", color: tagColors.green }])}
            {renderItemCard("todo", "Review API Documentation", "Check for inconsistencies in the new endpoints...", "Today", false, undefined, [{ name: "project-titan", color: tagColors.primaryBlue }, { name: "work", color: tagColors.primaryBlue }])}
          </div>
        )}

        {state === "combinedFilters" && (
          <div className="space-y-1">
            {renderItemCard("todo", "Review API Documentation", "Check for inconsistencies in the new endpoints...", "Today", false, undefined, [{ name: "project-titan", color: tagColors.primaryBlue }, { name: "work", color: tagColors.primaryBlue }, { name: "urgent", color: tagColors.accent }])}
            {renderItemCard("todo", "Email Marketing Team", "Send over the final assets for the campaign", "Yesterday", false, undefined, [{ name: "work", color: tagColors.primaryBlue }, { name: "urgent", color: tagColors.accent }])}
          </div>
        )}

        {state === "aiFilterActive" && (
          <div className="space-y-1">
            {renderItemCard("todo", "Review API Documentation", "Check for inconsistencies in the new endpoints...", "Today", false, undefined, [{ name: "project-titan", color: tagColors.primaryBlue }, { name: "work", color: tagColors.primaryBlue }, { name: "urgent", color: tagColors.accent }])}
            {renderItemCard("todo", "Email Marketing Team", "Send over the final assets for the campaign", "Yesterday", false, undefined, [{ name: "work", color: tagColors.primaryBlue }, { name: "urgent", color: tagColors.accent }])}
            {renderItemCard("note", "Urgent: Auth Module Review", "The OAuth2 integration is blocking deployment", "2h ago", false, undefined, [{ name: "work", color: tagColors.primaryBlue }, { name: "urgent", color: tagColors.accent }])}
          </div>
        )}

        {state === "searchActive" && (
          <div className="space-y-1">
            {renderItemCard("note", "Project Titan Ideas", "Brainstorming session outcomes...", "1d ago", false, "project", [{ name: "project-titan", color: tagColors.primaryBlue }, { name: "ideas", color: tagColors.green }])}
            {renderItemCard("todo", "Project Titan Setup", "Initialize the repository structure", "2d ago", false, "project", [{ name: "project-titan", color: tagColors.primaryBlue }, { name: "work", color: tagColors.primaryBlue }])}
          </div>
        )}
      </main>

      {renderBottomNav()}
      {renderFAB()}
    </div>
  );
};

export default ItemsViewScreen;
