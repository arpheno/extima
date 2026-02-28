The Sovereign Mind Manifesto
0. The Thesis

The modern web has destroyed privacy by default. Even when "end-to-end encrypted," our digital interactions rely on the benevolence of centralized servers, the stability of internet connections, and the shifting Terms of Service of mega-corporations.

When we write to the cloud, we self-censor. The subconscious knows it is being observed by the "Big Other" (Google, OpenAI, Meta). True creative flow and radical honesty are impossible in a Panopticon.

This project exists to reclaim the private digital self. It is a proof-of-concept that powerful AI-assisted introspection can occur entirely within the user's control, without a single byte of data leaving the physical device.
I. Physics Over Promises

We do not rely on "Privacy Policies." We rely on the laws of physics.

    No Backend: There is no server to hack, no database to subpoena, and no admin with God-mode access. The app is a static file served once; the rest happens in the user's silicon.

    Air-Gap Capable: Once loaded, the application must function 100% offline. If the internet cable is cut, the mind must still be able to think.

II. The Right to Unsupervised Intelligence

Artificial Intelligence is a tool for thought, not a subscription service for surveillance.

    Users have the right to run inference on their own hardware.

    Users have the right to use "uncensored" or "abliterated" models. A diary is a place for the raw, the ugly, and the dark. An AI that refuses to engage with negative emotion is useless for honest reflection.

    We democratize the "Local LLM" stack (WebLLM/WebGPU) to ensure this technology is not gatekept by those with $10,000 server racks.

III. Data Sovereignty is Non-Negotiable

    The User Owns the Blob: Data is stored in the browser (IndexedDB/OPFS) or on the local filesystem.

    Portable by Default: No proprietary formats. Data should be exportable to raw JSON/Markdown at any second. The user is not "locked in"; they are merely "visiting."

IV. Defensive Open Source (The "Prior Art" Defense)

We release this software under the GNU General Public License v3 (GPLv3).

    Anti-Enclosure: We prohibit the "Embrace, Extend, Extinguish" tactics of proprietary software. Any derivative work that distributes this logic must also remain free and open.

    Prior Art: We explicitly publish this architecture to establish prior art. We claim the method of "Local-first, in-browser RAG (Retrieval Augmented Generation) for personal journaling" as public domain knowledge. We reject any future attempts by corporations to patent the interaction between a user and a local-only Large Language Model for therapeutic or reflective purposes.

V. The Architecture

To uphold these values, the technical stack is a constraint, not a choice:

    Distribution: Static HTML/JS (via Cloudflare Pages/IPFS).

    Compute: WebGPU + WebLLM (Client-side inference).

    Memory: IndexedDB (Vector Store) + File System Access API.

    Network: Strict Content Security Policy (CSP) blocking all outgoing connections except to model weights repositories (e.g., Hugging Face).

Why This Matters

If we do not build local-first AI tools now, the future of human introspection will be rented from a server farm. This project is a line in the sand.

Your thoughts belong to you. Your model belongs to you. Your device belongs to you.
Next Step for You:

You can create a file named MANIFESTO.md in your React repo and paste this in.