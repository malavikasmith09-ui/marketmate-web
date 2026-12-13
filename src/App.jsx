
import { useState } from "react";
import "./App.css";

function App() {
  const [business, setBusiness] = useState("");
  const [industry, setIndustry] = useState("Fashion & Clothing");
  const [audience, setAudience] = useState("");
  const [goal, setGoal] = useState("Instagram content");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("Dashboard");

  // CAMPAIGN PLANNER STATES
  const [campaignGoal, setCampaignGoal] = useState("Product launch");
  const [campaignDuration, setCampaignDuration] = useState("7 days");
  const [campaignBudget, setCampaignBudget] = useState("");

  // BRAND IDEAS STATES
  const [brandType, setBrandType] = useState("Brand names and slogans");
  const [brandStyle, setBrandStyle] = useState("Modern and minimal");

  // ORIGINAL AI GENERATION FUNCTION
  async function generateContent() {
    if (!business.trim()) {
      setError("Please enter your business name.");
      return;
    }

    setLoading(true);
    setResult("");
    setError("");

    try {
      const response = await fetch(
        "http://localhost:3001/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            business,
            industry,
            audience,
            goal
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed.");
      }

      setResult(data.result);

    } catch (err) {
      setError(
        "Unable to connect to MarketMate AI. Make sure Ollama and the backend server are running."
      );
      console.error(err);

    } finally {
      setLoading(false);
    }
  }

  // ADDITIONAL GENERATION FUNCTION FOR OTHER TOOLS
  async function generateCustomContent(customGoal) {
    if (!business.trim()) {
      setError("Please enter your business name.");
      return;
    }

    setLoading(true);
    setResult("");
    setError("");

    try {
      const response = await fetch(
        "http://localhost:3001/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            business,
            industry,
            audience,
            goal: customGoal
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Generation failed.");
      }

      setResult(data.result);

    } catch (err) {
      setError(
        "Unable to connect to MarketMate AI. Check your backend and Ollama."
      );
      console.error(err);

    } finally {
      setLoading(false);
    }
  }

  // CONTENT STUDIO TOOLS
  const contentTools = [
    {
      icon: "✍️",
      title: "Instagram Captions",
      description: "Create engaging captions for your business posts.",
      goal: "Instagram captions"
    },
    {
      icon: "#️⃣",
      title: "Hashtag Generator",
      description: "Discover relevant hashtags for your audience.",
      goal: "Hashtag suggestions"
    },
    {
      icon: "🎬",
      title: "Reel Ideas",
      description: "Generate creative short-form video ideas.",
      goal: "Reel ideas"
    },
    {
      icon: "🛍️",
      title: "Product Descriptions",
      description: "Write attractive descriptions for your products.",
      goal: "Product descriptions"
    },
    {
      icon: "📅",
      title: "Content Calendar",
      description: "Plan your weekly social media content.",
      goal: "Weekly content calendar"
    },
    {
      icon: "🎯",
      title: "Promotional Content",
      description: "Create marketing content for promotions.",
      goal: "Promotional campaign"
    }
  ];

  return (
    <div className="app">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">M</div>
          <span>
            MarketMate<span className="brand-dot">.</span>
          </span>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <div
          className={`nav-item ${activePage === "Dashboard" ? "active" : ""}`}
          onClick={() => setActivePage("Dashboard")}
        >
          ✦ &nbsp; Dashboard
        </div>

        <div
          className={`nav-item ${activePage === "Content Studio" ? "active" : ""}`}
          onClick={() => setActivePage("Content Studio")}
        >
          ▤ &nbsp; Content Studio
        </div>

        <div
          className={`nav-item ${activePage === "Campaign Planner" ? "active" : ""}`}
          onClick={() => setActivePage("Campaign Planner")}
        >
          ◷ &nbsp; Campaign Planner
        </div>

        <div
          className={`nav-item ${activePage === "Brand Ideas" ? "active" : ""}`}
          onClick={() => setActivePage("Brand Ideas")}
        >
          ⌘ &nbsp; Brand Ideas
        </div>

        <div className="sidebar-bottom">
          <div className="profile-icon">M</div>
          <div>
            <strong>My Workspace</strong>
            <small>Free workspace</small>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main">

        <header className="topbar">
          <span>Workspace / {activePage}</span>

          <div className="status">
            <span></span> Local AI connected
          </div>
        </header>

        {/* DASHBOARD - ORIGINAL DESIGN */}

        {activePage === "Dashboard" && (
          <>

            <section className="welcome">

              <div>
                <p className="eyebrow">
                  YOUR AI MARKETING PARTNER
                </p>

                <h1>
                  Make marketing<br />
                  <span>feel effortless.</span>
                </h1>

                <p className="subtitle">
                  Turn your business ideas into creative
                  marketing campaigns. Your next big idea
                  starts here.
                </p>
              </div>

              <div className="welcome-art">✦</div>

            </section>

            <section className="workspace">

              <div className="section-heading">
                <div>
                  <p className="eyebrow">CONTENT GENERATOR</p>
                  <h2>Create something amazing</h2>
                </div>

                <span className="ai-tag">✦ AI POWERED</span>
              </div>

              <div className="generator">

                <div className="field">
                  <label>BUSINESS NAME</label>

                  <input
                    value={business}
                    onChange={(e) => setBusiness(e.target.value)}
                    placeholder="e.g. The Style Studio"
                  />
                </div>

                <div className="field">
                  <label>BUSINESS CATEGORY</label>

                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                  >
                    <option>Fashion & Clothing</option>
                    <option>Food & Bakery</option>
                    <option>Beauty & Skincare</option>
                    <option>Technology</option>
                    <option>Education</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="field">
                  <label>TARGET AUDIENCE</label>

                  <input
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    placeholder="e.g. College students"
                  />
                </div>

                <div className="field">
                  <label>WHAT DO YOU WANT TO CREATE?</label>

                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                  >
                    <option>Instagram content</option>
                    <option>Instagram captions</option>
                    <option>Hashtag suggestions</option>
                    <option>Weekly content calendar</option>
                    <option>Promotional campaign</option>
                    <option>Product descriptions</option>
                    <option>Reel ideas</option>
                  </select>
                </div>

                <button
                  className="generate-btn"
                  onClick={generateContent}
                  disabled={loading}
                >
                  {loading
                    ? "✦ MarketMate is thinking..."
                    : "✦ Generate marketing content"}
                </button>

                <p className="helper">
                  Powered by your local MarketMate AI model.
                </p>

              </div>

              {error && (
                <div className="result-card">
                  <p style={{ color: "#ff8b9a" }}>{error}</p>
                </div>
              )}

              <div className="result-card">

                <div className="result-heading">
                  <div>
                    <p className="eyebrow">YOUR CREATION</p>
                    <h2>Generated content</h2>
                  </div>

                  <span className="result-icon">✧</span>
                </div>

                {loading ? (
                  <div className="empty-state">
                    <div className="empty-icon">✦</div>
                    <h3>Creating your marketing content...</h3>
                    <p>Your local AI is working on your request.</p>
                  </div>

                ) : result ? (
                  <>
                    <pre className="result-text">
                      {result.replace(/\*\*/g, "")}
                    </pre>

                    <button
                      className="copy-btn"
                      onClick={() =>
                        navigator.clipboard.writeText(result)
                      }
                    >
                      Copy content
                    </button>
                  </>

                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">✦</div>
                    <h3>Your ideas will appear here</h3>
                    <p>
                      Enter your business details and generate
                      your first AI marketing campaign.
                    </p>
                  </div>
                )}

              </div>

              <footer>
                MarketMate AI · Built for ambitious small businesses.
              </footer>

            </section>

          </>
        )}

        {/* CONTENT STUDIO */}

        {activePage === "Content Studio" && (
          <section className="workspace">

            <section className="welcome">
              <div>
                <p className="eyebrow">YOUR CREATIVE WORKSPACE</p>

                <h1>
                  Create something<br />
                  <span>worth sharing.</span>
                </h1>

                <p className="subtitle">
                  Everything you need to create engaging
                  marketing content for your business.
                </p>
              </div>

              <div className="welcome-art">✦</div>
            </section>

            <div className="section-heading">
              <div>
                <p className="eyebrow">EXPLORE YOUR TOOLS</p>
                <h2>Content Studio</h2>
              </div>

              <span className="ai-tag">✦ AI POWERED</span>
            </div>

            <div className="content-tools-grid">

              {contentTools.map((tool) => (
                <div className="generator" key={tool.title}>

                  <div style={{ fontSize: "30px", marginBottom: "12px" }}>
                    {tool.icon}
                  </div>

                  <h3>{tool.title}</h3>

                  <p className="subtitle">
                    {tool.description}
                  </p>

                  <button
                    className="generate-btn"
                    onClick={() => {
                      setGoal(tool.goal);
                      setResult("");
                      setError("");
                      setActivePage("Dashboard");
                    }}
                  >
                    Create content →
                  </button>

                </div>
              ))}

            </div>

            <footer>
              MarketMate AI · Your creative marketing partner.
            </footer>

          </section>
        )}

        {/* CAMPAIGN PLANNER */}

        {activePage === "Campaign Planner" && (
          <section className="workspace">

            <section className="welcome">
              <div>
                <p className="eyebrow">PLAN YOUR NEXT LAUNCH</p>

                <h1>
                  Campaign<br />
                  <span>Planner.</span>
                </h1>

                <p className="subtitle">
                  Turn your marketing goals into actionable campaigns.
                </p>
              </div>

              <div className="welcome-art">◷</div>
            </section>

            <div className="section-heading">
              <div>
                <p className="eyebrow">CAMPAIGN GENERATOR</p>
                <h2>Build your campaign</h2>
              </div>

              <span className="ai-tag">✦ AI POWERED</span>
            </div>

            <div className="generator">

              <div className="field">
                <label>BUSINESS NAME</label>

                <input
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Your business name"
                />
              </div>

              <div className="field">
                <label>CAMPAIGN OBJECTIVE</label>

                <select
                  value={campaignGoal}
                  onChange={(e) => setCampaignGoal(e.target.value)}
                >
                  <option>Product launch</option>
                  <option>Increase sales</option>
                  <option>Brand awareness</option>
                  <option>Festival promotion</option>
                  <option>Customer engagement</option>
                  <option>Special discount campaign</option>
                </select>
              </div>

              <div className="field">
                <label>CAMPAIGN DURATION</label>

                <select
                  value={campaignDuration}
                  onChange={(e) => setCampaignDuration(e.target.value)}
                >
                  <option>3 days</option>
                  <option>7 days</option>
                  <option>14 days</option>
                  <option>30 days</option>
                </select>
              </div>

              <div className="field">
                <label>CAMPAIGN BUDGET (OPTIONAL)</label>

                <input
                  value={campaignBudget}
                  onChange={(e) => setCampaignBudget(e.target.value)}
                  placeholder="e.g. ₹5000"
                />
              </div>

              <div className="field">
                <label>TARGET AUDIENCE</label>

                <input
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="e.g. College students"
                />
              </div>

              <button
                className="generate-btn"
                onClick={() =>
                  generateCustomContent(
                    `Create a complete ${campaignDuration} marketing campaign for ${business}. Objective: ${campaignGoal}. Industry: ${industry}. Target audience: ${audience || "General customers"}. Budget: ${campaignBudget || "Suggest a suitable budget"}. Include campaign strategy, promotional ideas, a timeline, social media content ideas and measurable goals.`
                  )
                }
                disabled={loading}
              >
                {loading ? "✦ Planning campaign..." : "✦ Generate campaign"}
              </button>

            </div>

            {error && (
              <div className="result-card">
                <p style={{ color: "#ff8b9a" }}>{error}</p>
              </div>
            )}

            <div className="result-card">

              <div className="result-heading">
                <div>
                  <p className="eyebrow">YOUR CAMPAIGN</p>
                  <h2>Campaign strategy</h2>
                </div>

                <span className="result-icon">✧</span>
              </div>

              {loading ? (
                <div className="empty-state">
                  <h3>Planning your campaign...</h3>
                  <p>Your local AI is working on your strategy.</p>
                </div>
              ) : result ? (
                <>
                  <pre className="result-text">
                    {result.replace(/\*\*/g, "")}
                  </pre>

                  <button
                    className="copy-btn"
                    onClick={() => navigator.clipboard.writeText(result)}
                  >
                    Copy campaign
                  </button>
                </>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">◷</div>
                  <h3>Your campaign will appear here</h3>
                  <p>Complete the details and generate your campaign.</p>
                </div>
              )}

            </div>

          </section>
        )}

        {/* BRAND IDEAS */}

        {activePage === "Brand Ideas" && (
          <section className="workspace">

            <section className="welcome">
              <div>
                <p className="eyebrow">BUILD YOUR IDENTITY</p>

                <h1>
                  Make your brand<br />
                  <span>memorable.</span>
                </h1>

                <p className="subtitle">
                  Discover your brand personality and creative direction.
                </p>
              </div>

              <div className="welcome-art">✧</div>
            </section>

            <div className="section-heading">
              <div>
                <p className="eyebrow">BRAND GENERATOR</p>
                <h2>Discover your brand identity</h2>
              </div>

              <span className="ai-tag">✦ AI POWERED</span>
            </div>

            <div className="generator">

              <div className="field">
                <label>BUSINESS NAME (OPTIONAL)</label>

                <input
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="Enter an existing name or leave blank"
                />
              </div>

              <div className="field">
                <label>BUSINESS CATEGORY</label>

                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                >
                  <option>Fashion & Clothing</option>
                  <option>Food & Bakery</option>
                  <option>Beauty & Skincare</option>
                  <option>Technology</option>
                  <option>Education</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="field">
                <label>WHAT DO YOU WANT TO CREATE?</label>

                <select
                  value={brandType}
                  onChange={(e) => setBrandType(e.target.value)}
                >
                  <option>Brand names and slogans</option>
                  <option>Brand personality</option>
                  <option>Brand positioning strategy</option>
                  <option>Colour palette suggestions</option>
                  <option>Brand identity and voice</option>
                  <option>Complete brand concept</option>
                </select>
              </div>

              <div className="field">
                <label>BRAND STYLE</label>

                <select
                  value={brandStyle}
                  onChange={(e) => setBrandStyle(e.target.value)}
                >
                  <option>Modern and minimal</option>
                  <option>Luxury and elegant</option>
                  <option>Fun and playful</option>
                  <option>Bold and energetic</option>
                  <option>Natural and organic</option>
                  <option>Professional and corporate</option>
                </select>
              </div>

              <button
                className="generate-btn"
                onClick={() =>
                  generateCustomContent(
                    `Create ${brandType} for a ${industry} business. Existing business name: ${business || "Suggest original brand names"}. Preferred brand style: ${brandStyle}. Target audience: ${audience || "General customers"}. Provide creative, original and practical suggestions with explanations.`
                  )
                }
                disabled={loading}
              >
                {loading ? "✦ Creating brand ideas..." : "✦ Generate brand ideas"}
              </button>

            </div>

            {error && (
              <div className="result-card">
                <p style={{ color: "#ff8b9a" }}>{error}</p>
              </div>
            )}

            <div className="result-card">

              <div className="result-heading">
                <div>
                  <p className="eyebrow">YOUR CREATION</p>
                  <h2>Brand concepts</h2>
                </div>

                <span className="result-icon">✧</span>
              </div>

              {loading ? (
                <div className="empty-state">
                  <h3>Creating your brand ideas...</h3>
                  <p>Your local AI is working on your ideas.</p>
                </div>
              ) : result ? (
                <>
                  <pre className="result-text">
                    {result.replace(/\*\*/g, "")}
                  </pre>

                  <button
                    className="copy-btn"
                    onClick={() => navigator.clipboard.writeText(result)}
                  >
                    Copy brand ideas
                  </button>
                </>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">✧</div>
                  <h3>Your brand ideas will appear here</h3>
                  <p>Choose your preferences and start creating.</p>
                </div>
              )}

            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default App;
