"use client";
import React, { useState } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content?: React.ReactNode;
}

export interface TabProps {
  tabs: TabItem[];
  defaultActiveTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
  tabClassName?: string;
  activeTabClassName?: string;
  contentClassName?: string;
}

const Tab: React.FC<TabProps> = ({
  tabs,
  defaultActiveTab,
  onTabChange,
  className = "",
  tabClassName = "",
  activeTabClassName = "",
  contentClassName = ""
}) => {
  const [activeTab, setActiveTab] = useState(defaultActiveTab || tabs[0]?.id || "");

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
  };

  const activeTabData = tabs.find(tab => tab.id === activeTab);

  return (
    <div className={`tab-container ${className}`}>
      {/* Tab Headers */}
      <div className="flex justify-center flex-wrap border-b border-gray-200 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id)}
            className={`
              px-6 py-3 text-sm font-medium transition-all duration-200 border-b-2
              ${activeTab === tab.id
                ? `border-shop-primary !text-shop-primary !bg-shop-primary/10 ${activeTabClassName}`
                : `border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 ${tabClassName}`
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTabData?.content && (
        <div className={`tab-content ${contentClassName}`}>
          {activeTabData.content}
        </div>
      )}
    </div>
  );
};

export default Tab;
