import React from "react";
import * as Icons from "lucide-react";

export interface ItemDetailViewScreenProps {
  state: string;
}

/**
 * States:
 * - noteMode: Spark type is "Note".
 * - todoMode: Spark type is "Todo".
 * - journalMode: Spark type is "Journal".
 * - reminderMode: Spark type is "Reminder".
 * - reminderModeDropdownOpen: Spark type is "Reminder" with type selector dropdown expanded.
 * - draftEditMode: Item Detail View is opened for editing a pending draft.
 * - moreMenuOpen: Draft editing mode with more menu (three dots) expanded showing draft-specific context menu options.
 * - moreMenuOpenNormal: Normal mode (Note/Todo/Journal/Reminder) with more menu expanded showing spark actions.
 * - tagSelectionOpen: Tag selection bottom sheet is visible with "Create New Tag" section collapsed (default state).
 * - tagSelectionOpenExpanded: Tag selection bottom sheet is visible with "Create New Tag" section expanded.
 */
const ItemDetailViewScreen: React.FC<ItemDetailViewScreenProps> = ({ state }) => {
  // --- Sub-Components ---

  const isTodo = state === "todoMode" || state === "todoMode_moreMenuOpen";
  const isJournal = state === "journalMode" || state === "journalMode_moreMenuOpen";
  const isReminder = state === "reminderMode" || state === "reminderModeDropdownOpen" || state === "reminderMode_moreMenuOpen";
  const isNote = state === "noteMode" || state.startsWith("noteMode_");
  const isDraftMode = state === "draftEditMode" || state === "moreMenuOpen";
  const isDropdownOpen = state === "reminderModeDropdownOpen";
  const isMoreMenuOpen = state === "moreMenuOpen" || state === "moreMenuOpenNormal" || state.endsWith("_moreMenuOpen");
  const isDraftMoreMenu = state === "moreMenuOpen";
  const isTagSelectionOpen = state === "tagSelectionOpen" || state === "tagSelectionOpenExpanded";
  const isTagCreateExpanded = state === "tagSelectionOpenExpanded";
  const draftType = "Note";

  
  // Tag styling
  const isCompactTags = true;

  const renderHeader = () => (
    <header className="px-6 pt-12 pb-2 bg-[#FAF8F5] flex items-center justify-between sticky top-0 z-10">
      {/* Left side: Back button + Type selector */}
      <div className="flex items-center gap-3">
        <button className="p-2 -ml-2 rounded-full hover:bg-[#F5F1EB] text-[#2C2825]">
          <Icons.ArrowLeft className="w-6 h-6" />
        </button>

        {/* Type Selector */}
        <div className="relative">
          <button className="flex items-center gap-2 font-['Fraunces'] font-semibold text-[#2C2825] text-2xl py-1 hover:text-[#2E5A7C] transition-colors">
            <span className="capitalize">{isDraftMode || isMoreMenuOpen ? draftType : (isReminder ? 'Reminder' : state.replace("Mode", ""))}</span>
            <Icons.ChevronDown className={`w-5 h-5 text-[#7A7470] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-2 w-44 bg-white rounded-lg shadow-md border border-[#E8E4DF] overflow-hidden z-50">
              {[
                { id: 'Note', label: 'Note' },
                { id: 'Todo', label: 'Todo' },
                { id: 'Journal', label: 'Journal' },
                { id: 'Reminder', label: 'Reminder' }
              ].map((type) => {
                const isSelected = type.id === (isReminder ? 'Reminder' : ((state as string).replace("Mode", "")));
                return (
                  <button
                    key={type.id}
                    className={`w-full flex items-center justify-between px-4 py-3 font-['Fraunces'] text-base font-medium transition-colors ${
                      isSelected 
                        ? 'bg-[#F5F1EB] text-[#2E5A7C]'
                        : 'text-[#2C2825] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    <span>{type.label}</span>
                    {isSelected && (
                      <Icons.Check className="w-4 h-4 text-[#2E5A7C]" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Right side: More menu */}
      <div className="relative">
        <button className="text-[#7A7470] hover:text-[#C46B4A] transition-colors">
          <Icons.MoreVertical className="w-6 h-6" />
        </button>

        {/* More Menu Dropdown */}
        {isMoreMenuOpen && (
          <div className="fixed top-20 right-6 w-48 bg-white rounded-xl shadow-lg border border-[#E8E4DF] overflow-hidden z-50">
            {isDraftMoreMenu ? (
              // Draft mode menu items
              [
                { id: 'cancel', label: 'Cancel Editing', icon: 'X', color: 'text-[#2C2825]' },
                { id: 'viewOriginal', label: 'View Original Draft', icon: 'Eye', color: 'text-[#2C2825]' },
                { id: 'delete', label: 'Delete Draft', icon: 'Trash2', color: 'text-[#C46B4A]' }
              ].map((item) => {
                const IconComponent = Icons[item.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
                return (
                  <button
                    key={item.id}
                    className={`w-full flex items-center gap-3 px-4 py-3 font-['Source_Sans_3'] text-sm transition-colors hover:bg-[#F5F1EB] ${item.color}`}
                  >
                    <IconComponent className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })
            ) : (
              // Normal mode menu items
              [
                { id: 'archive', label: 'Archive Spark', icon: 'Archive', color: 'text-[#2C2825]' },
                { id: 'duplicate', label: 'Duplicate Spark', icon: 'Copy', color: 'text-[#2C2825]' },
                { id: 'share', label: 'Share Spark', icon: 'Share2', color: 'text-[#2C2825]' },
                { id: 'sendToSynthesis', label: 'Send to Synthesis', icon: 'Sparkles', color: 'text-[#2E5A7C]' },
                { id: 'delete', label: 'Delete Spark', icon: 'Trash2', color: 'text-[#C46B4A]' }
              ].map((item) => {
                const IconComponent = Icons[item.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
                return (
                  <button
                    key={item.id}
                    className={`w-full flex items-center gap-3 px-4 py-3 font-['Source_Sans_3'] text-sm transition-colors hover:bg-[#F5F1EB] ${item.color}`}
                  >
                    {item.id === 'sendToSynthesis' ? (
                      <div className="w-4 h-4 rounded-full" style={{
                        background: 'conic-gradient(from 45deg, #5B9BC9 0deg, #4A7A9C 45deg, #2E5A7C 90deg, #1E3D54 135deg, #15293B 180deg, #1E3D54 225deg, #2E5A7C 270deg, #4A7A9C 315deg, #5B9BC9 360deg)',
                        boxShadow: '0 0 8px rgba(46, 90, 124, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.2)'
                      }} />
                    ) : (
                      <IconComponent className="w-4 h-4" />
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
    </header>
  );

  const renderDraftBanner = () => (
    <div className="px-6 mb-3">
      <div className="bg-[#FFF5F2] border border-[#FFE8E0] rounded-xl px-4 py-3 flex items-center gap-3">
        <div className="p-1.5 bg-[#FFE8E0] rounded-lg">
          <Icons.FileEdit className="w-4 h-4 text-[#C46B4A]" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-[#C46B4A]">Editing Draft</p>
          <p className="text-xs text-[#7A7470]">From: Weekly Reflection Synthesis</p>
        </div>
      </div>
    </div>
  );

  const renderMetaFields = () => (
    <div className="px-6 mb-3 flex flex-wrap gap-1.5">
      {/* Todo Fields */}
      {(isTodo || isDraftMode) && (
        <>
          <button className="flex items-center gap-1 px-2 py-1 bg-[#C46B4A] rounded-full hover:bg-[#A8553D] transition-colors">
            <Icons.Calendar className="w-3 h-3 text-[#FFFFFF]" />
            <span className="text-[11px] font-medium text-[#FFFFFF]">Due: Tomorrow</span>
          </button>
          <div className="flex items-center gap-1 px-2 py-1 bg-[#C46B4A] rounded-full">
            <Icons.CheckCircle className="w-3 h-3 text-[#FFFFFF]" />
            <span className="text-[11px] font-medium text-[#FFFFFF]">Active</span>
          </div>
        </>
      )}

      {/* Reminder Fields */}
      {isReminder && (
        <button className="flex items-center gap-1 px-2 py-1 bg-[#C46B4A] rounded-full">
          <Icons.Bell className="w-3 h-3 text-[#FFFFFF]" />
          <span className="text-[11px] font-medium text-[#FFFFFF]">Set for 9:00 AM</span>
        </button>
      )}

      {/* Journal Fields */}
      {isJournal && (
        <div className="flex items-center gap-2 text-[#7A7470] text-sm font-['Fraunces'] italic">
          <Icons.PenLine className="w-4 h-4" />
          <span>October 26, 2023</span>
        </div>
      )}
    </div>
  );

  const renderTags = () => {
    // Enhanced tag data with colors, icons, and usage counts
    const sampleTags = [
      { name: "work", color: "#2E5A7C", icon: "Briefcase", count: 12 },
      { name: "project-titan", color: "#C46B4A", icon: "Rocket", count: 8 },
      { name: "urgent", color: "#B8765A", icon: "AlertCircle", count: 5 },
      { name: "personal", color: "#6B9B7C", icon: "User", count: 3 }
    ];
    
    // Default: Compact tags styling
    return (
      <div className="px-6 mb-4">
        <div className="flex flex-wrap gap-1.5">
          {sampleTags.map((tag) => {
            const TagIcon = Icons[tag.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
            return (
              <button
                key={tag.name}
                className="group flex items-center gap-1.5 px-2.5 py-1.5 rounded-full hover:opacity-90 transition-colors"
                style={{ backgroundColor: tag.color }}
              >
                <TagIcon className="w-3 h-3 text-[#FFFFFF]" />
                <span className="text-[11px] font-medium text-[#FFFFFF] capitalize">{tag.name}</span>
                <Icons.X className="w-2.5 h-2.5 text-[#FFFFFF]/70 group-hover:text-[#FFFFFF]" />
              </button>
            );
          })}
          <button className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#2E5A7C]/80 rounded-full hover:bg-[#2E5A7C] transition-colors">
            <Icons.Plus className="w-3 h-3 text-[#FFFFFF]" />
            <span className="text-[11px] font-medium text-[#FFFFFF]">Add</span>
          </button>
        </div>
      </div>
    );
  };

  const renderTitle = () => {
    // Only Note mode has a separate title field
    if (!isNote) return null;
    
    return (
      <div className="px-6 mb-3">
        <textarea
          className="w-full bg-transparent border-none outline-none resize-none font-['Fraunces'] text-3xl font-semibold text-[#2C2825] placeholder:text-[#A39E99] pr-2"
          placeholder="Title"
          rows={2}
          defaultValue="Project Architecture Notes"
        />
      </div>
    );
  };

  const renderBody = () => {
    // Journal Mode gets ruled lines
    if (isJournal) {
      return (
        <div
          className="px-6 min-h-[50vh] relative pt-[33px]"
          style={{
            backgroundImage: 'repeating-linear-gradient(#E8E4DF, #E8E4DF 1px, transparent 1px, transparent 40px)',
            backgroundSize: '100% 40px',
            backgroundPosition: '0 33px'
          }}
        >
          <textarea
            className="w-full h-[60vh] bg-transparent border-none outline-none resize-none font-['Source_Sans_3'] text-lg text-[#2C2825] leading-[40px] placeholder:text-[#A39E99] placeholder:opacity-50"
            placeholder="Start writing your entry here..."
            defaultValue="Today marked a significant breakthrough in the project architecture. I finally figured out how to decouple the auth service from the main API gateway."
          />
        </div>
      );
    }

    // Todo Mode - render checkboxes as interactive UI elements
    if (isTodo) {
      const todoContent = "- [x] Decouple auth service\n- [ ] Update API documentation\n- [ ] Deploy staging environment";
      const lines = todoContent.split('\n');
      
      return (
        <div className="px-6 min-h-[50vh]">
          <div className="space-y-3">
            {lines.map((line, index) => {
              const isChecked = line.startsWith('- [x]');
              const text = line.replace(/^- \[[ x]\]\s*/, '');
              return (
                <div key={index} className="flex items-start gap-3 cursor-pointer group">
                  <div className="flex-shrink-0 mt-0.5">
                    {isChecked ? (
                      <div className="w-5 h-5 rounded border-2 border-[#2E5A7C] bg-[#2E5A7C] flex items-center justify-center">
                        <Icons.Check className="w-3.5 h-3.5 text-white" />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded border-2 border-[#C8C4BF] bg-white group-hover:border-[#2E5A7C] transition-colors" />
                    )}
                  </div>
                  <span className={`flex-1 text-[16px] leading-relaxed ${isChecked ? 'text-[#A39E99] line-through' : 'text-[#2C2825]'}`}>
                    {text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    // Note / Reminder - just the body content
    return (
      <div className="px-6 min-h-[50vh]">
        <textarea
          className="w-full h-[50vh] bg-transparent border-none outline-none resize-none font-['Source_Sans_3'] text-[16px] text-[#2C2825] leading-relaxed placeholder:text-[#A39E99]"
          placeholder="Start typing..."
          defaultValue="Key points from the meeting: 1. Focus on performance 2. Reduce memory footprint 3. Refactor the legacy module"
        />
      </div>
    );
  };

  const renderFooter = () => {
    if (isDraftMode) {
      return (
        <footer className="px-6 py-4 bg-[#FAF8F5] border-t border-[#E8E4DF] flex justify-between items-center">
          <div className="text-xs text-[#A39E99] flex items-center gap-2">
            <Icons.FileEdit className="w-3 h-3" />
            <span>Draft editing in progress</span>
          </div>
          <button className="bg-[#2E5A7C] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-[#1E3D54] transition-colors flex items-center gap-2">
            <Icons.Check className="w-4 h-4" />
            <span>Approve Edited</span>
          </button>
        </footer>
      );
    }

    return (
      <footer className="px-6 py-4 bg-[#FAF8F5] border-t border-[#E8E4DF] flex justify-between items-center">
        <div className="text-xs text-[#A39E99] flex items-center gap-2">
          <Icons.Globe className="w-3 h-3" />
          <span>Last edited just now</span>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-[#7A7470] hover:text-[#2E5A7C]">
            <Icons.Share2 className="w-5 h-5" />
          </button>
          <button className="p-2 text-[#2E5A7C]">
            <div className="w-5 h-5 rounded-full" style={{
              background: 'conic-gradient(from 45deg, #5B9BC9 0deg, #4A7A9C 45deg, #2E5A7C 90deg, #1E3D54 135deg, #15293B 180deg, #1E3D54 225deg, #2E5A7C 270deg, #4A7A9C 315deg, #5B9BC9 360deg)',
              boxShadow: '0 0 8px rgba(46, 90, 124, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.2)'
            }} />
          </button>
          <button className="p-2 text-[#7A7470] hover:text-[#C46B4A]">
            <Icons.Trash2 className="w-5 h-5" />
          </button>
        </div>
      </footer>
    );
  };

  const renderBottomNav = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#FFFFFF] border-t border-[#E8E4DF] px-6 py-3 pb-6 z-50 flex justify-between items-center shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
      <button className="flex flex-col items-center gap-1 text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
        <Icons.Rss className="w-6 h-6" />
        <span className="font-['Source_Sans_3'] text-xs font-medium">Feed</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
        <div className="w-6 h-6 rounded-full" style={{
          background: 'conic-gradient(from 45deg, #5B9BC9 0deg, #4A7A9C 45deg, #2E5A7C 90deg, #1E3D54 135deg, #15293B 180deg, #1E3D54 225deg, #2E5A7C 270deg, #4A7A9C 315deg, #5B9BC9 360deg)',
          boxShadow: '0 0 12px rgba(46, 90, 124, 0.4), inset 0 1px 2px rgba(255, 255, 255, 0.2)'
        }} />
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

  const renderTagSelectionModal = () => {
    // Popular tags data - simplified
    const popularTags = [
      { name: "work", color: "#2E5A7C", icon: "Briefcase", selected: true },
      { name: "project-titan", color: "#C46B4A", icon: "Rocket", selected: true },
      { name: "urgent", color: "#B8765A", icon: "AlertCircle", selected: true },
      { name: "personal", color: "#6B9B7C", icon: "User", selected: true },
      { name: "learning", color: "#4A7A9C", icon: "Book", selected: false },
      { name: "meeting", color: "#7A7470", icon: "Users", selected: false },
    ];

    // Color options for new tags
    const colorOptions = [
      "#2E5A7C", // Primary Blue
      "#C46B4A", // Accent Orange
      "#4A7A9C", // Light Blue
      "#6B9B7C", // Green
      "#B8765A", // Light Orange
      "#7A7470", // Gray
    ];

    // Icon options for new tags - simplified set
    const iconOptions = [
      { id: "Tag", icon: "Tag" },
      { id: "Briefcase", icon: "Briefcase" },
      { id: "User", icon: "User" },
      { id: "Star", icon: "Star" },
      { id: "AlertCircle", icon: "AlertCircle" },
      { id: "Book", icon: "Book" },
      { id: "Heart", icon: "Heart" },
      { id: "Rocket", icon: "Rocket" },
    ];

    // Default selections for display purposes
    const selectedColor = colorOptions[0];
    const selectedIcon = iconOptions[0].id;

    return (
      <div className="absolute inset-0 z-[60] flex flex-col justify-end">
        <div className="absolute inset-0 bg-[#2C2825] opacity-40" />
        <div className="bg-[#FFFFFF] rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-6 relative z-40 max-h-[75vh] overflow-y-auto">
          {/* Handle bar */}
          <div className="w-12 h-1 bg-[#E8E4DF] rounded-full mx-auto mb-5" />
          
          {/* Header */}
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-['Fraunces'] text-lg font-semibold text-[#2C2825]">
              Select Tags
            </h3>
            <button className="p-2 hover:bg-[#F5F1EB] rounded-full transition-colors">
              <Icons.X className="w-5 h-5 text-[#7A7470]" />
            </button>
          </div>
          
          {/* Popular Tags - always visible */}
          <div className="mb-6 flex flex-wrap gap-2">
            {popularTags.map((tag) => {
                const TagIcon = Icons[tag.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
                return (
                  <button
                    key={tag.name}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all hover:opacity-90 ${
                      tag.selected ? 'opacity-100' : 'opacity-60'
                    }`}
                    style={{ backgroundColor: tag.color }}
                  >
                    <TagIcon className="w-3.5 h-3.5 text-[#FFFFFF]" />
                    <span className="text-[12px] font-medium text-[#FFFFFF] capitalize">{tag.name}</span>
                    {tag.selected && (
                      <Icons.Check className="w-3 h-3 text-[#FFFFFF] ml-0.5" />
                    )}
                  </button>
                );
              })}
            </div>
          
          {/* Create New Tag Section - collapsible */}
          <div className="border-t border-[#E8E4DF] pt-5">
            {!isTagCreateExpanded ? (
              // Collapsed state - show expand button
              <button className="w-full flex items-center justify-center gap-2 py-3 text-[#2E5A7C] font-['Source_Sans_3'] text-sm font-medium hover:bg-[#FAF8F5] rounded-lg transition-colors">
                <Icons.Plus className="w-4 h-4" />
                <span>Create New Tag</span>
              </button>
            ) : (
              // Expanded state - show full creation fields
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-['Source_Sans_3'] text-xs font-semibold text-[#7A7470] uppercase tracking-wider">
                    Create New Tag
                  </h4>
                  <button className="p-1.5 hover:bg-[#F5F1EB] rounded-lg transition-colors text-[#7A7470]">
                    <Icons.X className="w-4 h-4" />
                  </button>
                </div>
                
                {/* Tag Name Input */}
                <div className="mb-3">
                  <input
                    type="text"
                    placeholder="Tag name..."
                    className="w-full bg-[#FAF8F5] border border-[#E8E4DF] rounded-lg py-2.5 px-3 text-[14px] text-[#2C2825] placeholder:text-[#A39E99] focus:outline-none focus:border-[#2E5A7C] font-['Source_Sans_3']"
                  />
                </div>
                
                {/* Color & Icon Pickers - side by side rows */}
                <div className="space-y-3 mb-4">
                  {/* Color Picker - compact row */}
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#7A7470] w-12">Color</span>
                    <div className="flex gap-2 flex-1">
                      {colorOptions.map((color) => (
                        <button
                          key={color}
                          className={`w-7 h-7 rounded-full border-2 transition-all hover:scale-105 ${
                            selectedColor === color ? 'border-[#2C2825] scale-105' : 'border-white'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                  
                  {/* Icon Picker - compact row */}
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#7A7470] w-12">Icon</span>
                    <div className="flex gap-1.5 flex-1 justify-between">
                      {iconOptions.map((option) => {
                        const IconComponent = Icons[option.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
                        return (
                          <button
                            key={option.id}
                            className={`p-1.5 rounded-lg border-2 transition-all hover:bg-[#F5F1EB] ${
                              selectedIcon === option.id ? 'border-[#2E5A7C] bg-[#F5F1EB]' : 'border-[#E8E4DF]'
                            }`}
                          >
                            <IconComponent
                              className={`w-4 h-4 ${selectedIcon === option.id ? 'text-[#2E5A7C]' : 'text-[#7A7470]'}`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
                
                {/* Create Button */}
                <button className="w-full bg-[#2E5A7C] text-white font-['Source_Sans_3'] py-2.5 rounded-lg text-sm font-medium hover:bg-[#1E3D54] transition-colors flex items-center justify-center gap-1.5">
                  <Icons.Plus className="w-3.5 h-3.5" />
                  Create Tag
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // --- Main Render ---

  return (
    <div className="min-h-screen bg-[#FAF8F5] font-['Source_Sans_3'] flex flex-col pb-32 relative">
      {renderHeader()}
      {isDraftMode && renderDraftBanner()}
      {renderMetaFields()}
      {renderTitle()}
      {renderBody()}
      {renderTags()}
      {renderFooter()}
      {renderBottomNav()}
      {isTagSelectionOpen && renderTagSelectionModal()}
    </div>
  );
};

export default ItemDetailViewScreen;
