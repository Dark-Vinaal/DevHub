import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outputFile = path.join(__dirname, '..', 'src', 'data', 'tools.json');

const newTools = [
  // ========================================================
  // AGENTIC IDEs
  // ========================================================
  { name: 'Cursor', url: 'https://cursor.sh', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: '', description: 'The AI-first Code Editor.', tags: ['ai', 'development'] },
  { name: 'Windsurf', url: 'https://codeium.com/windsurf', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: '', description: 'AI-powered IDE by Codeium.', tags: ['ai', 'development'] },
  { name: 'Claude Code', url: 'https://claude.ai/code', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: '', description: 'Coding assistant powered by Claude.', tags: ['ai', 'development'] },
  { name: 'Codex', url: 'https://openai.com/blog/openai-codex', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: '', description: 'AI system that translates natural language to code.', tags: ['ai', 'development'] },
  { name: 'Jules', url: 'https://jules.ai', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: '', description: 'Agentic AI coding assistant.', tags: ['ai', 'development'] },
  { name: 'Roo Code', url: 'https://roocode.com', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: 'https://github.com/RooVetGit/Roo-Code', description: 'Open source AI coding agent.', tags: ['ai', 'development', 'open-source'] },
  { name: 'Cline', url: 'https://cline.bot', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: 'https://github.com/cline/cline', description: 'AI assistant that can use your CLI and Editor.', tags: ['ai', 'development', 'open-source'] },
  { name: 'OpenHands', url: 'https://github.com/All-Hands-AI/OpenHands', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: 'https://github.com/All-Hands-AI/OpenHands', description: 'Open-source platform for AI software developers.', tags: ['ai', 'development', 'open-source'] },
  { name: 'Replit Agent', url: 'https://replit.com', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: '', description: 'AI coding agent within the Replit IDE.', tags: ['ai', 'development'] },
  { name: 'Devin', url: 'https://devin.ai', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: '', description: 'First autonomous AI software engineer.', tags: ['ai', 'development'] },
  { name: 'Manus', url: 'https://manus.ai', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: '', description: 'AI coding assistant.', tags: ['ai', 'development'] },
  { name: 'Antigravity', url: 'https://github.com/google/antigravity', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: 'https://github.com/google/antigravity', description: 'Advanced agentic IDE by Google.', tags: ['ai', 'development', 'open-source'] },
  { name: 'Zed AI', url: 'https://zed.dev', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: 'https://github.com/zed-industries/zed', description: 'High-performance, multiplayer code editor.', tags: ['ai', 'development', 'open-source'] },
  { name: 'Continue.dev', url: 'https://continue.dev', category: 'agentic-ides', subcategory: 'Agentic IDEs', githubUrl: 'https://github.com/continuedev/continue', description: 'Open-source AI code assistant inside your IDE.', tags: ['ai', 'development', 'open-source'] },
  
  // Jetbrains IDEs
  { name: 'IntelliJ IDEA', url: 'https://www.jetbrains.com/idea/', category: 'dev', subcategory: 'IDEs', githubUrl: 'https://github.com/JetBrains/intellij-community', description: 'Leading Java and Kotlin IDE.', tags: ['development', 'open-source'] },
  { name: 'WebStorm', url: 'https://www.jetbrains.com/webstorm/', category: 'dev', subcategory: 'IDEs', githubUrl: '', description: 'The smartest JavaScript IDE.', tags: ['development'] },
  { name: 'PyCharm', url: 'https://www.jetbrains.com/pycharm/', category: 'dev', subcategory: 'IDEs', githubUrl: 'https://github.com/JetBrains/intellij-community', description: 'Python IDE for professional developers.', tags: ['development'] },
  { name: 'Goland', url: 'https://www.jetbrains.com/go/', category: 'dev', subcategory: 'IDEs', githubUrl: '', description: 'Capable and Ergonomic Go IDE.', tags: ['development'] },
  { name: 'Rider', url: 'https://www.jetbrains.com/rider/', category: 'dev', subcategory: 'IDEs', githubUrl: '', description: 'Cross-platform .NET IDE.', tags: ['development'] },
  { name: 'CLion', url: 'https://www.jetbrains.com/clion/', category: 'dev', subcategory: 'IDEs', githubUrl: '', description: 'A cross-platform IDE for C and C++.', tags: ['development'] },

  // ========================================================
  // HOSTING & BACKEND SERVICES (Expanded)
  // ========================================================
  { name: 'Supabase', url: 'https://supabase.com', category: 'hosting', subcategory: 'Backend Platforms', githubUrl: 'https://github.com/supabase/supabase', description: 'Open source Firebase alternative.', tags: ['hosting', 'backend', 'open-source'] },
  { name: 'Firebase', url: 'https://firebase.google.com', category: 'hosting', subcategory: 'Backend Platforms', githubUrl: '', description: 'App development platform backed by Google.', tags: ['hosting', 'backend'] },
  { name: 'Appwrite', url: 'https://appwrite.io', category: 'hosting', subcategory: 'Backend Platforms', githubUrl: 'https://github.com/appwrite/appwrite', description: 'Open-source backend-as-a-service.', tags: ['hosting', 'backend', 'open-source'] },
  { name: 'PocketBase', url: 'https://pocketbase.io', category: 'hosting', subcategory: 'Backend Platforms', githubUrl: 'https://github.com/pocketbase/pocketbase', description: 'Open source backend in 1 file.', tags: ['hosting', 'backend', 'open-source'] },
  { name: 'Convex', url: 'https://www.convex.dev', category: 'hosting', subcategory: 'Backend Platforms', githubUrl: 'https://github.com/get-convex/convex-rs', description: 'The reactive backend for modern web apps.', tags: ['hosting', 'backend', 'open-source'] },
  { name: 'Neon', url: 'https://neon.tech', category: 'hosting', subcategory: 'Backend Platforms', githubUrl: 'https://github.com/neondatabase/neon', description: 'Serverless Postgres built for the cloud.', tags: ['hosting', 'backend', 'open-source'] },
  { name: 'PlanetScale', url: 'https://planetscale.com', category: 'hosting', subcategory: 'Backend Platforms', githubUrl: '', description: 'Serverless MySQL platform.', tags: ['hosting', 'backend'] },

  { name: 'Vercel', url: 'https://vercel.com', category: 'hosting', subcategory: 'Hosting Platforms', githubUrl: '', description: 'Frontend Cloud for developers.', tags: ['hosting'] },
  { name: 'Netlify', url: 'https://netlify.com', category: 'hosting', subcategory: 'Hosting Platforms', githubUrl: '', description: 'Modern web development platform.', tags: ['hosting'] },
  { name: 'Render', url: 'https://render.com', category: 'hosting', subcategory: 'Hosting Platforms', githubUrl: '', description: 'Unified cloud to build and run all your apps.', tags: ['hosting'] },
  { name: 'Railway', url: 'https://railway.app', category: 'hosting', subcategory: 'Hosting Platforms', githubUrl: '', description: 'Infrastructure platform where you can provision infrastructure, develop with it locally, and deploy it to the cloud.', tags: ['hosting'] },
  { name: 'Fly.io', url: 'https://fly.io', category: 'hosting', subcategory: 'Hosting Platforms', githubUrl: '', description: 'Run your full stack apps all over the world.', tags: ['hosting'] },
  { name: 'Cloudflare Pages', url: 'https://pages.cloudflare.com', category: 'hosting', subcategory: 'Hosting Platforms', githubUrl: '', description: 'Fast, secure and free hosting for your JAMstack sites.', tags: ['hosting'] },
  { name: 'GitHub Pages', url: 'https://pages.github.com', category: 'hosting', subcategory: 'Hosting Platforms', githubUrl: '', description: 'Websites for you and your projects.', tags: ['hosting'] },
  { name: 'Neocities', url: 'https://neocities.org', category: 'hosting', subcategory: 'Hosting Platforms', githubUrl: 'https://github.com/neocities/neocities', description: 'Create your own free website.', tags: ['hosting', 'open-source'] },

  { name: 'AWS', url: 'https://aws.amazon.com', category: 'hosting', subcategory: 'Cloud Providers', githubUrl: '', description: 'Amazon Web Services.', tags: ['hosting', 'cloud'] },
  { name: 'Azure', url: 'https://azure.microsoft.com', category: 'hosting', subcategory: 'Cloud Providers', githubUrl: '', description: 'Microsoft Azure Cloud Computing.', tags: ['hosting', 'cloud'] },
  { name: 'Google Cloud', url: 'https://cloud.google.com', category: 'hosting', subcategory: 'Cloud Providers', githubUrl: '', description: 'Google Cloud Platform.', tags: ['hosting', 'cloud'] },
  { name: 'Oracle Cloud', url: 'https://www.oracle.com/cloud', category: 'hosting', subcategory: 'Cloud Providers', githubUrl: '', description: 'Oracle Cloud Infrastructure.', tags: ['hosting', 'cloud'] },
  { name: 'DigitalOcean', url: 'https://www.digitalocean.com', category: 'hosting', subcategory: 'Cloud Providers', githubUrl: '', description: 'Cloud hosting for developers.', tags: ['hosting', 'cloud'] },

  // ========================================================
  // OPERATING SYSTEMS
  // ========================================================
  { name: 'Windows 11', url: 'https://www.microsoft.com/windows/windows-11', category: 'os', subcategory: 'Windows', githubUrl: '', description: 'The latest Windows OS.', tags: ['os', 'downloads'] },
  { name: 'Windows 10', url: 'https://www.microsoft.com/windows/windows-10', category: 'os', subcategory: 'Windows', githubUrl: '', description: 'Windows 10 operating system.', tags: ['os', 'downloads'] },

  { name: 'Arch Linux', url: 'https://archlinux.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://gitlab.archlinux.org/archlinux', description: 'A lightweight and flexible Linux distribution.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'EndeavourOS', url: 'https://endeavouros.com', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://github.com/endeavouros-team', description: 'A terminal-centric Arch-based distro.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Garuda Linux', url: 'https://garudalinux.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://gitlab.com/garuda-linux', description: 'Performance-oriented Arch Linux based distro.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Ubuntu', url: 'https://ubuntu.com', category: 'os', subcategory: 'Linux Distributions', githubUrl: '', description: 'Debian-based Linux operating system.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Kubuntu', url: 'https://kubuntu.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: '', description: 'Ubuntu with KDE Plasma desktop.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Xubuntu', url: 'https://xubuntu.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: '', description: 'Ubuntu with Xfce desktop.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Linux Mint', url: 'https://linuxmint.com', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://github.com/linuxmint', description: 'Elegant and easy to use Linux distribution.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Fedora', url: 'https://fedoraproject.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: '', description: 'Innovative, free, and open source Linux distribution.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Nobara', url: 'https://nobaraproject.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: '', description: 'Modified Fedora Linux with user-friendly fixes.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Pop!_OS', url: 'https://pop.system76.com', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://github.com/pop-os', description: 'Linux OS created for STEM and creative professionals.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Kali Linux', url: 'https://www.kali.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://gitlab.com/kalilinux', description: 'Penetration Testing and Ethical Hacking Linux.', tags: ['os', 'linux', 'open-source', 'security', 'downloads'] },
  { name: 'Parrot OS', url: 'https://parrotsec.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://github.com/ParrotSec', description: 'Security and development focused Linux distribution.', tags: ['os', 'linux', 'open-source', 'security', 'downloads'] },
  { name: 'Debian', url: 'https://www.debian.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: '', description: 'The Universal Operating System.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'openSUSE', url: 'https://www.opensuse.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://github.com/openSUSE', description: 'Stable, easy to use and complete multi-purpose distribution.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Zorin OS', url: 'https://zorin.com/os/', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://github.com/ZorinOS', description: 'Alternative to Windows and macOS.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'MX Linux', url: 'https://mxlinux.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: '', description: 'Midweight OS based on Debian stable.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Manjaro', url: 'https://manjaro.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://gitlab.manjaro.org', description: 'Accessible Linux OS based on Arch.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'CachyOS', url: 'https://cachyos.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://github.com/CachyOS', description: 'Arch based Linux distribution optimized for desktop.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Alpine Linux', url: 'https://alpinelinux.org', category: 'os', subcategory: 'Linux Distributions', githubUrl: 'https://github.com/alpinelinux', description: 'Security-oriented, lightweight Linux distribution.', tags: ['os', 'linux', 'open-source', 'downloads'] },

  { name: 'Bazzite', url: 'https://bazzite.gg', category: 'os', subcategory: 'Immutable Linux', githubUrl: 'https://github.com/ublue-os/bazzite', description: 'Custom Fedora Silverblue based image optimized for gaming.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Aurora', url: 'https://getaurora.dev', category: 'os', subcategory: 'Immutable Linux', githubUrl: 'https://github.com/ublue-os/aurora', description: 'A Fedora Kinoite based immutable OS.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Bluefin', url: 'https://projectbluefin.io', category: 'os', subcategory: 'Immutable Linux', githubUrl: 'https://github.com/ublue-os/bluefin', description: 'An immutable desktop built for developers.', tags: ['os', 'linux', 'open-source', 'downloads'] },

  { name: 'ChromeOS Flex', url: 'https://chromeenterprise.google/os/chromeosflex/', category: 'os', subcategory: 'Alternative Operating Systems', githubUrl: '', description: 'Cloud-first OS for PCs and Macs.', tags: ['os', 'downloads'] },
  { name: 'FydeOS', url: 'https://fydeos.io', category: 'os', subcategory: 'Alternative Operating Systems', githubUrl: 'https://github.com/FydeOS', description: 'Cloud-driven OS built on Chromium OS.', tags: ['os', 'downloads'] },
  { name: 'Ultramarine Linux', url: 'https://ultramarine-linux.org', category: 'os', subcategory: 'Alternative Operating Systems', githubUrl: 'https://github.com/Ultramarine-Linux', description: 'A Fedora-based Linux distribution.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Elementary OS', url: 'https://elementary.io', category: 'os', subcategory: 'Alternative Operating Systems', githubUrl: 'https://github.com/elementary', description: 'The thoughtful, capable, and ethical replacement for Windows.', tags: ['os', 'linux', 'open-source', 'downloads'] },
  { name: 'Solus', url: 'https://getsol.us', category: 'os', subcategory: 'Alternative Operating Systems', githubUrl: 'https://github.com/getsolus', description: 'Operating system designed for modern computing.', tags: ['os', 'linux', 'open-source', 'downloads'] },

  // ========================================================
  // TERMINAL & CLI TOOLS
  // ========================================================
  { name: 'btop', url: 'https://github.com/aristocratos/btop', category: 'cli-tools', subcategory: 'System Monitoring', githubUrl: 'https://github.com/aristocratos/btop', description: 'A monitor of resources.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'htop', url: 'https://htop.dev', category: 'cli-tools', subcategory: 'System Monitoring', githubUrl: 'https://github.com/htop-dev/htop', description: 'An interactive process viewer.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'bottom', url: 'https://clementtsang.github.io/bottom/', category: 'cli-tools', subcategory: 'System Monitoring', githubUrl: 'https://github.com/ClementTsang/bottom', description: 'A cross-platform graphical process/system monitor.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'glances', url: 'https://nicolargo.github.io/glances/', category: 'cli-tools', subcategory: 'System Monitoring', githubUrl: 'https://github.com/nicolargo/glances', description: 'Cross-platform system monitoring tool.', tags: ['linux', 'open-source', 'cli'] },

  { name: 'Fastfetch', url: 'https://github.com/fastfetch-cli/fastfetch', category: 'cli-tools', subcategory: 'System Information', githubUrl: 'https://github.com/fastfetch-cli/fastfetch', description: 'A neofetch-like tool written in C.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Neofetch', url: 'https://github.com/dylanaraps/neofetch', category: 'cli-tools', subcategory: 'System Information', githubUrl: 'https://github.com/dylanaraps/neofetch', description: 'A command-line system information tool.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Screenfetch', url: 'https://github.com/KittyKatt/screenFetch', category: 'cli-tools', subcategory: 'System Information', githubUrl: 'https://github.com/KittyKatt/screenFetch', description: 'Fetches system/theme info in terminal for Linux desktop screenshots.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Hyfetch', url: 'https://github.com/hykilpikonna/hyfetch', category: 'cli-tools', subcategory: 'System Information', githubUrl: 'https://github.com/hykilpikonna/hyfetch', description: 'neofetch with pride flags <3.', tags: ['linux', 'open-source', 'cli'] },

  { name: 'Ranger', url: 'https://github.com/ranger/ranger', category: 'cli-tools', subcategory: 'File Navigation', githubUrl: 'https://github.com/ranger/ranger', description: 'A VIM-inspired filemanager for the console.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Yazi', url: 'https://yazi-rs.github.io/', category: 'cli-tools', subcategory: 'File Navigation', githubUrl: 'https://github.com/sxyazi/yazi', description: 'Blazing fast terminal file manager.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Midnight Commander', url: 'https://midnight-commander.org/', category: 'cli-tools', subcategory: 'File Navigation', githubUrl: 'https://github.com/MidnightCommander/mc', description: 'Visual file manager.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'lf', url: 'https://github.com/gokcehan/lf', category: 'cli-tools', subcategory: 'File Navigation', githubUrl: 'https://github.com/gokcehan/lf', description: 'Terminal file manager.', tags: ['linux', 'open-source', 'cli'] },

  { name: 'fzf', url: 'https://github.com/junegunn/fzf', category: 'cli-tools', subcategory: 'Search Tools', githubUrl: 'https://github.com/junegunn/fzf', description: 'A command-line fuzzy finder.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'ripgrep', url: 'https://github.com/BurntSushi/ripgrep', category: 'cli-tools', subcategory: 'Search Tools', githubUrl: 'https://github.com/BurntSushi/ripgrep', description: 'Recursively searches directories for a regex pattern.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'fd', url: 'https://github.com/sharkdp/fd', category: 'cli-tools', subcategory: 'Search Tools', githubUrl: 'https://github.com/sharkdp/fd', description: 'A simple, fast and user-friendly alternative to find.', tags: ['linux', 'open-source', 'cli'] },

  { name: 'Starship', url: 'https://starship.rs/', category: 'cli-tools', subcategory: 'Terminal Enhancements', githubUrl: 'https://github.com/starship/starship', description: 'The minimal, blazing-fast, and infinitely customizable prompt for any shell.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Oh My Zsh', url: 'https://ohmyz.sh/', category: 'cli-tools', subcategory: 'Terminal Enhancements', githubUrl: 'https://github.com/ohmyzsh/ohmyzsh', description: 'A delightful community-driven framework for managing your zsh configuration.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Powerlevel10k', url: 'https://github.com/romkatv/powerlevel10k', category: 'cli-tools', subcategory: 'Terminal Enhancements', githubUrl: 'https://github.com/romkatv/powerlevel10k', description: 'A theme for Zsh. It emphasizes speed, flexibility and out-of-the-box experience.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'zoxide', url: 'https://github.com/ajeetdsouza/zoxide', category: 'cli-tools', subcategory: 'Terminal Enhancements', githubUrl: 'https://github.com/ajeetdsouza/zoxide', description: 'A smarter cd command.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'atuin', url: 'https://atuin.sh/', category: 'cli-tools', subcategory: 'Terminal Enhancements', githubUrl: 'https://github.com/atuinsh/atuin', description: 'Magical shell history.', tags: ['linux', 'open-source', 'cli'] },

  { name: 'Pacman', url: 'https://wiki.archlinux.org/title/pacman', category: 'cli-tools', subcategory: 'Package Managers', githubUrl: '', description: 'Package manager for Arch Linux.', tags: ['linux', 'cli'] },
  { name: 'Yay', url: 'https://github.com/Jguer/yay', category: 'cli-tools', subcategory: 'Package Managers', githubUrl: 'https://github.com/Jguer/yay', description: 'Yet another Yogurt - An AUR Helper written in Go.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Apt', url: 'https://wiki.debian.org/Apt', category: 'cli-tools', subcategory: 'Package Managers', githubUrl: '', description: 'Advanced Package Tool.', tags: ['linux', 'cli'] },
  { name: 'DNF', url: 'https://rpm-software-management.github.io/dnf/', category: 'cli-tools', subcategory: 'Package Managers', githubUrl: 'https://github.com/rpm-software-management/dnf5', description: 'Dandified YUM, software package manager.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Nix', url: 'https://nixos.org/', category: 'cli-tools', subcategory: 'Package Managers', githubUrl: 'https://github.com/NixOS/nix', description: 'A powerful package manager for Linux and other Unix systems.', tags: ['linux', 'open-source', 'cli'] },
  { name: 'Homebrew', url: 'https://brew.sh/', category: 'cli-tools', subcategory: 'Package Managers', githubUrl: 'https://github.com/Homebrew/brew', description: 'The Missing Package Manager for macOS (or Linux).', tags: ['open-source', 'cli'] },
  { name: 'Winget', url: 'https://learn.microsoft.com/en-us/windows/package-manager/winget/', category: 'cli-tools', subcategory: 'Package Managers', githubUrl: 'https://github.com/microsoft/winget-cli', description: 'Windows Package Manager CLI.', tags: ['cli', 'open-source'] },

  // ========================================================
  // ETHICAL HACKING & PRACTICE LABS
  // ========================================================
  { name: 'TryHackMe', url: 'https://tryhackme.com/', category: 'cybersecurity', subcategory: 'Learning Platforms', githubUrl: '', description: 'Learn cybersecurity through short, gamified real-world labs.', tags: ['security', 'learning'] },
  { name: 'Hack The Box', url: 'https://www.hackthebox.com/', category: 'cybersecurity', subcategory: 'Learning Platforms', githubUrl: '', description: 'A massive hacking playground and infosec community.', tags: ['security', 'learning'] },
  { name: 'PortSwigger Academy', url: 'https://portswigger.net/web-security', category: 'cybersecurity', subcategory: 'Learning Platforms', githubUrl: '', description: 'Free, online web security training from the creators of Burp Suite.', tags: ['security', 'learning'] },
  { name: 'OverTheWire', url: 'https://overthewire.org/wargames/', category: 'cybersecurity', subcategory: 'Learning Platforms', githubUrl: '', description: 'Wargames for learning security concepts.', tags: ['security', 'learning'] },
  { name: 'PicoCTF', url: 'https://picoctf.org/', category: 'cybersecurity', subcategory: 'Learning Platforms', githubUrl: '', description: 'Free computer security education program with original content built on a capture-the-flag framework.', tags: ['security', 'learning'] },
  { name: 'Root Me', url: 'https://www.root-me.org/', category: 'cybersecurity', subcategory: 'Learning Platforms', githubUrl: '', description: 'Test and improve your knowledge in computer security and hacking.', tags: ['security', 'learning'] },
  { name: 'CyberDefenders', url: 'https://cyberdefenders.org/', category: 'cybersecurity', subcategory: 'Learning Platforms', githubUrl: '', description: 'Blue team training platform.', tags: ['security', 'learning'] },

  { name: 'DVWA', url: 'https://dvwa.co.uk/', category: 'cybersecurity', subcategory: 'Practice Environments', githubUrl: 'https://github.com/digininja/DVWA', description: 'Damn Vulnerable Web App.', tags: ['security', 'learning', 'open-source'] },
  { name: 'OWASP Juice Shop', url: 'https://owasp.org/www-project-juice-shop/', category: 'cybersecurity', subcategory: 'Practice Environments', githubUrl: 'https://github.com/juice-shop/juice-shop', description: 'Probably the most modern and sophisticated insecure web application.', tags: ['security', 'learning', 'open-source'] },
  { name: 'Metasploitable', url: 'https://sourceforge.net/projects/metasploitable/', category: 'cybersecurity', subcategory: 'Practice Environments', githubUrl: '', description: 'Intentionally vulnerable Linux virtual machine.', tags: ['security', 'learning'] },
  { name: 'WebGoat', url: 'https://owasp.org/www-project-webgoat/', category: 'cybersecurity', subcategory: 'Practice Environments', githubUrl: 'https://github.com/WebGoat/WebGoat', description: 'A deliberately insecure web application maintained by OWASP.', tags: ['security', 'learning', 'open-source'] },
  { name: 'Damn Vulnerable Node Application', url: 'https://github.com/appsecco/dvna', category: 'cybersecurity', subcategory: 'Practice Environments', githubUrl: 'https://github.com/appsecco/dvna', description: 'Damn Vulnerable NodeJS Application.', tags: ['security', 'learning', 'open-source'] },

  { name: 'HackerOne', url: 'https://www.hackerone.com/', category: 'cybersecurity', subcategory: 'Bug Bounty Platforms', githubUrl: '', description: 'The leading platform for security hackers to connect with organizations.', tags: ['security', 'bug-bounty'] },
  { name: 'Bugcrowd', url: 'https://www.bugcrowd.com/', category: 'cybersecurity', subcategory: 'Bug Bounty Platforms', githubUrl: '', description: 'Multi-solution crowdsourced cybersecurity platform.', tags: ['security', 'bug-bounty'] },
  { name: 'Intigriti', url: 'https://www.intigriti.com/', category: 'cybersecurity', subcategory: 'Bug Bounty Platforms', githubUrl: '', description: 'Europe\'s #1 ethical hacking and bug bounty platform.', tags: ['security', 'bug-bounty'] },

  { name: 'Sherlock', url: 'https://sherlock-project.github.io/', category: 'cybersecurity', subcategory: 'OSINT Resources', githubUrl: 'https://github.com/sherlock-project/sherlock', description: 'Hunt down social media accounts by username across social networks.', tags: ['security', 'osint', 'open-source'] },
  { name: 'Maltego', url: 'https://www.maltego.com/', category: 'cybersecurity', subcategory: 'OSINT Resources', githubUrl: '', description: 'Comprehensive tool for graphical link analyses.', tags: ['security', 'osint'] },
  { name: 'SpiderFoot', url: 'https://www.spiderfoot.net/', category: 'cybersecurity', subcategory: 'OSINT Resources', githubUrl: 'https://github.com/smicallef/spiderfoot', description: 'Open source intelligence automation tool.', tags: ['security', 'osint', 'open-source'] },

  // ========================================================
  // COMPONENT LIBRARIES
  // ========================================================
  { name: 'React Bits', url: 'https://reactbits.dev/', category: 'component-libs', subcategory: 'React', githubUrl: 'https://github.com/DavidHDev/react-bits', description: 'An animated React UI library.', tags: ['development', 'react', 'open-source'] },
  { name: 'Magic UI', url: 'https://magicui.design/', category: 'component-libs', subcategory: 'React', githubUrl: 'https://github.com/magicuidesign/magicui', description: 'UI library for React with beautifully designed components.', tags: ['development', 'react', 'open-source'] },
  { name: 'Aceternity UI', url: 'https://ui.aceternity.com/', category: 'component-libs', subcategory: 'React', githubUrl: 'https://github.com/aceternity/ui', description: 'Copy paste the most trending components.', tags: ['development', 'react', 'open-source'] },
  { name: 'Shadcn/UI', url: 'https://ui.shadcn.com/', category: 'component-libs', subcategory: 'React', githubUrl: 'https://github.com/shadcn-ui/ui', description: 'Beautifully designed components that you can copy and paste into your apps.', tags: ['development', 'react', 'open-source'] },
  { name: 'Origin UI', url: 'https://originui.com/', category: 'component-libs', subcategory: 'React', githubUrl: 'https://github.com/origin-space/originui', description: 'Beautifully crafted components.', tags: ['development', 'react', 'open-source'] },
  { name: 'Tremor', url: 'https://tremor.so/', category: 'component-libs', subcategory: 'React', githubUrl: 'https://github.com/tremorlabs/tremor', description: 'The React library to build dashboards fast.', tags: ['development', 'react', 'open-source'] },
  { name: 'Mantine', url: 'https://mantine.dev/', category: 'component-libs', subcategory: 'React', githubUrl: 'https://github.com/mantinedev/mantine', description: 'A fully featured React components library.', tags: ['development', 'react', 'open-source'] },
  { name: 'Chakra UI', url: 'https://chakra-ui.com/', category: 'component-libs', subcategory: 'React', githubUrl: 'https://github.com/chakra-ui/chakra-ui', description: 'Simple, Modular & Accessible UI Components for your React Applications.', tags: ['development', 'react', 'open-source'] },
  { name: 'Material UI', url: 'https://mui.com/', category: 'component-libs', subcategory: 'React', githubUrl: 'https://github.com/mui/material-ui', description: 'Move faster with intuitive React UI tools.', tags: ['development', 'react', 'open-source'] },

  { name: 'VueBits', url: 'https://vuebits.dev/', category: 'component-libs', subcategory: 'Vue', githubUrl: '', description: 'Vue components.', tags: ['development', 'vue', 'open-source'] },
  { name: 'Vuetify', url: 'https://vuetifyjs.com/', category: 'component-libs', subcategory: 'Vue', githubUrl: 'https://github.com/vuetifyjs/vuetify', description: 'A Material Design Framework for Vue.js.', tags: ['development', 'vue', 'open-source'] },
  { name: 'PrimeVue', url: 'https://primevue.org/', category: 'component-libs', subcategory: 'Vue', githubUrl: 'https://github.com/primefaces/primevue', description: 'The most complete UI Component Library for Vue.', tags: ['development', 'vue', 'open-source'] },
  { name: 'Quasar', url: 'https://quasar.dev/', category: 'component-libs', subcategory: 'Vue', githubUrl: 'https://github.com/quasarframework/quasar', description: 'Build high-performance VueJS user interfaces in record time.', tags: ['development', 'vue', 'open-source'] },

  { name: 'Skeleton UI', url: 'https://www.skeleton.dev/', category: 'component-libs', subcategory: 'Svelte', githubUrl: 'https://github.com/skeletonlabs/skeleton', description: 'UI toolkit for Svelte.', tags: ['development', 'svelte', 'open-source'] },
  { name: 'Flowbite Svelte', url: 'https://flowbite-svelte.com/', category: 'component-libs', subcategory: 'Svelte', githubUrl: 'https://github.com/themesberg/flowbite-svelte', description: 'Official Svelte components built for Flowbite.', tags: ['development', 'svelte', 'open-source'] },

  { name: 'Angular Material', url: 'https://material.angular.io/', category: 'component-libs', subcategory: 'Angular', githubUrl: 'https://github.com/angular/components', description: 'Material Design UI components for Angular applications.', tags: ['development', 'angular', 'open-source'] },
  { name: 'PrimeNG', url: 'https://primeng.org/', category: 'component-libs', subcategory: 'Angular', githubUrl: 'https://github.com/primefaces/primeng', description: 'The most complete UI Component Library for Angular.', tags: ['development', 'angular', 'open-source'] },

  { name: 'Motion', url: 'https://motion.dev/', category: 'component-libs', subcategory: 'Animations', githubUrl: 'https://github.com/motiondivision/motion', description: 'The modern animation library.', tags: ['development', 'animations', 'open-source'] },
  { name: 'GSAP', url: 'https://gsap.com/', category: 'component-libs', subcategory: 'Animations', githubUrl: 'https://github.com/greensock/GSAP', description: 'Professional-grade JavaScript animation for the modern web.', tags: ['development', 'animations'] },
  { name: 'Anime.js', url: 'https://animejs.com/', category: 'component-libs', subcategory: 'Animations', githubUrl: 'https://github.com/juliangarnier/anime', description: 'A lightweight JavaScript animation library.', tags: ['development', 'animations', 'open-source'] },
  { name: 'React Spring', url: 'https://react-spring.dev/', category: 'component-libs', subcategory: 'Animations', githubUrl: 'https://github.com/pmndrs/react-spring', description: 'Bring your components to life with simple spring animation primitives.', tags: ['development', 'animations', 'open-source'] },

  // ========================================================
  // OPEN SOURCE DISCOVERY
  // ========================================================
  { name: 'GitHub Trending', url: 'https://github.com/trending', category: 'open-source-discovery', subcategory: 'Open Source Discovery', githubUrl: '', description: 'See what the GitHub community is most excited about.', tags: ['open-source'] },
  { name: 'GitHub Explore', url: 'https://github.com/explore', category: 'open-source-discovery', subcategory: 'Open Source Discovery', githubUrl: '', description: 'Find open source projects on GitHub.', tags: ['open-source'] },
  { name: 'Awesome Lists', url: 'https://github.com/sindresorhus/awesome', category: 'open-source-discovery', subcategory: 'Open Source Discovery', githubUrl: 'https://github.com/sindresorhus/awesome', description: 'Awesome lists about all kinds of interesting topics.', tags: ['open-source'] },
  { name: 'AlternativeTo', url: 'https://alternativeto.net/', category: 'open-source-discovery', subcategory: 'Open Source Discovery', githubUrl: '', description: 'Crowdsourced software recommendations.', tags: ['open-source'] },
  { name: 'OpenAlternative', url: 'https://openalternative.co/', category: 'open-source-discovery', subcategory: 'Open Source Discovery', githubUrl: '', description: 'Discover open source alternatives to popular software.', tags: ['open-source'] },
  { name: 'LibHunt', url: 'https://www.libhunt.com/', category: 'open-source-discovery', subcategory: 'Open Source Discovery', githubUrl: '', description: 'Discover awesome open-source projects.', tags: ['open-source'] },
  { name: 'Product Hunt', url: 'https://www.producthunt.com/', category: 'open-source-discovery', subcategory: 'Open Source Discovery', githubUrl: '', description: 'The best new products, every day.', tags: ['open-source'] },
  { name: 'Hacker News', url: 'https://news.ycombinator.com/', category: 'open-source-discovery', subcategory: 'Open Source Discovery', githubUrl: '', description: 'Social news website focusing on computer science and entrepreneurship.', tags: ['open-source'] },

  // ========================================================
  // DATABASES
  // ========================================================
  { name: 'PostgreSQL', url: 'https://www.postgresql.org/', category: 'databases', subcategory: 'SQL', githubUrl: 'https://github.com/postgres/postgres', description: 'The World\'s Most Advanced Open Source Relational Database.', tags: ['database', 'open-source'] },
  { name: 'MySQL', url: 'https://www.mysql.com/', category: 'databases', subcategory: 'SQL', githubUrl: 'https://github.com/mysql/mysql-server', description: 'The world\'s most popular open source database.', tags: ['database', 'open-source'] },
  { name: 'MariaDB', url: 'https://mariadb.org/', category: 'databases', subcategory: 'SQL', githubUrl: 'https://github.com/MariaDB/server', description: 'One of the most popular open source relational databases.', tags: ['database', 'open-source'] },
  { name: 'SQLite', url: 'https://www.sqlite.org/', category: 'databases', subcategory: 'SQL', githubUrl: 'https://github.com/sqlite/sqlite', description: 'C-language library that implements a small, fast, self-contained, high-reliability, full-featured, SQL database engine.', tags: ['database', 'open-source'] },

  { name: 'MongoDB', url: 'https://www.mongodb.com/', category: 'databases', subcategory: 'NoSQL', githubUrl: 'https://github.com/mongodb/mongo', description: 'The developer data platform.', tags: ['database', 'open-source'] },
  { name: 'Redis', url: 'https://redis.io/', category: 'databases', subcategory: 'NoSQL', githubUrl: 'https://github.com/redis/redis', description: 'The open source, in-memory data store used by millions of developers.', tags: ['database', 'open-source'] },
  { name: 'CouchDB', url: 'https://couchdb.apache.org/', category: 'databases', subcategory: 'NoSQL', githubUrl: 'https://github.com/apache/couchdb', description: 'Seamless multi-master sync, that scales from Big Data to Mobile.', tags: ['database', 'open-source'] },

  { name: 'Turso', url: 'https://turso.tech/', category: 'databases', subcategory: 'Modern Database Platforms', githubUrl: 'https://github.com/tursodatabase/libsql', description: 'SQLite for Production.', tags: ['database', 'open-source'] },
  // Note: Supabase, Neon, PlanetScale were added in Hosting. No need to duplicate, or we can duplicate them if they fit both. I will duplicate them with the same name.
  { name: 'Supabase (DB)', url: 'https://supabase.com', category: 'databases', subcategory: 'Modern Database Platforms', githubUrl: 'https://github.com/supabase/supabase', description: 'Open source Firebase alternative.', tags: ['database', 'hosting', 'open-source'] },
  { name: 'Neon (DB)', url: 'https://neon.tech', category: 'databases', subcategory: 'Modern Database Platforms', githubUrl: 'https://github.com/neondatabase/neon', description: 'Serverless Postgres built for the cloud.', tags: ['database', 'hosting', 'open-source'] },
  { name: 'PlanetScale (DB)', url: 'https://planetscale.com', category: 'databases', subcategory: 'Modern Database Platforms', githubUrl: '', description: 'Serverless MySQL platform.', tags: ['database', 'hosting'] },

  // ========================================================
  // DOWNLOAD CENTER
  // ========================================================
  { name: 'Python 3.14', url: 'https://www.python.org/downloads/', category: 'downloads', subcategory: 'Programming Languages', githubUrl: 'https://github.com/python/cpython', description: 'Python 3.14 download.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'Python 3.13', url: 'https://www.python.org/downloads/release/python-3130/', category: 'downloads', subcategory: 'Programming Languages', githubUrl: 'https://github.com/python/cpython', description: 'Python 3.13 download.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'pip', url: 'https://pypi.org/project/pip/', category: 'downloads', subcategory: 'Programming Languages', githubUrl: 'https://github.com/pypa/pip', description: 'The PyPA recommended tool for installing Python packages.', tags: ['downloads', 'open-source', 'development'] },
  
  { name: 'JDK 21', url: 'https://jdk.java.net/21/', category: 'downloads', subcategory: 'Programming Languages', githubUrl: '', description: 'Java Development Kit 21.', tags: ['downloads', 'development'] },
  { name: 'JDK 24', url: 'https://jdk.java.net/24/', category: 'downloads', subcategory: 'Programming Languages', githubUrl: '', description: 'Java Development Kit 24.', tags: ['downloads', 'development'] },
  
  { name: 'Node.js LTS', url: 'https://nodejs.org/en/download/', category: 'downloads', subcategory: 'JavaScript Runtime', githubUrl: 'https://github.com/nodejs/node', description: 'Node.js runtime.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'Bun', url: 'https://bun.sh/', category: 'downloads', subcategory: 'JavaScript Runtime', githubUrl: 'https://github.com/oven-sh/bun', description: 'A fast all-in-one JavaScript runtime.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'Deno', url: 'https://deno.com/', category: 'downloads', subcategory: 'JavaScript Runtime', githubUrl: 'https://github.com/denoland/deno', description: 'A modern runtime for JavaScript and TypeScript.', tags: ['downloads', 'open-source', 'development'] },

  { name: 'GCC', url: 'https://gcc.gnu.org/', category: 'downloads', subcategory: 'C/C++', githubUrl: 'https://github.com/gcc-mirror/gcc', description: 'GNU Compiler Collection.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'LLVM', url: 'https://llvm.org/', category: 'downloads', subcategory: 'C/C++', githubUrl: 'https://github.com/llvm/llvm-project', description: 'The LLVM Compiler Infrastructure.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'Clang', url: 'https://clang.llvm.org/', category: 'downloads', subcategory: 'C/C++', githubUrl: 'https://github.com/llvm/llvm-project', description: 'A C language family frontend for LLVM.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'MinGW', url: 'https://www.mingw-w64.org/', category: 'downloads', subcategory: 'C/C++', githubUrl: '', description: 'Minimalist GNU for Windows.', tags: ['downloads', 'open-source', 'development'] },

  { name: '.NET SDK', url: 'https://dotnet.microsoft.com/download', category: 'downloads', subcategory: 'C#', githubUrl: 'https://github.com/dotnet/sdk', description: 'Developer platform for building all your apps.', tags: ['downloads', 'open-source', 'development'] },
  
  { name: 'Golang', url: 'https://go.dev/dl/', category: 'downloads', subcategory: 'Go', githubUrl: 'https://github.com/golang/go', description: 'Build simple, secure, scalable systems with Go.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'Rustup', url: 'https://rustup.rs/', category: 'downloads', subcategory: 'Rust', githubUrl: 'https://github.com/rust-lang/rustup', description: 'The Rust toolchain installer.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'Dart SDK', url: 'https://dart.dev/get-dart', category: 'downloads', subcategory: 'Dart', githubUrl: 'https://github.com/dart-lang/sdk', description: 'Client-optimized language for fast apps.', tags: ['downloads', 'open-source', 'development'] },
  { name: 'Flutter SDK', url: 'https://flutter.dev/docs/get-started/install', category: 'downloads', subcategory: 'Dart', githubUrl: 'https://github.com/flutter/flutter', description: 'Build apps for any screen.', tags: ['downloads', 'open-source', 'development'] },

  // ========================================================
  // DEVELOPER TOOLKIT
  // ========================================================
  { name: 'Postman', url: 'https://www.postman.com/', category: 'developer-toolkit', subcategory: 'API Tools', githubUrl: '', description: 'API platform for building and using APIs.', tags: ['development', 'api'] },
  { name: 'Insomnia', url: 'https://insomnia.rest/', category: 'developer-toolkit', subcategory: 'API Tools', githubUrl: 'https://github.com/Kong/insomnia', description: 'The open-source, cross-platform API client.', tags: ['development', 'api', 'open-source'] },
  { name: 'Bruno', url: 'https://www.usebruno.com/', category: 'developer-toolkit', subcategory: 'API Tools', githubUrl: 'https://github.com/usebruno/bruno', description: 'Open-source IDE for exploring and testing APIs.', tags: ['development', 'api', 'open-source'] },
  { name: 'Hoppscotch', url: 'https://hoppscotch.io/', category: 'developer-toolkit', subcategory: 'API Tools', githubUrl: 'https://github.com/hoppscotch/hoppscotch', description: 'Open source API development ecosystem.', tags: ['development', 'api', 'open-source'] },

  { name: 'DBeaver', url: 'https://dbeaver.io/', category: 'developer-toolkit', subcategory: 'Databases', githubUrl: 'https://github.com/dbeaver/dbeaver', description: 'Free universal database tool and SQL client.', tags: ['development', 'database', 'open-source'] },
  { name: 'TablePlus', url: 'https://tableplus.com/', category: 'developer-toolkit', subcategory: 'Databases', githubUrl: '', description: 'Modern, native, and friendly GUI tool for relational databases.', tags: ['development', 'database'] },
  { name: 'Beekeeper Studio', url: 'https://www.beekeeperstudio.io/', category: 'developer-toolkit', subcategory: 'Databases', githubUrl: 'https://github.com/beekeeper-studio/beekeeper-studio', description: 'Modern and easy to use SQL client for MySQL, Postgres, SQLite, SQL Server, and more.', tags: ['development', 'database', 'open-source'] },

  { name: 'Docker', url: 'https://www.docker.com/', category: 'developer-toolkit', subcategory: 'Containers', githubUrl: 'https://github.com/docker/cli', description: 'Accelerate how you build, share, and run applications.', tags: ['development', 'containers'] },
  { name: 'Podman', url: 'https://podman.io/', category: 'developer-toolkit', subcategory: 'Containers', githubUrl: 'https://github.com/containers/podman', description: 'A tool for managing OCI containers and pods.', tags: ['development', 'containers', 'open-source'] },

  { name: 'VirtualBox', url: 'https://www.virtualbox.org/', category: 'developer-toolkit', subcategory: 'Virtualization', githubUrl: '', description: 'Powerful x86 and AMD64/Intel64 virtualization product.', tags: ['development', 'virtualization', 'open-source'] },
  { name: 'VMware', url: 'https://www.vmware.com/', category: 'developer-toolkit', subcategory: 'Virtualization', githubUrl: '', description: 'Cloud computing and virtualization technology company.', tags: ['development', 'virtualization'] },

];

function run() {
  let existing = [];
  try {
    const data = fs.readFileSync(outputFile, 'utf8');
    existing = JSON.parse(data);
  } catch (e) {
    console.log("No existing tools.json found");
  }

  // Ensure every existing item has tags, githubUrl, description for consistency
  existing = existing.map(item => {
    return {
      ...item,
      githubUrl: item.githubUrl || '',
      description: item.description || '',
      tags: item.tags || []
    };
  });

  let maxId = existing.reduce((max, t) => Math.max(max, t.id), 0);

  const finalTools = [...existing];
  
  newTools.forEach(tool => {
    // Check if it already exists
    if (!existing.find(t => t.name === tool.name && t.category === tool.category)) {
      finalTools.push({ ...tool, id: ++maxId });
    }
  });

  // Automatically tag existing tools based on category for better filtering
  finalTools.forEach(t => {
    if (!t.tags) t.tags = [];
    const cat = t.category.toLowerCase();
    
    if (cat.includes('ai') && !t.tags.includes('ai')) t.tags.push('ai');
    if (cat.includes('os') || cat.includes('cli-tools')) {
        if (!t.tags.includes('linux')) t.tags.push('linux');
    }
    if (cat.includes('dev') && !t.tags.includes('development')) t.tags.push('development');
    if (cat.includes('security') || cat.includes('cybersecurity')) {
        if (!t.tags.includes('security')) t.tags.push('security');
    }
    if (cat.includes('learning') && !t.tags.includes('learning')) t.tags.push('learning');
    if (cat.includes('downloads') && !t.tags.includes('downloads')) t.tags.push('downloads');
    if (cat.includes('hosting') && !t.tags.includes('hosting')) t.tags.push('hosting');
  });

  fs.writeFileSync(outputFile, JSON.stringify(finalTools, null, 2));
  console.log(`Added ${finalTools.length - existing.length} new tools to ${outputFile}`);
}

run();
