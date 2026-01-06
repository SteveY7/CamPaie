#!/bin/bash

# Script de construction de tous les exécutables CamPaie
# Usage: ./build-all.sh

set -e

echo "🚀 CamPaie - Construction de tous les exécutables"
echo "=================================================="

# Couleurs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Vérifier les prérequis
echo -e "${YELLOW}📋 Vérification des prérequis...${NC}"

if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js n'est pas installé${NC}"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm n'est pas installé${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js et npm trouvés${NC}"

# Créer le répertoire de sortie
OUTPUT_DIR="dist"
mkdir -p $OUTPUT_DIR

echo ""
echo -e "${YELLOW}🔨 Construction du frontend...${NC}"
cd frontend
npm install
npm run build
cd ..
echo -e "${GREEN}✓ Frontend construit${NC}"

echo ""
echo -e "${YELLOW}🔨 Construction des exécutables...${NC}"
cd desktop
npm install

echo ""
echo -e "${YELLOW}📦 Génération des fichiers...${NC}"

# Générer tous les formats
npm run build

echo ""
echo -e "${GREEN}✓ Tous les exécutables générés${NC}"

# Copier les fichiers générés
echo ""
echo -e "${YELLOW}📋 Copie des fichiers...${NC}"
cp -r dist/* ../$OUTPUT_DIR/ 2>/dev/null || true

cd ..

# Afficher les fichiers générés
echo ""
echo -e "${GREEN}✓ Construction terminée !${NC}"
echo ""
echo -e "${YELLOW}📦 Fichiers générés :${NC}"
ls -lh $OUTPUT_DIR/

echo ""
echo -e "${GREEN}✓ Les fichiers sont prêts pour la distribution${NC}"
echo ""
echo "Consultez DISTRIBUTION.md pour les instructions de distribution"
