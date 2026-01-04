#!/bin/bash
cd /conecta-saberes

cd backend
pnpm i

cd ../frontend
pnpm i

ln -sf ../.env .env

echo "Ambiente configurado com sucesso!"