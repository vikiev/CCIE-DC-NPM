# CCIE Data Center — Documentation Site

A documentation website built with [Fumadocs](https://fumadocs.dev) (Next.js + MDX)
for the **CCIE Data Center v3.1** lab exam curriculum. It consolidates the full
study material into a searchable, organized site.

> Built for CCIE Data Center candidates (350-601 DCCOR + 300-630 DCACI).

## Content

| Section | Topics |
| ------- | ------ |
| **Network** (30%) | L2 protocols (vPC, STP, LACP), L3 protocols (OSPF, BGP, IS-IS), VXLAN/EVPN, Multicast, QoS & Security, Segment Routing |
| **Compute** (15%) | UCS B/C/X-Series, VMware vSphere, Containers/Kubernetes |
| **Storage Networking** (15%) | Fibre Channel, FCoE, NVMe-oF, iSCSI, MDS 9000 |
| **Automation & Programmability** (15%) | Python (NX-OS), Ansible, Terraform, NX-OS APIs |
| **ACI** (15%) | Fabric architecture, policy model, L3Out, VMM/Service Graph/Multi-site, troubleshooting |
| **Assurance & Operations** (10%) | Telemetry, NDFC/DCNM, monitoring |

Plus a **20-week study plan** and an overview/blueprint page.

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (Node 22 recommended) — includes `npm`

```bash
node --version
npm --version
```

## Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/vikiev/CCIE-DC-NPM.git
cd CCIE-DC-NPM

# 2. Install dependencies (first time, or after pulling new deps)
npm install

# 3. Start the development server
npm run dev
```

Open **http://localhost:3000** in your browser.

- Landing page: http://localhost:3000
- Documentation: http://localhost:3000/docs
- Stop the server with `Ctrl+C`.

## Production Build

```bash
npm run build
npm start
```

## Note on Syntax Highlighting

The content is very code-heavy (hundreds of config/JSON/YAML blocks). To keep the
**dev server** fast and stable, syntax highlighting is disabled in development and
enabled in the **production build**. So:

- `npm run dev` → plain code blocks (fast, low memory)
- `npm run build && npm start` → fully syntax-highlighted code blocks

This is configured in `source.config.ts`.

## Project Structure

| Path | Description |
| ---- | ----------- |
| `content/docs/index.mdx` | Landing page (blueprint + table of contents) |
| `content/docs/study-plan.mdx` | 20-week study plan |
| `content/docs/01-network/` … `06-assurance/` | One folder per exam domain |
| `content/docs/<folder>/meta.json` | Section title and page order |
| `source.config.ts` | Fumadocs MDX compiler options |
| `lib/source.ts` | Fumadocs content source (Macro API) |
| `app/docs` | Documentation layout and pages |
| `app/api/search/route.ts` | Search route handler |

## Editing Content

Pages live in `content/docs/` as `.mdx` files. Edit any file and the dev server
hot-reloads. Page order and section titles are controlled by each folder's
`meta.json`.

## Learn More

- [Fumadocs](https://fumadocs.dev)
- [Next.js Documentation](https://nextjs.org/docs)
