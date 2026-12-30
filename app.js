/* PRIMO HUB - APPLICATION ENGINE */

const PrimoHub = {
  apps: [
    {
      name: "Canva",
      category: "Design",
      description: "Créer des designs, affiches et présentations.",
      url: "https://www.canva.com"
    },
    {
      name: "ChatGPT",
      category: "Intelligence artificielle",
      description: "Assistant intelligent pour travailler et créer.",
      url: "https://chatgpt.com"
    },
    {
      name: "Notion",
      category: "Productivité",
      description: "Organiser ses projets et ses documents.",
      url: "https://www.notion.so"
    },
    {
      name: "GitHub",
      category: "Développement",
      description: "Gérer ses projets et son code.",
      url: "https://github.com"
    },
    {
      name: "Supabase",
      category: "Développement",
      description: "Gérer les bases de données et utilisateurs.",
      url: "https://supabase.com"
    },
    {
      name: "Cloudflare",
      category: "Développement",
      description: "Déployer et sécuriser ses applications.",
      url: "https://cloudflare.com"
    }
  ],

  search(query) {
    return this.apps.filter(app =>
      app.name.toLowerCase().includes(query.toLowerCase()) ||
      app.category.toLowerCase().includes(query.toLowerCase())
    );
  },

  getCategories() {
    return [...new Set(this.apps.map(app => app.category))];
  },

  openApp(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }
};

window.PrimoHub = PrimoHub;

console.log("PRIMO HUB ENGINE INITIALIZED");