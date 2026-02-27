import React from "react";
import * as Icons from "lucide-react";

export interface SynthesisViewScreenProps {
  state: string;
}

/**
 * States:
 * - conversationList: The initial view showing a list of recent Synthesis sessions.
 * - allConversations: Shows complete history of all conversations with pagination.
 * - allConversationsFiltered: Same as allConversations but with a time filter active.
 * - allConversationsCustom: Same as allConversations but with a custom date range filter active. Shows a date range picker bottom sheet.
 * - activeChat: A conversation is active. Shows message bubbles and input bar with sapphire orb avatar for AI messages.
 * - aiThinking: The AI is processing a request with a sapphire orb thinking indicator featuring a subtle pulse animation.
 * - draftProposal: The AI has suggested an action. A Draft Preview Card is embedded in the chat.
 * - draftApproval: A modal overlay showing full details of a proposed change.
 * - contextSelector: A bottom sheet open to attach items to the conversation context.
 * - moreMenuOpen: The more menu (three dots) in the chat header is tapped, showing a dropdown with Rename, Share, Export, View Context, and Delete options.
 * - viewContext: A bottom sheet showing the current context window contents - which Items and FeedEntries are included in the AI's context. Read-only view with source icons, titles, and previews.
 */

const SynthesisViewScreen: React.FC<SynthesisViewScreenProps> = ({ state }) => {
  // --- Styles ---
  
  const orbStyles = `
    /* Sapphire Crystal Orb - Main AI Avatar */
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
    
    /* Sapphire Orb with Pulse Animation - For Thinking Indicator */
    .orb-crystal-sapphire-pulse {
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
      animation: sapphire-pulse 2s ease-in-out infinite;
    }
    
    @keyframes sapphire-pulse {
      0%, 100% {
        box-shadow: 
          0 0 24px rgba(46, 90, 124, 0.4),
          0 0 40px rgba(46, 90, 124, 0.2),
          inset 0 2px 4px rgba(255, 255, 255, 0.2);
        transform: scale(1);
      }
      50% {
        box-shadow: 
          0 0 32px rgba(46, 90, 124, 0.6),
          0 0 56px rgba(46, 90, 124, 0.3),
          inset 0 2px 4px rgba(255, 255, 255, 0.2);
        transform: scale(1.05);
      }
    }
    
    /* Glow effect for thinking indicator */
    .orb-crystal-glow {
      position: absolute;
      inset: -16px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(91, 155, 201, 0.2) 0%, transparent 60%);
      animation: glow-pulse 2s ease-in-out infinite;
    }
    
    @keyframes glow-pulse {
      0%, 100% {
        opacity: 0.6;
        transform: scale(1);
      }
      50% {
        opacity: 1;
        transform: scale(1.1);
      }
    }
    
    /* Sparky Particles */
    .orb-particle {
      position: absolute;
      border-radius: 50%;
      opacity: 0;
      animation: particle-twinkle 2s ease-in-out infinite;
    }
    
    .orb-particle-1 {
      width: 6px;
      height: 6px;
      top: -14px;
      left: 50%;
      margin-left: -3px;
      animation-delay: 0s;
      background: #5B9BC9;
    }
    
    .orb-particle-2 {
      width: 4px;
      height: 4px;
      top: 4px;
      right: -16px;
      animation-delay: 0.4s;
      background: #4A7A9C;
    }
    
    .orb-particle-3 {
      width: 5px;
      height: 5px;
      bottom: -12px;
      right: -10px;
      animation-delay: 0.8s;
      background: #5B9BC9;
    }
    
    .orb-particle-4 {
      width: 4px;
      height: 4px;
      bottom: 4px;
      left: -14px;
      animation-delay: 1.2s;
      background: #4A7A9C;
    }
    
    .orb-particle-5 {
      width: 3px;
      height: 3px;
      top: -8px;
      left: -10px;
      animation-delay: 0.2s;
      background: #2E5A7C;
    }
    
    .orb-particle-6 {
      width: 5px;
      height: 5px;
      bottom: -8px;
      left: 50%;
      margin-left: -2.5px;
      animation-delay: 1.0s;
      background: #5B9BC9;
    }
    
    .orb-particle-7 {
      width: 4px;
      height: 4px;
      top: 50%;
      right: -12px;
      margin-top: -2px;
      animation-delay: 1.4s;
      background: #4A7A9C;
    }
    
    .orb-particle-8 {
      width: 3px;
      height: 3px;
      top: 50%;
      left: -12px;
      margin-top: -1.5px;
      animation-delay: 1.6s;
      background: #2E5A7C;
    }
    
    @keyframes particle-twinkle {
      0%, 100% {
        opacity: 0.2;
        transform: scale(0.6);
      }
      50% {
        opacity: 1;
        transform: scale(1.2);
      }
    }
  `;

  // --- Sub-Components ---

  const renderBottomNav = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#FFFFFF] border-t border-[#E8E4DF] px-6 py-3 pb-6 z-10 flex justify-between items-center shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
      <button className="flex flex-col items-center gap-1 text-[#7A7470] hover:text-[#2E5A7C] transition-colors">
        <Icons.Rss className="w-6 h-6" />
        <span className="font-['Source_Sans_3'] text-xs font-medium">Feed</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-[#2E5A7C]">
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

  const renderConversationItem = (
    title: string,
    preview: string,
    date: string,
    isActive: boolean = false
  ) => (
    <div
      className={`p-5 rounded-2xl mb-4 transition-all cursor-pointer border ${
        isActive
          ? "bg-[#FFFFFF] border-[#2E5A7C] shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
          : "bg-[#FFFFFF] border-[#E8E4DF] shadow-[0_2px_6px_rgba(0,0,0,0.03)]"
      }`}
    >
      <div className="flex justify-between items-start mb-2">
        <h3
          className={`font-['Fraunces'] text-lg font-semibold ${
            isActive ? "text-[#2E5A7C]" : "text-[#2C2825]"
          }`}
        >
          {title}
        </h3>
        <span className="text-xs font-['Source_Sans_3'] text-[#7A7470] uppercase tracking-wide font-medium">
          {date}
        </span>
      </div>
      <p className="font-['Source_Sans_3'] text-sm text-[#7A7470] line-clamp-2 leading-relaxed">
        {preview}
      </p>
    </div>
  );

  const renderMessageBubble = (role: "user" | "assistant", content: string) => {
    const isUser = role === "user";
    return (
      <div
        className={`flex mb-6 ${isUser ? "justify-end" : "justify-start"}`}
      >
        <div
          className={`max-w-[85%] p-5 rounded-2xl shadow-sm relative ${
            isUser
              ? "bg-[#FFFFFF] border-2 border-[#2E5A7C] rounded-tr-sm"
              : "bg-[#F5F1EB] rounded-tl-sm border border-[#E8E4DF]"
          }`}
        >
          {!isUser && (
            <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full orb-crystal-sapphire border-2 border-[#FAF8F5]" />
          )}
          <p
            className={`font-['Source_Sans_3'] text-[15px] leading-relaxed ${
              isUser ? "text-[#2C2825]" : "text-[#2C2825]"
            }`}
          >
            {content}
          </p>
        </div>
      </div>
    );
  };

  const renderDraftCard = () => (
    <div className="flex justify-start mb-6">
      <div className="max-w-[90%]">
        {/* Draft Card */}
        <div className="bg-[#FFFFFF] border border-[#E8E4DF] rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.06)] overflow-hidden">
          <div className="bg-[#F5F1EB] px-4 py-2 border-b border-[#E8E4DF] flex items-center gap-2">
            <Icons.FileEdit className="w-4 h-4 text-[#C46B4A]" />
            <span className="font-['Fraunces'] text-sm font-semibold text-[#C46B4A]">
              Proposed Action
            </span>
          </div>
          <div className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 rounded border-2 border-[#C46B4A] flex items-center justify-center">
                <Icons.Check className="w-3 h-3 text-[#C46B4A]" />
              </div>
              <span className="font-['Source_Sans_3'] font-medium text-[#C46B4A]">
                Create Todo
              </span>
            </div>
            <p className="font-['Source_Sans_3'] text-[#2C2825] mb-4 text-sm leading-relaxed">
              Review Slack thread regarding API changes and draft response
              email.
            </p>
            <div className="flex gap-3">
              <button className="flex-1 bg-[#2E5A7C] text-white font-['Source_Sans_3'] py-2.5 rounded-xl text-sm font-medium hover:bg-[#1E3D54] transition-colors flex items-center justify-center gap-2">
                <Icons.Check className="w-4 h-4" />
                Approve
              </button>
              <button className="px-4 py-2.5 border border-[#E8E4DF] text-[#7A7470] rounded-xl hover:bg-[#FAF8F5] transition-colors">
                <Icons.Pencil className="w-4 h-4" />
              </button>
              <button className="px-4 py-2.5 border border-[#E8E4DF] text-[#C46B4A] rounded-xl hover:bg-[#FFF5F2] transition-colors">
                <Icons.X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderInputBar = () => (
    <div className="fixed bottom-0 left-0 right-0 bg-[#FAF8F5] p-3 border-t border-[#E8E4DF] z-20">
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.08)] flex items-center p-1.5 border border-[#E8E4DF]">
        <button className="p-2 text-[#7A7470] hover:text-[#2E5A7C] transition-colors rounded-full hover:bg-[#F5F1EB] flex items-center justify-center">
          <Icons.Paperclip className="w-5 h-5" />
        </button>
        <textarea
          placeholder="Write a letter to your data..."
          className="flex-1 bg-transparent border-none outline-none font-['Source_Sans_3'] text-[#2C2825] px-3 py-2 resize-none h-10 placeholder:text-[#A39E99]"
          rows={1}
        />
        <button className="p-2 h-10 hover:bg-[#F5F1EB] rounded-xl transition-colors flex items-center justify-center relative">
          <div className="w-8 h-8 rounded-full orb-crystal-sapphire" />
          <Icons.Send className="w-4 h-4 text-white absolute" />
        </button>
      </div>
    </div>
  );

  const renderThinkingIndicator = () => {
    return (
      <div className="flex justify-start mb-6">
        <div className="bg-[#F5F1EB] border border-[#E8E4DF] px-5 py-4 rounded-2xl rounded-tl-sm flex items-center gap-3 shadow-sm">
          <div className="relative">
            {/* Sparky Particles */}
            <div className="orb-particle orb-particle-1"></div>
            <div className="orb-particle orb-particle-2"></div>
            <div className="orb-particle orb-particle-3"></div>
            <div className="orb-particle orb-particle-4"></div>
            <div className="orb-particle orb-particle-5"></div>
            <div className="orb-particle orb-particle-6"></div>
            <div className="orb-particle orb-particle-7"></div>
            <div className="orb-particle orb-particle-8"></div>
            
            <div className="w-6 h-6 rounded-full orb-crystal-sapphire-pulse" />
            <div className="orb-crystal-glow" />
          </div>
          <span className="font-['Source_Sans_3'] text-sm text-[#7A7470] italic">
            Synthesizing recent journals...
          </span>
        </div>
      </div>
    );
  };

  const renderViewContextModal = () => (
    <div className="absolute inset-0 z-30 flex flex-col justify-end">
      <div className="absolute inset-0 bg-[#2C2825] opacity-40" />
      <div className="bg-[#FFFFFF] rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-6 relative z-40 max-h-[85%] overflow-y-auto">
        <div className="w-12 h-1 bg-[#E8E4DF] rounded-full mx-auto mb-4" />
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="font-['Fraunces'] text-xl font-semibold text-[#2C2825] mb-1">
              View Context
            </h3>
            <p className="font-['Source_Sans_3'] text-sm text-[#7A7470]">
              Items included in the AI's context
            </p>
          </div>
          <button className="p-2 hover:bg-[#F5F1EB] rounded-full transition-colors">
            <Icons.X className="w-6 h-6 text-[#7A7470]" />
          </button>
        </div>

        {/* Items Section */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Icons.Database className="w-4 h-4 text-[#C46B4A]" />
            <h4 className="font-['Fraunces'] text-sm font-semibold text-[#C46B4A] uppercase tracking-wider">
              Sparks (3)
            </h4>
          </div>
          <div className="space-y-3">
            <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E8E4DF]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#C46B4A] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Icons.FileText className="w-4 h-4 text-[#C46B4A]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-['Source_Sans_3'] font-medium text-[#2C2825] truncate">
                      API Refactoring Notes
                    </p>
                    <span className="px-2 py-0.5 bg-[#C46B4A] bg-opacity-10 text-[#C46B4A] text-xs font-medium rounded-full">
                      Note
                    </span>
                  </div>
                  <p className="text-xs text-[#7A7470] mb-2">Updated 2h ago</p>
                  <p className="font-['Source_Sans_3'] text-sm text-[#5C5652] line-clamp-2 leading-relaxed">
                    Key architectural decisions for the API refactoring: migrating to REST endpoints, updating authentication flow...
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E8E4DF]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#C46B4A] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Icons.CheckSquare className="w-4 h-4 text-[#C46B4A]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-['Source_Sans_3'] font-medium text-[#2C2825] truncate">
                      Review PR #42
                    </p>
                    <span className="px-2 py-0.5 bg-[#C46B4A] bg-opacity-10 text-[#C46B4A] text-xs font-medium rounded-full">
                      Todo
                    </span>
                  </div>
                  <p className="text-xs text-[#7A7470] mb-2">Due Tomorrow</p>
                  <p className="font-['Source_Sans_3'] text-sm text-[#5C5652] line-clamp-2 leading-relaxed">
                    Review and approve the authentication module changes before merge deadline...
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#FAF8F5] rounded-xl border border-[#E8E4DF]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#C46B4A] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Icons.BookOpen className="w-4 h-4 text-[#C46B4A]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-['Source_Sans_3'] font-medium text-[#2C2825] truncate">
                      Weekly Journal - Oct 20
                    </p>
                    <span className="px-2 py-0.5 bg-[#C46B4A] bg-opacity-10 text-[#C46B4A] text-xs font-medium rounded-full">
                      Journal
                    </span>
                  </div>
                  <p className="text-xs text-[#7A7470] mb-2">Oct 20, 2024</p>
                  <p className="font-['Source_Sans_3'] text-sm text-[#5C5652] line-clamp-2 leading-relaxed">
                    Reflection on this week's progress: completed the migration module, had productive sync with the team...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feed Entries Section */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Icons.Rss className="w-4 h-4 text-[#2E5A7C]" />
            <h4 className="font-['Fraunces'] text-sm font-semibold text-[#2E5A7C] uppercase tracking-wider">
              Feed Entries (4)
            </h4>
          </div>
          <div className="space-y-3">
            <div className="p-4 bg-[#F0F7FF] rounded-xl border border-[#D4E5F5]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#2E5A7C] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Icons.Github className="w-4 h-4 text-[#2E5A7C]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-['Source_Sans_3'] font-medium text-[#2C2825] truncate">
                      Merged PR #123: Add rate limiting
                    </p>
                  </div>
                  <p className="text-xs text-[#7A7470] mb-2 flex items-center gap-1">
                    <Icons.Github className="w-3 h-3" />
                    Longinus Repo • 2h ago
                  </p>
                  <p className="font-['Source_Sans_3'] text-sm text-[#5C5652] line-clamp-2 leading-relaxed">
                    Implemented token bucket rate limiting for API endpoints. Added configuration options and tests...
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F0F7FF] rounded-xl border border-[#D4E5F5]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#2E5A7C] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Icons.Github className="w-4 h-4 text-[#2E5A7C]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-['Source_Sans_3'] font-medium text-[#2C2825] truncate">
                      Issue #45: Memory leak in scheduler
                    </p>
                  </div>
                  <p className="text-xs text-[#7A7470] mb-2 flex items-center gap-1">
                    <Icons.Github className="w-3 h-3" />
                    Longinus Repo • 5h ago
                  </p>
                  <p className="font-['Source_Sans_3'] text-sm text-[#5C5652] line-clamp-2 leading-relaxed">
                    Investigating reported memory leak in background task scheduler. Initial findings suggest unclosed connections...
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F0F7FF] rounded-xl border border-[#D4E5F5]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#2E5A7C] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Icons.MessageSquare className="w-4 h-4 text-[#2E5A7C]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-['Source_Sans_3'] font-medium text-[#2C2825] truncate">
                      #engineering-discussion
                    </p>
                  </div>
                  <p className="text-xs text-[#7A7470] mb-2 flex items-center gap-1">
                    <Icons.MessageSquare className="w-3 h-3" />
                    Slack • 45 messages • Yesterday
                  </p>
                  <p className="font-['Source_Sans_3'] text-sm text-[#5C5652] line-clamp-2 leading-relaxed">
                    Discussion about Q4 roadmap priorities and resource allocation for the new feature set...
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F0F7FF] rounded-xl border border-[#D4E5F5]">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#2E5A7C] bg-opacity-10 flex items-center justify-center flex-shrink-0">
                  <Icons.Newspaper className="w-4 h-4 text-[#2E5A7C]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="font-['Source_Sans_3'] font-medium text-[#2C2825] truncate">
                      TechCrunch: AI Agents in 2025
                    </p>
                  </div>
                  <p className="text-xs text-[#7A7470] mb-2 flex items-center gap-1">
                    <Icons.Rss className="w-3 h-3" />
                    RSS Feed • 2 days ago
                  </p>
                  <p className="font-['Source_Sans_3'] text-sm text-[#5C5652] line-clamp-2 leading-relaxed">
                    Article exploring the future of autonomous AI agents and their impact on software development workflows...
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-6 pt-4 border-t border-[#E8E4DF]">
          <p className="font-['Source_Sans_3'] text-xs text-[#A39E99] text-center">
            <Icons.Lock className="w-3 h-3 inline mr-1" />
            Read-only view. Context is managed by your active filters.
          </p>
        </div>
      </div>
    </div>
  );

  // --- Views ---

  const renderConversationListView = (
    showAll: boolean = false,
    activeTimeFilter: string = "All Time",
    showDatePicker: boolean = false,
    customDateRange?: { from: string; to: string }
  ) => (
    <div className="min-h-screen bg-[#FAF8F5] font-['Source_Sans_3'] relative">
      <style>{orbStyles}</style>
      {/* Header */}
      <header className="px-6 pt-12 pb-6 bg-[#FAF8F5] sticky top-0 z-10">
        <div className="flex justify-between items-end mb-6">
          <div className="flex items-center gap-3">
            {showAll && (
              <button className="p-2 -ml-2 text-[#2C2825] hover:bg-[#F5F1EB] rounded-full">
                <Icons.ArrowLeft className="w-6 h-6" />
              </button>
            )}
            <div>
              <h1 className="font-['Fraunces'] text-3xl font-semibold text-[#2C2825] mb-1">
                Synthesis
              </h1>
              <p className="text-[#7A7470] text-sm">
                {showAll ? "All conversations" : "Your personal second brain."}
              </p>
            </div>
          </div>
          <button className="w-12 h-12 rounded-full bg-[#2E5A7C] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(46,90,124,0.3)]">
            <Icons.Plus className="w-6 h-6" />
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Icons.Search className="w-5 h-5 text-[#A39E99] absolute left-4 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full bg-white border border-[#E8E4DF] rounded-xl py-3.5 pl-12 pr-4 text-[#2C2825] placeholder:text-[#A39E99] focus:outline-none focus:border-[#2E5A7C] shadow-sm"
          />
        </div>

        {/* Time Filter Chips - only show in All Conversations view */}
        {showAll && (
          <div className="flex gap-2 overflow-x-auto pb-2 pr-4 no-scrollbar mt-4">
            <button className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTimeFilter === "All Time" ? "bg-[#2E5A7C] text-white" : "bg-white border border-[#E8E4DF] text-[#7A7470]"
            }`}>
              All Time
            </button>
            <button className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTimeFilter === "Last 7 Days" ? "bg-[#2E5A7C] text-white" : "bg-white border border-[#E8E4DF] text-[#7A7470]"
            }`}>
              Last 7 Days
            </button>
            <button className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTimeFilter === "Last 30 Days" ? "bg-[#2E5A7C] text-white" : "bg-white border border-[#E8E4DF] text-[#7A7470]"
            }`}>
              Last 30 Days
            </button>
            <button className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTimeFilter === "Last 3 Months" ? "bg-[#2E5A7C] text-white" : "bg-white border border-[#E8E4DF] text-[#7A7470]"
            }`}>
              Last 3 Months
            </button>
            <button className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeTimeFilter.startsWith("Custom") ? "bg-[#2E5A7C] text-white" : "bg-white border border-[#E8E4DF] text-[#7A7470]"
            }`}>
              {activeTimeFilter.startsWith("Custom") && customDateRange 
                ? `${customDateRange.from} - ${customDateRange.to}`
                : "Custom"
              }
            </button>
          </div>
        )}
      </header>

      {/* Date Range Picker Bottom Sheet */}
      {showDatePicker && (
        <div className="fixed inset-0 z-30 flex flex-col justify-end">
          <div className="absolute inset-0 bg-[#2C2825] opacity-40" />
          <div className="bg-[#FFFFFF] rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-6 relative z-40">
            <div className="w-12 h-1 bg-[#E8E4DF] rounded-full mx-auto mb-6" />
            <h3 className="font-['Fraunces'] text-xl font-semibold text-[#2C2825] mb-6">
              Custom Date Range
            </h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs font-semibold text-[#7A7470] uppercase tracking-wider mb-2">
                  From
                </label>
                <div className="relative">
                  <Icons.Calendar className="w-5 h-5 text-[#A39E99] absolute left-4 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="date"
                    defaultValue="2024-10-01"
                    className="w-full bg-[#FAF8F5] border border-[#E8E4DF] rounded-xl py-3 pl-12 pr-4 text-[#2C2825] focus:outline-none focus:border-[#2E5A7C] font-['Source_Sans_3']"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#7A7470] uppercase tracking-wider mb-2">
                  To
                </label>
                <div className="relative">
                  <Icons.Calendar className="w-5 h-5 text-[#A39E99] absolute left-4 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="date"
                    defaultValue="2024-10-15"
                    className="w-full bg-[#FAF8F5] border border-[#E8E4DF] rounded-xl py-3 pl-12 pr-4 text-[#2C2825] focus:outline-none focus:border-[#2E5A7C] font-['Source_Sans_3']"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-white border border-[#E8E4DF] text-[#2C2825] font-['Source_Sans_3'] py-3 rounded-xl font-medium hover:bg-[#F5F1EB] transition-colors">
                Cancel
              </button>
              <button className="flex-1 bg-[#2E5A7C] text-white font-['Source_Sans_3'] py-3 rounded-xl font-medium hover:bg-[#1E3D54] transition-colors">
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* List Content */}
      <main className="px-6 pb-32">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-['Fraunces'] text-sm font-semibold text-[#C46B4A] uppercase tracking-wider">
            {showAll ? "All Dialogues" : "Recent Dialogues"}
          </h2>
          {!showAll && (
            <button className="text-sm font-['Source_Sans_3'] text-[#2E5A7C] font-medium hover:text-[#1E3D54] flex items-center gap-1">
              View All
              <Icons.ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {renderConversationItem(
          "Q3 Productivity Review",
          "Analysis of GitHub commits vs. Journal entries showing a correlation between deep work blocks...",
          "2h ago"
        )}
        {renderConversationItem(
          "Book Notes: Thinking, Fast and Slow",
          "Key takeaways on System 1 vs System 2 thinking applied to my morning routine...",
          "Yesterday"
        )}
        {renderConversationItem(
          "Project Titan Planning",
          "Drafting the roadmap for the new feature set based on Slack requirements...",
          "Oct 24"
        )}

        {/* Additional items for All Conversations view */}
        {showAll && (
          <>
            <div className="border-t border-[#E8E4DF] my-6" />
            
            <h3 className="font-['Fraunces'] text-xs font-semibold text-[#7A7470] uppercase tracking-wider mb-4">
              October 2024
            </h3>

            {renderConversationItem(
              "Monthly Goals Review",
              "Reflecting on October objectives and setting priorities for Q4 including the API refactoring initiative...",
              "Oct 20"
            )}
            {renderConversationItem(
              "Design System Sync",
              "Reviewing component library updates and ensuring consistency across web and mobile platforms...",
              "Oct 15"
            )}
            {renderConversationItem(
              "Team Retrospective Notes",
              "Compiling feedback from the sprint retrospective and identifying action items for process improvement...",
              "Oct 10"
            )}

            <div className="border-t border-[#E8E4DF] my-6" />
            
            <h3 className="font-['Fraunces'] text-xs font-semibold text-[#7A7470] uppercase tracking-wider mb-4">
              September 2024
            </h3>

            {renderConversationItem(
              "Quarterly Strategy Session",
              "Analyzing market trends and competitive landscape to inform Q4 strategy...",
              "Sep 28"
            )}
            {renderConversationItem(
              "Personal Growth Reflection",
              "Reviewing learning progress on new technologies and setting skill development goals...",
              "Sep 15"
            )}

            {/* Load More Indicator */}
            <div className="flex justify-center mt-8">
              <button className="flex items-center gap-2 px-6 py-3 bg-white border border-[#E8E4DF] rounded-xl text-[#2E5A7C] font-['Source_Sans_3'] font-medium hover:bg-[#F5F1EB] transition-colors shadow-sm">
                <Icons.Loader2 className="w-4 h-4" />
                Load More
              </button>
            </div>
          </>
        )}

        {/* Empty State Visual - only show in recent view */}
        {!showAll && (
          <div className="mt-12 flex flex-col items-center justify-center text-center opacity-60">
            <img
              src="./images/notebook-quill.jpg"
              alt="A vintage fountain pen resting on an open textured notebook page with warm ambient lighting"
              data-context="Empty state illustration for conversation list"
              className="w-48 h-48 object-cover rounded-full mb-6 border-4 border-[#FFFFFF] shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
            />
            <p className="font-['Fraunces'] text-lg text-[#7A7470]">
              Start a new synthesis
            </p>
          </div>
        )}
      </main>
      
      {renderBottomNav()}
    </div>
  );

  const renderActiveChatView = (
    isThinking: boolean,
    showDraft: boolean,
    showContextSheet: boolean,
    showApprovalModal: boolean,
    showMoreMenu: boolean = false,
    showViewContext: boolean = false
  ) => (
    <div className="min-h-screen bg-[#FAF8F5] font-['Source_Sans_3'] flex flex-col relative">
      <style>{orbStyles}</style>
      {/* Chat Header */}
      <header className="px-4 pt-12 pb-3 bg-[#FAF8F5] border-b border-[#E8E4DF] flex items-center gap-3 z-10 relative">
        <button className="p-2 -ml-2 text-[#2C2825] hover:bg-[#F5F1EB] rounded-full">
          <Icons.ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex-1">
          <h2 className="font-['Fraunces'] text-lg font-semibold text-[#2C2825]">
            Weekly Reflection
          </h2>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-[#4A7A9C]" />
            <span className="text-xs text-[#7A7470]">Online</span>
          </div>
        </div>
        <button className="p-2 text-[#2C2825] hover:bg-[#F5F1EB] rounded-full">
          <Icons.MoreVertical className="w-6 h-6" />
        </button>

        {/* More Menu Dropdown */}
        {showMoreMenu && (
          <>
            <div className="absolute inset-0 z-20" />
            <div className="absolute top-16 right-4 z-30 bg-white rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-[#E8E4DF] py-2 min-w-[200px]">
              <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#F5F1EB] transition-colors text-left">
                <Icons.Pencil className="w-4 h-4 text-[#7A7470]" />
                <span className="font-['Source_Sans_3'] text-sm text-[#2C2825]">Rename</span>
              </button>
              <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#F5F1EB] transition-colors text-left">
                <Icons.Share className="w-4 h-4 text-[#7A7470]" />
                <span className="font-['Source_Sans_3'] text-sm text-[#2C2825]">Share</span>
              </button>
              <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#F5F1EB] transition-colors text-left">
                <Icons.Download className="w-4 h-4 text-[#7A7470]" />
                <span className="font-['Source_Sans_3'] text-sm text-[#2C2825]">Export</span>
              </button>
              <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#F5F1EB] transition-colors text-left">
                <Icons.Layers className="w-4 h-4 text-[#7A7470]" />
                <span className="font-['Source_Sans_3'] text-sm text-[#2C2825]">View Context</span>
              </button>
              <div className="border-t border-[#E8E4DF] my-1" />
              <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-[#FFF5F2] transition-colors text-left">
                <Icons.Trash className="w-4 h-4 text-[#DC2626]" />
                <span className="font-['Source_Sans_3'] text-sm text-[#DC2626] font-medium">Delete</span>
              </button>
            </div>
          </>
        )}
      </header>

      {/* Chat Area */}
      <main className={`flex-1 overflow-y-auto px-4 pt-6 ${showDraft ? 'pb-32' : 'pb-24'}`}>
        <div className="max-w-lg mx-auto">
          {/* Context Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFFFFF] border border-[#E8E4DF] rounded-full text-xs font-medium text-[#7A7470]">
              <Icons.Calendar className="w-3 h-3" />
              Last 7 Days
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FFFFFF] border border-[#E8E4DF] rounded-full text-xs font-medium text-[#7A7470]">
              <Icons.Github className="w-3 h-3" />
              Longinus Repo
            </span>
          </div>

          {renderMessageBubble(
            "user",
            "Can you summarize what I accomplished this week and suggest a priority list for Monday?"
          )}

          {renderMessageBubble(
            "assistant",
            "Certainly. Based on your GitHub activity, you merged 12 pull requests, with the highest complexity in the 'auth-module'. Your journal entries indicate high energy levels on Tuesday and Wednesday."
          )}

          {isThinking && renderThinkingIndicator()}

          {!isThinking && (
            <>
              {renderMessageBubble(
                "assistant",
                "I've noted that the 'API Refactoring' task was mentioned twice. I suggest creating a todo for the final review of the Slack thread regarding the API changes, as it seems to be a blocker."
              )}
              {showDraft && renderDraftCard()}
            </>
          )}
        </div>
      </main>

      {/* Context Selector Bottom Sheet */}
      {showContextSheet && (
        <div className="absolute inset-0 z-30 flex flex-col justify-end">
          <div
            className="absolute inset-0 bg-[#2C2825] opacity-40"
            onClick={() => {}}
          />
          <div className="bg-[#FFFFFF] rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-6 animate-slide-up relative z-40 max-h-[85%] overflow-y-auto">
            <div className="w-12 h-1 bg-[#E8E4DF] rounded-full mx-auto mb-4" />
            <h3 className="font-['Fraunces'] text-xl font-semibold text-[#2C2825] mb-4">
              Attach to Context
            </h3>
            <div className="relative mb-4">
              <Icons.Search className="w-5 h-5 text-[#A39E99] absolute left-4 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search items or feed..."
                className="w-full bg-[#FAF8F5] border-none rounded-xl py-3 pl-12 pr-4 text-[#2C2825] placeholder:text-[#A39E99] focus:outline-none focus:ring-2 focus:ring-[#2E5A7C]"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 hover:bg-[#F5F1EB] rounded-xl cursor-pointer border border-transparent hover:border-[#E8E4DF] transition-all">
                <div className="w-10 h-10 rounded-lg bg-[#E8E4DF] flex items-center justify-center flex-shrink-0">
                  <Icons.FileText className="w-5 h-5 text-[#2E5A7C]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-['Source_Sans_3'] font-medium text-[#2C2825] truncate">
                    API Refactoring Notes
                  </p>
                  <p className="text-xs text-[#7A7470]">Note • Updated 2h ago</p>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-[#2E5A7C] flex items-center justify-center">
                  <Icons.Check className="w-3 h-3 text-[#2E5A7C]" />
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 hover:bg-[#F5F1EB] rounded-xl cursor-pointer border border-transparent hover:border-[#E8E4DF] transition-all">
                <div className="w-10 h-10 rounded-lg bg-[#E8E4DF] flex items-center justify-center flex-shrink-0">
                  <Icons.MessageSquare className="w-5 h-5 text-[#C46B4A]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-['Source_Sans_3'] font-medium text-[#2C2825] truncate">
                    Slack: #engineering-discussion
                  </p>
                  <p className="text-xs text-[#7A7470]">Feed • 45 messages</p>
                </div>
                <div className="w-5 h-5 rounded-full border-2 border-[#E8E4DF]" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Draft Approval Modal */}
      {showApprovalModal && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end">
          <div
            className="absolute inset-0 bg-[#2C2825] opacity-40"
            onClick={() => {}}
          />
          <div className="bg-[#FFFFFF] rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.1)] p-6 relative z-50">
            <div className="w-12 h-1 bg-[#E8E4DF] rounded-full mx-auto mb-4" />
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-[#F5F1EB] rounded-lg text-[#C46B4A]">
                  <Icons.CheckSquare className="w-5 h-5" />
                </div>
                <h3 className="font-['Fraunces'] text-xl font-semibold text-[#2C2825]">
                  Approve Todo
                </h3>
              </div>
              <button className="text-[#A39E99] hover:text-[#2C2825]">
                <Icons.X className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-[#FAF8F5] rounded-xl p-4 mb-6 border border-[#E8E4DF]">
              <label className="block text-xs font-semibold text-[#7A7470] uppercase tracking-wider mb-1">
                Content
              </label>
              <p className="font-['Source_Sans_3'] text-[#2C2825] leading-relaxed">
                Review Slack thread regarding API changes and draft response
                email.
              </p>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-[#7A7470]">Type</span>
                <span className="font-medium text-[#2C2825]">Todo</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#7A7470]">Due Date</span>
                <span className="font-medium text-[#2C2825]">Tomorrow, 9:00 AM</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-[#2E5A7C] text-white font-['Source_Sans_3'] py-3 rounded-xl font-medium hover:bg-[#1E3D54] transition-colors">
                Approve
              </button>
              <button className="px-6 py-3 border border-[#E8E4DF] text-[#2C2825] rounded-xl font-medium hover:bg-[#F5F1EB] transition-colors">
                Edit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Context Modal */}
      {showViewContext && renderViewContextModal()}

      {/* Input Bar - Hidden when modals are up for clarity, or kept if needed. Kept here for base state. */}
      {!showApprovalModal && !showContextSheet && !showViewContext && renderInputBar()}
      
      {renderBottomNav()}
    </div>
  );



  // --- Main Switch ---

  if (state === "conversationList") {
    return renderConversationListView(false);
  }

  if (state === "allConversations") {
    return renderConversationListView(true, "All Time");
  }

  if (state === "allConversationsFiltered") {
    return renderConversationListView(true, "Last 7 Days");
  }

  if (state === "allConversationsCustom") {
    return renderConversationListView(true, "Custom: Oct 1 - Oct 15", true, { from: "Oct 1", to: "Oct 15" });
  }

  // Active Chat states
  if (state === "activeChat") {
    return renderActiveChatView(false, false, false, false);
  }

  if (state === "aiThinking") {
    return renderActiveChatView(true, false, false, false, false, false);
  }

  if (state === "draftProposal") {
    return renderActiveChatView(false, true, false, false);
  }

  if (state === "draftApproval") {
    return renderActiveChatView(false, true, false, true);
  }

  if (state === "contextSelector") {
    return renderActiveChatView(false, false, true, false);
  }

  if (state === "moreMenuOpen") {
    return renderActiveChatView(false, false, false, false, true);
  }

  if (state === "viewContext") {
    return renderActiveChatView(false, false, false, false, false, true);
  }


};

export default SynthesisViewScreen;
