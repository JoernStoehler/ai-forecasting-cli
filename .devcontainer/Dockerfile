FROM mcr.microsoft.com/devcontainers/base:ubuntu

ENV DEBIAN_FRONTEND=noninteractive
SHELL ["/bin/bash", "-lc"]

# Minimal CLI utilities for development
RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    git \
    gh \
    ripgrep \
    jq \
    tree \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

# Node.js 22.x (with npm)
RUN curl -fsSL https://deb.nodesource.com/setup_22.x | bash - \
    && apt-get update \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/* \
    && node -v && npm -v

# VS Code tunnel CLI (bake into image to avoid slow install on postCreate)
RUN set -eux; \
    tmpdir="$(mktemp -d)"; \
    curl -fsSL "https://update.code.visualstudio.com/latest/cli-linux-x64/stable" -o "$tmpdir/vscode-cli.tar.gz"; \
    tar -xzf "$tmpdir/vscode-cli.tar.gz" -C "$tmpdir"; \
    install -m 0755 "$tmpdir/code" /usr/local/bin/code-tunnel; \
    rm -rf "$tmpdir"

USER vscode
ENV HOME=/home/vscode
WORKDIR /workspaces/ai-forecasting-cli
