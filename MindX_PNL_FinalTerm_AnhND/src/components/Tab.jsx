const TABS = ["All", "Active", "Completed"];

function Tab({ activeTab, onChangeTab }) {
  return (
    <div className="tabs">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          className={`tab-btn ${activeTab === tab ? "active" : ""}`}
          onClick={() => onChangeTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export default Tab;
