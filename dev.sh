#!/bin/bash

APPS=("productos" "carrito" "host")
MODO=${1:-dev}

trap 'kill 0' SIGINT

if [ "$MODO" = "install" ]; then
  echo "Instalando dependencias por microfront"
  for app in "${APPS[@]}"; do
    echo "Instalando dependencias de $app"
    (cd "$app" && npm ci)
  done
elif [ "$MODO" = "dev" ]; then
  for app in "${APPS[@]}"; do
    echo "Levantando $app ($MODO)"
    (cd "$app" && npm run "$MODO") &
  done
  wait
elif [ "$MODO" = "build" ]; then
  echo "Modo por desarrollar"
else
  echo "Modo invalido : $MODO (usa install, dev o build)"
  exit 1
fi

