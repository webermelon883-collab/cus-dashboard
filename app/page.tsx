"use client";

import { FormEvent, useState } from "react";
import SalesChart from "../components/SalesChart";
import MetricCard from "../components/MetricCard";
import LeadsTable from "../components/LeadsTable";
import ActivityFeed from "../components/ActivityFeed";
import Sidebar from "../components/Sidebar";

const metrics = [
  { title: "Monthly Revenue", value: "$98.5K", delta: "+12.8%", description: "vs last month" },
  { title: "New Leads", value: "312", delta: "+18.4%", description: "in the last 30 days" },
  { title: "Conversion Rate", value: "7.9%", delta: "+1.4%", description: "from all opportunities" }
];

const pipelineStages = [
  { stage: "Qualification", value: "42", progress: 76 },
  { stage: "Demo Scheduled", value: "28", progress: 58 },
  { stage: "Proposal", value: "16", progress: 31 }
];

const navigation = [
  { id: "dashboard", title: "Dashboard", subtitle: "Sales overview" },
  { id: "leads", title: "Leads", subtitle: "Current pipeline" },
  { id: "reports", title: "Reports", subtitle: "Revenue trends" },
  { id: "settings", title: "Settings", subtitle: "Workspace options" }
];

const demoCredentials = {
  email: "demo@crm.com",
  password: "demo123"
};

function DashboardContent() {
  return (
    <>
      <section className="metric-grid">
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </section>

      <section className="dashboard-grid">
        <div className="panel chart-panel">
          <div className="panel-heading">
            <h2>Revenue by month</h2>
            <span className="panel-tag">Last 6 months</span>
          </div>
          <SalesChart />
        </div>

        <aside className="panel pipeline-panel">
          <div className="panel-heading">
            <h2>Pipeline overview</h2>
          </div>
          <div className="pipeline-list">
            {pipelineStages.map((stage) => (
              <div key={stage.stage} className="pipeline-row">
                <div>
                  <p className="pipeline-stage">{stage.stage}</p>
                  <p className="pipeline-count">{stage.value} deals</p>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${stage.progress}%` }} />
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="lower-grid">
        <div className="panel table-panel">
          <div className="panel-heading">
            <h2>Top open leads</h2>
            <span className="panel-tag">Updated 5 minutes ago</span>
          </div>
          <LeadsTable />
        </div>

        <div className="panel activity-panel">
          <div className="panel-heading">
            <h2>Recent activity</h2>
          </div>
          <ActivityFeed />
        </div>
      </section>
    </>
  );
}

function LeadsContent() {
  return (
    <section className="panel content-panel">
      <div className="panel-heading">
        <h2>Leads and pipeline</h2>
        <span className="panel-tag">Sorted by priority</span>
      </div>
      <LeadsTable />
      <div className="panel-heading" style={{ marginTop: "28px" }}>
        <h2>Recent follow-ups</h2>
      </div>
      <ActivityFeed />
    </section>
  );
}

function ReportsContent() {
  return (
    <section className="panel content-panel">
      <div className="panel-heading">
        <h2>Monthly reports</h2>
        <span className="panel-tag">Revenue and conversions</span>
      </div>
      <SalesChart />
      <div className="metric-grid" style={{ marginTop: "24px" }}>
        {metrics.map((metric) => (
          <MetricCard key={metric.title} {...metric} />
        ))}
      </div>
    </section>
  );
}

function SettingsContent() {
  return (
    <section className="panel content-panel">
      <div className="panel-heading">
        <h2>Settings</h2>
        <span className="panel-tag">Customize your workspace</span>
      </div>
      <div className="settings-grid">
        <div className="panel">
          <h3>User preferences</h3>
          <p>Configure notifications, default view, and data refresh cadence.</p>
        </div>
        <div className="panel">
          <h3>Team access</h3>
          <p>Manage roles, permissions, and shared dashboards for your sales team.</p>
        </div>
      </div>
    </section>
  );
}

function LoginPage({ onLogin, error, setEmail, setPassword, email, password }: {
  onLogin: (event: FormEvent<HTMLFormElement>) => void;
  error: string;
  setEmail: (value: string) => void;
  setPassword: (value: string) => void;
  email: string;
  password: string;
}) {
  return (
    <main className="login-shell">
      <div className="login-card">
        <p className="eyebrow">Demo authentication</p>
        <h1>Welcome back</h1>
        <p className="login-copy">Use the demo credentials to access the CRM dashboard.</p>

        <form className="login-form" onSubmit={onLogin}>
          <label>
            Email
            <input
              type="email"
              placeholder="demo@crm.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              placeholder="demo123"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          {error ? <p className="login-error">{error}</p> : null}

          <button className="primary-button login-submit" type="submit">
            Sign in
          </button>
        </form>

        <div className="login-hint">
          <span>Demo credentials:</span>
          <strong>{demoCredentials.email}</strong>
          <strong>{demoCredentials.password}</strong>
        </div>
      </div>
    </main>
  );
}

export default function Home() {
  const [activePage, setActivePage] = useState("dashboard");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (email === demoCredentials.email && password === demoCredentials.password) {
      setError("");
      setIsAuthenticated(true);
      setEmail("");
      setPassword("");
      return;
    }

    setError("Incorrect demo email or password. Please try again.");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActivePage("dashboard");
  };

  const renderPage = () => {
    switch (activePage) {
      case "leads":
        return <LeadsContent />;
      case "reports":
        return <ReportsContent />;
      case "settings":
        return <SettingsContent />;
      default:
        return <DashboardContent />;
    }
  };

  if (!isAuthenticated) {
    return (
      <LoginPage
        onLogin={handleLogin}
        error={error}
        setEmail={setEmail}
        setPassword={setPassword}
        email={email}
        password={password}
      />
    );
  }

  return (
    <main className="page-shell">
      <Sidebar items={navigation} selected={activePage} onSelect={setActivePage} />
      <div className="content-shell">
        <header className="page-header">
          <div>
            <p className="eyebrow">CRM dashboard</p>
            <h1>{navigation.find((item) => item.id === activePage)?.title ?? "Dashboard"}</h1>
          </div>
          <div className="header-actions">
            <button className="secondary-button" type="button" onClick={handleLogout}>
              Sign out
            </button>
            <button className="primary-button">Create opportunity</button>
          </div>
        </header>
        {renderPage()}
      </div>
    </main>
  );
}
