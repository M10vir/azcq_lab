import React, { useEffect, useMemo, useState } from "react";

/**
 * AzureServicesPage.jsx
 * - Search by name/description
 * - Filter by category
 * - Sort by name or “popularity”
 * - Responsive, clean cards with quick Doc links
 */

const AZURE_SERVICES = [
    // Compute
    {
        id: "vm",
        name: "Virtual Machines",
        category: "Compute",
        icon: "🖥️",
        popularity: 10,
        description: "Scalable Linux/Windows VMs for general compute workloads.",
        url: "https://learn.microsoft.com/azure/virtual-machines/",
    },
    {
        id: "app-service",
        name: "App Service",
        category: "Compute",
        icon: "⚙️",
        popularity: 9,
        description: "Fully managed platform for hosting web apps and APIs.",
        url: "https://learn.microsoft.com/azure/app-service/",
    },
    {
        id: "functions",
        name: "Functions",
        category: "Compute",
        icon: "⚡",
        popularity: 9,
        description: "Event-driven serverless compute—pay only for what you run.",
        url: "https://learn.microsoft.com/azure/azure-functions/",
    },
    {
        id: "aks",
        name: "Azure Kubernetes Service (AKS)",
        category: "Compute",
        icon: "🐳",
        popularity: 10,
        description: "Managed Kubernetes for containerized apps at scale.",
        url: "https://learn.microsoft.com/azure/aks/",
    },
    {
        id: "aci",
        name: "Container Instances",
        category: "Compute",
        icon: "📦",
        popularity: 7,
        description: "Run containers on demand without managing servers.",
        url: "https://learn.microsoft.com/azure/container-instances/",
    },

    // Storage
    {
        id: "blob",
        name: "Blob Storage",
        category: "Storage",
        icon: "🗄️",
        popularity: 10,
        description: "Massively scalable object storage for unstructured data.",
        url: "https://learn.microsoft.com/azure/storage/blobs/",
    },
    {
        id: "files",
        name: "Azure Files",
        category: "Storage",
        icon: "📁",
        popularity: 8,
        description: "Managed SMB/NFS file shares in the cloud.",
        url: "https://learn.microsoft.com/azure/storage/files/",
    },
    {
        id: "queues",
        name: "Queue Storage",
        category: "Storage",
        icon: "🧾",
        popularity: 6,
        description: "Simple messaging for decoupled cloud components.",
        url: "https://learn.microsoft.com/azure/storage/queues/",
    },
    {
        id: "tables",
        name: "Table Storage",
        category: "Storage",
        icon: "🔢",
        popularity: 5,
        description: "NoSQL key–attribute store for schemaless data.",
        url: "https://learn.microsoft.com/azure/storage/tables/",
    },

    // Databases
    {
        id: "sql-db",
        name: "Azure SQL Database",
        category: "Databases",
        icon: "🗃️",
        popularity: 10,
        description: "Managed, intelligent SQL with high availability and scale.",
        url: "https://learn.microsoft.com/azure/azure-sql/database/",
    },
    {
        id: "cosmos",
        name: "Cosmos DB",
        category: "Databases",
        icon: "🌌",
        popularity: 9,
        description: "Globally distributed NoSQL/JSON database with low latency.",
        url: "https://learn.microsoft.com/azure/cosmos-db/",
    },
    {
        id: "postgres",
        name: "PostgreSQL Flexible Server",
        category: "Databases",
        icon: "🐘",
        popularity: 8,
        description: "Managed PostgreSQL with flexible compute and storage.",
        url: "https://learn.microsoft.com/azure/postgresql/flexible-server/",
    },
    {
        id: "mysql",
        name: "MySQL Flexible Server",
        category: "Databases",
        icon: "🌀",
        popularity: 7,
        description: "Managed MySQL with high availability and scaling.",
        url: "https://learn.microsoft.com/azure/mysql/flexible-server/",
    },

    // Networking
    {
        id: "vnet",
        name: "Virtual Network",
        category: "Networking",
        icon: "🕸️",
        popularity: 10,
        description: "Isolated, secure private networks in Azure.",
        url: "https://learn.microsoft.com/azure/virtual-network/",
    },
    {
        id: "lb",
        name: "Load Balancer",
        category: "Networking",
        icon: "🧮",
        popularity: 8,
        description: "Layer‑4 load balancing for inbound/outbound traffic.",
        url: "https://learn.microsoft.com/azure/load-balancer/",
    },
    {
        id: "app-gw",
        name: "Application Gateway",
        category: "Networking",
        icon: "🛣️",
        popularity: 8,
        description: "Layer‑7 load balancing with WAF and routing.",
        url: "https://learn.microsoft.com/azure/application-gateway/",
    },
    {
        id: "front-door",
        name: "Front Door",
        category: "Networking",
        icon: "🚪",
        popularity: 7,
        description: "Global HTTP/HTTPS load balancing and CDN-like acceleration.",
        url: "https://learn.microsoft.com/azure/frontdoor/",
    },
    {
        id: "dns",
        name: "DNS",
        category: "Networking",
        icon: "📡",
        popularity: 7,
        description: "Host and manage your DNS zones in Azure.",
        url: "https://learn.microsoft.com/azure/dns/",
    },

    // AI & ML
    {
        id: "openai",
        name: "Azure OpenAI Service",
        category: "AI & ML",
        icon: "🤖",
        popularity: 10,
        description: "Access powerful foundation models with enterprise controls.",
        url: "https://learn.microsoft.com/azure/ai-services/openai/",
    },
    {
        id: "cognitive",
        name: "Azure AI Services (Cognitive)",
        category: "AI & ML",
        icon: "🧠",
        popularity: 9,
        description: "Vision, language, speech, and decision APIs.",
        url: "https://learn.microsoft.com/azure/ai-services/",
    },
    {
        id: "ml",
        name: "Azure Machine Learning",
        category: "AI & ML",
        icon: "📈",
        popularity: 8,
        description: "ML lifecycle: data, training, deployment, and MLOps.",
        url: "https://learn.microsoft.com/azure/machine-learning/",
    },

    // DevOps & Monitoring
    {
        id: "devops",
        name: "Azure DevOps",
        category: "DevOps & Monitoring",
        icon: "🧰",
        popularity: 9,
        description: "Repos, Pipelines, Boards, Artifacts, and Test Plans.",
        url: "https://learn.microsoft.com/azure/devops/",
    },
    {
        id: "monitor",
        name: "Azure Monitor",
        category: "DevOps & Monitoring",
        icon: "📊",
        popularity: 9,
        description: "Metrics, logs, alerts, and visualization for your estate.",
        url: "https://learn.microsoft.com/azure/azure-monitor/",
    },
    {
        id: "log-analytics",
        name: "Log Analytics",
        category: "DevOps & Monitoring",
        icon: "🧪",
        popularity: 8,
        description: "Kusto query analytics across telemetry and logs.",
        url: "https://learn.microsoft.com/azure/azure-monitor/logs/",
    },
    {
        id: "app-insights",
        name: "Application Insights",
        category: "DevOps & Monitoring",
        icon: "🔍",
        popularity: 8,
        description: "APM for availability, performance, and usage analytics.",
        url: "https://learn.microsoft.com/azure/azure-monitor/app/",
    },

    // Security & Identity
    {
        id: "key-vault",
        name: "Key Vault",
        category: "Security & Identity",
        icon: "🔐",
        popularity: 10,
        description: "Safeguard keys, secrets, and certificates.",
        url: "https://learn.microsoft.com/azure/key-vault/",
    },
    {
        id: "defender",
        name: "Defender for Cloud",
        category: "Security & Identity",
        icon: "🛡️",
        popularity: 8,
        description: "Cloud security posture management and threat protection.",
        url: "https://learn.microsoft.com/azure/defender-for-cloud/",
    },
    {
        id: "entra",
        name: "Microsoft Entra ID (Azure AD)",
        category: "Security & Identity",
        icon: "🧩",
        popularity: 9,
        description: "Identity and access management for apps and users.",
        url: "https://learn.microsoft.com/entra/identity/",
    },
];

const CATEGORIES = ["All", ...Array.from(new Set(AZURE_SERVICES.map(s => s.category)))];

export default function AzureServicesPage() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("All");
    const [sortBy, setSortBy] = useState("popularity"); // 'name' | 'popularity'
    const [favorites, setFavorites] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("azure-favs") || "[]");
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem("azure-favs", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFav = (id) =>
        setFavorites((prev) => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return AZURE_SERVICES.filter((s) => {
            const matchesQ =
                !q ||
                s.name.toLowerCase().includes(q) ||
                s.description.toLowerCase().includes(q) ||
                s.category.toLowerCase().includes(q);
            const matchesCat = category === "All" || s.category === category;
            return matchesQ && matchesCat;
        }).sort((a, b) => {
            if (sortBy === "name") return a.name.localeCompare(b.name);
            // popularity (desc), then name
            if (b.popularity !== a.popularity) return b.popularity - a.popularity;
            return a.name.localeCompare(b.name);
        });
    }, [query, category, sortBy]);

    const countsByCat = useMemo(() => {
        const map = new Map();
        CATEGORIES.forEach(c => map.set(c, 0));
        AZURE_SERVICES.forEach(s => map.set(s.category, (map.get(s.category) || 0) + 1));
        map.set("All", AZURE_SERVICES.length);
        return map;
    }, []);

    return (
        <div className="az-container">
            

            <header className="az-header">
                <div>
                    <h1>Azure Services</h1>
                    <p className="az-subtitle">Search, filter, and jump into docs faster.</p>
                </div>
                <div className="az-controls">
                    <input
                        className="az-input"
                        type="search"
                        placeholder="Search services…"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        aria-label="Search Azure services"
                    />
                    <select
                        className="az-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        aria-label="Sort services"
                    >
                        <option value="popularity">Sort: Popular</option>
                        <option value="name">Sort: A–Z</option>
                    </select>
                </div>
            </header>

            <nav className="az-categories" aria-label="Categories">
                {CATEGORIES.map((c) => (
                    <button
                        key={c}
                        className={`az-chip ${category === c ? "active" : ""}`}
                        onClick={() => setCategory(c)}
                    >
                        {c} <span className="az-chip-count">{countsByCat.get(c)}</span>
                    </button>
                ))}
            </nav>

            {favorites.length > 0 && (
                <>
                    <h2 className="az-section-title">⭐ Favorites</h2>
                    <CardsGrid
                        items={filtered.filter(s => favorites.includes(s.id))}
                        favorites={favorites}
                        onToggleFav={toggleFav}
                    />
                    <div className="az-divider" />
                </>
            )}

            <h2 className="az-section-title">
                {category === "All" ? "All Services" : category}
                <span className="az-section-count">{filtered.length}</span>
            </h2>

            <CardsGrid items={filtered} favorites={favorites} onToggleFav={toggleFav} />

            <footer className="az-footer">
                <small>
                    Tip: Click the star on any card to save it to <strong>Favorites</strong> (stored in your browser).
                </small>
            </footer>
        </div>
    );
}

function CardsGrid({ items, favorites, onToggleFav }) {
    if (items.length === 0) {
        return (
            <div className="az-empty">
                <p>No matches. Try a different search or category.</p>
            </div>
        );
    }
    return (
        <section className="az-grid" aria-live="polite">
            {items.map((s) => {
                const fav = favorites.includes(s.id);
                return (
                    <article key={s.id} className="az-card" aria-label={s.name}>
                        <div className="az-card-top">
                            <div className="az-icon" aria-hidden>{s.icon}</div>
                            <button
                                className={`az-fav ${fav ? "is-fav" : ""}`}
                                onClick={() => onToggleFav(s.id)}
                                aria-label={fav ? `Remove ${s.name} from favorites` : `Add ${s.name} to favorites`}
                                title={fav ? "Unfavorite" : "Favorite"}
                            >
                                {fav ? "★" : "☆"}
                            </button>
                        </div>
                        <h3 className="az-card-title">{s.name}</h3>
                        <p className="az-card-desc">{s.description}</p>
                        <div className="az-card-meta">
                            <span className="az-tag">{s.category}</span>
                            <span className="az-pop">Popularity: {s.popularity}</span>
                        </div>
                        <div className="az-card-actions">
                            <a className="az-button" href={s.url} target="_blank" rel="noreferrer">
                                Docs
                            </a>
                        </div>
                    </article>
                );
            })}
        </section>
    );
}