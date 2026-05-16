import type { MetadataRoute } from "next";

const baseUrl = "https://airpay.digital-directive.com";
const lastModified = new Date("2026-05-16");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
      alternates: {
        languages: {
          en: `${baseUrl}/`,
          "pt-BR": `${baseUrl}/pt`,
        },
      },
    },
    {
      url: `${baseUrl}/pt`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/`,
          "pt-BR": `${baseUrl}/pt`,
        },
      },
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.86,
      alternates: {
        languages: {
          en: `${baseUrl}/about`,
          "pt-BR": `${baseUrl}/pt/quem-somos`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/quem-somos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.82,
      alternates: {
        languages: {
          en: `${baseUrl}/about`,
          "pt-BR": `${baseUrl}/pt/quem-somos`,
        },
      },
    },
    {
      url: `${baseUrl}/risk-policies`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.88,
      alternates: {
        languages: {
          en: `${baseUrl}/risk-policies`,
          "pt-BR": `${baseUrl}/pt/risco-policies`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/risco-policies`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.84,
      alternates: {
        languages: {
          en: `${baseUrl}/risk-policies`,
          "pt-BR": `${baseUrl}/pt/risco-policies`,
        },
      },
    },
    {
      url: `${baseUrl}/backlog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.84,
      alternates: {
        languages: {
          en: `${baseUrl}/backlog`,
          "pt-BR": `${baseUrl}/pt/backlog`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/backlog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/backlog`,
          "pt-BR": `${baseUrl}/pt/backlog`,
        },
      },
    },
    {
      url: `${baseUrl}/technology-flows`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.86,
      alternates: {
        languages: {
          en: `${baseUrl}/technology-flows`,
          "pt-BR": `${baseUrl}/pt/tecnologias-fluxos`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/tecnologias-fluxos`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.82,
      alternates: {
        languages: {
          en: `${baseUrl}/technology-flows`,
          "pt-BR": `${baseUrl}/pt/tecnologias-fluxos`,
        },
      },
    },
    {
      url: `${baseUrl}/brand`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      alternates: {
        languages: {
          en: `${baseUrl}/brand`,
          "pt-BR": `${baseUrl}/pt/brand`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/brand`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/brand`,
          "pt-BR": `${baseUrl}/pt/brand`,
        },
      },
    },
    {
      url: `${baseUrl}/support`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: {
          en: `${baseUrl}/support`,
          "pt-BR": `${baseUrl}/pt/support`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/support`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.86,
      alternates: {
        languages: {
          en: `${baseUrl}/support`,
          "pt-BR": `${baseUrl}/pt/support`,
        },
      },
    },
    {
      url: `${baseUrl}/download/android`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${baseUrl}/download/android`,
          "pt-BR": `${baseUrl}/pt/download/android`,
        },
      },
    },
    {
      url: `${baseUrl}/pt/download/android`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.75,
      alternates: {
        languages: {
          en: `${baseUrl}/download/android`,
          "pt-BR": `${baseUrl}/pt/download/android`,
        },
      },
    },
  ];
}
