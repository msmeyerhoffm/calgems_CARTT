#!/bin/bash
# CalGEM AR Training Tool (CARTT) - macOS 1-Click Trainer Launcher
cd "$(dirname "$0")"

echo "======================================================================"
echo "   CALIFORNIA GEOLOGIC ENERGY MANAGEMENT DIVISION (CalGEM)"
echo "   CARTT - Oilfield Well Control AR Training Simulator"
echo "======================================================================"
echo ""

if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not found on your system PATH."
    echo "Please install Node.js from https://nodejs.org or contact CalGEM IT."
    read -p "Press Enter to exit..."
    exit 1
fi

if [ ! -d "node_modules" ]; then
    echo "[*] Installing dependencies (first run only)..."
    npm install
fi

echo "[*] Launching CARTT in default web browser..."
sleep 2 && open http://localhost:3000 &
npm run dev
