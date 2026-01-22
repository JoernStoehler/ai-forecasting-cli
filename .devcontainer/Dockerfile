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

USER vscode
ENV HOME=/home/vscode
WORKDIR /workspaces/ai-forecasting-cli
